import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronDown, Minus, Plus, ShoppingBag, X, Trash2, MapPin, Phone, Clock, Flame, ChefHat, CalendarCheck } from 'lucide-react';
import { MENU_ITEMS, EXTRAS, CATEGORIES } from '../components/cinematic/data';
import { BurgerStage, PizzaStage, SkilletStage, PhotoStage } from '../components/cinematic/FoodStage';

const useInView = (threshold = 0.35) => {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;
    const obs = new IntersectionObserver(([e]) => setInView(e.isIntersecting), { threshold });
    obs.observe(el);
    return () => obs.disconnect();
  }, [threshold]);
  return [ref, inView];
};

const StageFor = ({ item }) => {
  if (item.id === 'burger') return <BurgerStage />;
  if (item.id === 'pizza') return <PizzaStage />;
  if (item.id === 'skillet') return <SkilletStage />;
  return <PhotoStage item={item} />;
};

const DishSection = ({ item, index, onAdd, onCustomize }) => {
  const [ref, inView] = useInView();
  const [qty, setQty] = useState(1);
  const next = MENU_ITEMS.slice(index + 1).concat(MENU_ITEMS.slice(0, index)).slice(0, 3);
  return (
    <section ref={ref} id={`dish-${item.id}`} className={`ember-screen ${inView ? 'in-view' : ''}`} aria-label={item.name}>
      <StageFor item={item} />
      <div className="ember-copy">
        <div className="ember-cat-label">{item.category}</div>
        <h2>{item.name}</h2>
        <p>{item.desc}</p>
        <div className="ember-amount">₹{item.price}</div>
        <div className="ember-buy-row">
          <div className="ember-qty" aria-label="Quantity">
            <button type="button" aria-label="Decrease quantity" onClick={() => setQty(Math.max(1, qty - 1))}><Minus size={13} /></button>
            <span aria-live="polite">{qty}</span>
            <button type="button" aria-label="Increase quantity" onClick={() => setQty(qty + 1)}><Plus size={13} /></button>
          </div>
          <button type="button" className="ember-add-btn" onClick={() => onAdd(item, qty, [])}>Add to order</button>
          <button type="button" className="ember-outline-btn" onClick={() => onCustomize(item)}>Customize</button>
        </div>
      </div>
      <div className="ember-thumbs" aria-hidden="true">
        {next.map((d) => <img key={d.id} src={d.image} alt="" loading="lazy" />)}
      </div>
      <div className="ember-chevron" aria-hidden="true"><ChevronDown size={20} strokeWidth={1.5} /></div>
    </section>
  );
};

const CustomizeModal = ({ item, onClose, onAdd }) => {
  const [qty, setQty] = useState(1);
  const [extras, setExtras] = useState([]);
  if (!item) return null;
  const toggle = (ex) => setExtras((prev) => (prev.includes(ex.id) ? prev.filter((x) => x !== ex.id) : [...prev, ex.id]));
  const total = (item.price + EXTRAS.filter((e) => extras.includes(e.id)).reduce((s, e) => s + e.price, 0)) * qty;
  return (
    <div className="cine-overlay" role="dialog" aria-modal="true" aria-label={`Customize ${item.name}`}>
      <div className="cine-modal">
        <button type="button" className="cine-close" aria-label="Close" onClick={onClose}><X size={18} /></button>
        <img src={item.image} alt="" className="cine-modal-img" loading="lazy" />
        <h3>{item.name}</h3>
        <p>{item.desc}</p>
        <div className="cine-extras">
          {EXTRAS.map((ex) => (
            <label key={ex.id} className={extras.includes(ex.id) ? 'on' : ''}>
              <input type="checkbox" checked={extras.includes(ex.id)} onChange={() => toggle(ex)} />
              {ex.name} <span>+₹{ex.price}</span>
            </label>
          ))}
        </div>
        <div className="ember-buy-row">
          <div className="ember-qty">
            <button type="button" aria-label="Decrease quantity" onClick={() => setQty(Math.max(1, qty - 1))}><Minus size={13} /></button>
            <span>{qty}</span>
            <button type="button" aria-label="Increase quantity" onClick={() => setQty(qty + 1)}><Plus size={13} /></button>
          </div>
          <button type="button" className="ember-add-btn" onClick={() => { onAdd(item, qty, extras); onClose(); }}>
            Add · ₹{total}
          </button>
        </div>
      </div>
    </div>
  );
};

const CartDrawer = ({ cart, open, onClose, onQty, onRemove, onCheckout }) => {
  const subtotal = cart.reduce((s, line) => s + line.unitPrice * line.qty, 0);
  const gst = Math.round(subtotal * 0.05);
  return (
    <div className={`cine-drawer-wrap ${open ? 'open' : ''}`} aria-hidden={!open}>
      <div className="cine-scrim" onClick={onClose} />
      <aside className="cine-drawer" aria-label="Shopping cart">
        <div className="cine-drawer-head">
          <h3>Your order</h3>
          <button type="button" className="cine-close" aria-label="Close cart" onClick={onClose}><X size={18} /></button>
        </div>
        {cart.length === 0 ? (
          <p className="cine-empty">Your cart is empty. Add something delicious.</p>
        ) : (
          <>
            <ul className="cine-cart-lines">
              {cart.map((line) => (
                <li key={line.key}>
                  <img src={line.image} alt="" loading="lazy" />
                  <div>
                    <strong>{line.name}</strong>
                    {line.extras.length > 0 && <small>{line.extras.join(', ')}</small>}
                    <span>₹{line.unitPrice * line.qty}</span>
                  </div>
                  <div className="ember-qty small">
                    <button type="button" aria-label="Decrease" onClick={() => onQty(line.key, line.qty - 1)}><Minus size={12} /></button>
                    <span>{line.qty}</span>
                    <button type="button" aria-label="Increase" onClick={() => onQty(line.key, line.qty + 1)}><Plus size={12} /></button>
                  </div>
                  <button type="button" className="cine-trash" aria-label={`Remove ${line.name}`} onClick={() => onRemove(line.key)}><Trash2 size={15} /></button>
                </li>
              ))}
            </ul>
            <div className="cine-totals">
              <div><span>Subtotal</span><span>₹{subtotal}</span></div>
              <div><span>GST (5%)</span><span>₹{gst}</span></div>
              <div className="grand"><span>Total</span><span>₹{subtotal + gst}</span></div>
            </div>
            <button type="button" className="ember-add-btn wide" onClick={onCheckout}>Checkout</button>
          </>
        )}
      </aside>
    </div>
  );
};

const CheckoutModal = ({ cart, open, onClose, onPlaced }) => {
  const [form, setForm] = useState({ name: '', phone: '', address: '', payment: 'upi' });
  const [error, setError] = useState('');
  if (!open) return null;
  const subtotal = cart.reduce((s, l) => s + l.unitPrice * l.qty, 0);
  const total = subtotal + Math.round(subtotal * 0.05);
  const submit = (e) => {
    e.preventDefault();
    if (!form.name.trim() || form.phone.replace(/\D/g, '').length < 10 || !form.address.trim()) {
      setError('Please fill name, a 10-digit phone and address.');
      return;
    }
    onPlaced(form, total);
  };
  return (
    <div className="cine-overlay" role="dialog" aria-modal="true" aria-label="Checkout">
      <form className="cine-modal" onSubmit={submit}>
        <button type="button" className="cine-close" aria-label="Close checkout" onClick={onClose}><X size={18} /></button>
        <h3>Checkout</h3>
        <p>{cart.length} item(s) · Total ₹{total}</p>
        <label className="cine-field">Name<input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} autoComplete="name" /></label>
        <label className="cine-field">Phone<input value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} inputMode="tel" autoComplete="tel" /></label>
        <label className="cine-field">Address<textarea value={form.address} onChange={(e) => setForm({ ...form, address: e.target.value })} rows={2} /></label>
        <div className="cine-pay" role="radiogroup" aria-label="Payment method">
          {['upi', 'card', 'cod'].map((m) => (
            <label key={m} className={form.payment === m ? 'on' : ''}>
              <input type="radio" name="payment" checked={form.payment === m} onChange={() => setForm({ ...form, payment: m })} />
              {m === 'upi' ? 'UPI' : m === 'card' ? 'Card' : 'Cash on delivery'}
            </label>
          ))}
        </div>
        {error && <p className="cine-error" role="alert">{error}</p>}
        <button type="submit" className="ember-add-btn wide">Place order · ₹{total}</button>
      </form>
    </div>
  );
};

const Home = () => {
  const [cart, setCart] = useState([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [customizing, setCustomizing] = useState(null);
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [placed, setPlaced] = useState(null);
  const [activeCat, setActiveCat] = useState('ALL');
  const [reserved, setReserved] = useState(false);
  const [toast, setToast] = useState('');

  const cartCount = useMemo(() => cart.reduce((s, l) => s + l.qty, 0), [cart]);

  const showToast = (msg) => { setToast(msg); setTimeout(() => setToast(''), 2200); };

  const addToCart = (item, qty, extraIds) => {
    const chosen = EXTRAS.filter((e) => extraIds.includes(e.id));
    const unitPrice = item.price + chosen.reduce((s, e) => s + e.price, 0);
    const key = `${item.id}|${extraIds.slice().sort().join(',')}`;
    setCart((prev) => {
      const found = prev.find((l) => l.key === key);
      if (found) return prev.map((l) => (l.key === key ? { ...l, qty: l.qty + qty } : l));
      return [...prev, { key, id: item.id, name: item.name, image: item.image, qty, unitPrice, extras: chosen.map((e) => e.name) }];
    });
    showToast(`${item.name} added to order`);
  };

  const scrollToDish = (cat) => {
    setActiveCat(cat);
    const first = MENU_ITEMS.find((i) => i.category === cat);
    if (first) document.getElementById(`dish-${first.id}`)?.scrollIntoView({ behavior: 'smooth' });
  };

  const featured = MENU_ITEMS.slice(0, 6);
  const gridItems = activeCat === 'ALL' ? MENU_ITEMS : MENU_ITEMS.filter((i) => i.category === activeCat);

  return (
    <div className="ember-home-v2">
      <button type="button" className="cine-cart-fab" aria-label={`Open cart, ${cartCount} items`} onClick={() => setCartOpen(true)}>
        <ShoppingBag size={20} />
        {cartCount > 0 && <span>{cartCount}</span>}
      </button>
      {toast && <div className="cine-toast" role="status">{toast}</div>}

      <nav className="cine-cat-nav" aria-label="Food categories">
        {CATEGORIES.map((cat) => (
          <button key={cat} type="button" className={activeCat === cat ? 'on' : ''} onClick={() => scrollToDish(cat)}>{cat}</button>
        ))}
      </nav>

      {featured.map((item, i) => (
        <DishSection key={item.id} item={item} index={i} onAdd={addToCart} onCustomize={setCustomizing} />
      ))}

      <section className="cine-section" aria-label="Full menu">
        <div className="ember-cat-label center"><Flame size={14} /> THE MENU</div>
        <h2 className="cine-h2">Crafted over fire,<br /><em>served with love.</em></h2>
        <div className="cine-cat-pills" role="tablist" aria-label="Filter menu">
          {['ALL', ...CATEGORIES].map((cat) => (
            <button key={cat} type="button" role="tab" aria-selected={activeCat === cat} className={activeCat === cat ? 'on' : ''} onClick={() => setActiveCat(cat)}>{cat}</button>
          ))}
        </div>
        <div className="cine-grid">
          {gridItems.map((item) => (
            <article key={item.id} className="cine-card">
              <img src={item.image} alt={item.name} loading="lazy" />
              <div className="cine-card-body">
                <span className="cine-card-cat">{item.category} · Pure Veg</span>
                <h3>{item.name}</h3>
                <p>{item.desc}</p>
                <div className="cine-card-row">
                  <strong>₹{item.price}</strong>
                  <div>
                    <button type="button" className="ember-outline-btn small" onClick={() => setCustomizing(item)}>Customize</button>
                    <button type="button" className="ember-add-btn small" onClick={() => addToCart(item, 1, [])}>Add</button>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="cine-section kitchen" aria-label="Our kitchen">
        <div className="cine-kitchen-grid">
          <img src="/zorko-feast.webp" alt="ZORKO kitchen feast" loading="lazy" />
          <div>
            <div className="ember-cat-label"><ChefHat size={14} /> OUR KITCHEN</div>
            <h2 className="cine-h2 left">Fire, flavour<br /><em>and fresh craft.</em></h2>
            <p>Every ZORKO dish is built to order in our Firozabad kitchen — dough rolled fresh, patties crisped on the griddle, paneer charred over open flame, and sauces made in-house every morning. 100% pure vegetarian, always.</p>
            <div className="cine-stats">
              <div><strong>100%</strong><span>Pure Veg</span></div>
              <div><strong>40+</strong><span>Dishes</span></div>
              <div><strong>10–10</strong><span>Open Daily</span></div>
            </div>
          </div>
        </div>
      </section>

      <section className="cine-section" aria-label="Table reservation">
        <div className="ember-cat-label center"><CalendarCheck size={14} /> RESERVATION</div>
        <h2 className="cine-h2">Book your table</h2>
        {reserved ? (
          <p className="cine-success" role="status">Table request received. We will call you to confirm shortly.</p>
        ) : (
          <form className="cine-reserve" onSubmit={(e) => { e.preventDefault(); setReserved(true); }}>
            <label className="cine-field">Name<input required autoComplete="name" /></label>
            <label className="cine-field">Phone<input required inputMode="tel" autoComplete="tel" /></label>
            <label className="cine-field">Date<input required type="date" /></label>
            <label className="cine-field">Time<input required type="time" /></label>
            <label className="cine-field">Guests
              <select required defaultValue="2"><option>2</option><option>3</option><option>4</option><option>5</option><option>6+</option></select>
            </label>
            <button type="submit" className="ember-add-btn wide">Reserve table</button>
          </form>
        )}
      </section>

      <section className="ember-screen ember-visit-screen" aria-label="Visit us">
        <div className="ember-copy center static">
          <div className="ember-cat-label center"><Flame size={14} /> VISIT US</div>
          <h2>Taste the fire,<br /><em>feel the flavour.</em></h2>
          <div className="cine-visit-grid">
            <div><MapPin size={20} /><strong>Find Us</strong><span>Shivhare Fitness Building, Jalesar Road, Vibhav Nagar, Firozabad</span></div>
            <div><Phone size={20} /><strong>Call Us</strong><span>+91 8077093159</span></div>
            <div><Clock size={20} /><strong>Open Daily</strong><span>10:00 AM – 10:00 PM</span></div>
          </div>
          <div className="ember-buy-row center">
            <Link to="/menu" className="ember-add-btn">See full menu</Link>
            <Link to="/book" className="ember-outline-btn">Book a table</Link>
          </div>
        </div>
      </section>

      <CustomizeModal item={customizing} onClose={() => setCustomizing(null)} onAdd={addToCart} />
      <CartDrawer
        cart={cart}
        open={cartOpen}
        onClose={() => setCartOpen(false)}
        onQty={(key, qty) => setCart((prev) => (qty < 1 ? prev.filter((l) => l.key !== key) : prev.map((l) => (l.key === key ? { ...l, qty } : l))))}
        onRemove={(key) => setCart((prev) => prev.filter((l) => l.key !== key))}
        onCheckout={() => { setCartOpen(false); setCheckoutOpen(true); }}
      />
      <CheckoutModal
        cart={cart}
        open={checkoutOpen}
        onClose={() => setCheckoutOpen(false)}
        onPlaced={(form, total) => {
          setPlaced({ ...form, total, id: `ZRK${Date.now().toString().slice(-6)}` });
          setCart([]);
          setCheckoutOpen(false);
        }}
      />
      {placed && (
        <div className="cine-overlay" role="dialog" aria-modal="true" aria-label="Order placed">
          <div className="cine-modal center">
            <h3>Order placed</h3>
            <p>Order {placed.id} · ₹{placed.total} · {placed.payment.toUpperCase()}</p>
            <p>Thank you, {placed.name}. We will call {placed.phone} to confirm.</p>
            <button type="button" className="ember-add-btn wide" onClick={() => setPlaced(null)}>Done</button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Home;
