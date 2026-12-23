import React, { useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight, Flame, MapPin, Phone, Clock } from 'lucide-react';

const DISHES = [
  {
    id: 'burger',
    category: 'BURGERS',
    name: 'The ZORKO Burger',
    lines: ['Double cheese overload', 'Crispy veg patty', 'House sauce'],
    price: 129,
    image: '/zorko-burger.webp',
    glow: 'rgba(255,122,26,0.55)',
  },
  {
    id: 'pizza',
    category: 'PIZZAS',
    name: 'The Tandoori Paneer',
    lines: ['Smoky tandoori paneer', 'Mozzarella', 'Fresh capsicum'],
    price: 249,
    image: '/zorko-pizza.webp',
    glow: 'rgba(255,180,0,0.5)',
  },
  {
    id: 'momos',
    category: 'MOMOS',
    name: 'The Kurkure Momos',
    lines: ['Crunchy golden shell', 'Spiced veg filling', 'Fiery chutney'],
    price: 119,
    image: '/zorko-momos.webp',
    glow: 'rgba(255,90,40,0.5)',
  },
  {
    id: 'coffee',
    category: 'COLD COFFEE',
    name: 'The Signature Coffee',
    lines: ['Slow-brewed coffee', 'Creamy blend', 'Chocolate finish'],
    price: 109,
    image: '/zorko-drinks.webp',
    glow: 'rgba(255,200,90,0.45)',
  },
];

const DishSection = ({ dish, index }) => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const rotate = useTransform(scrollYProgress, [0, 0.5, 1], [-30, 0, 28]);
  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [0.72, 1.06, 0.86]);
  const y = useTransform(scrollYProgress, [0, 1], [90, -90]);
  const layerY = useTransform(scrollYProgress, [0, 0.5], [70, 0]);
  const layerOpacity = useTransform(scrollYProgress, [0.05, 0.45], [0, 1]);
  const textX = useTransform(scrollYProgress, [0, 0.5], [index % 2 ? 80 : -80, 0]);
  const flip = index % 2 === 1;

  return (
    <section ref={ref} className="ember-dish" style={{ '--glow': dish.glow }}>
      <div className="ember-glow" aria-hidden="true" />
      <div className={`ember-dish-inner ${flip ? 'flip' : ''}`}>
        <motion.div className="ember-dish-text" style={{ x: textX }}>
          <div className="ember-eyebrow"><Flame size={14} /> {dish.category}</div>
          <h2>{dish.name}</h2>
          <ul>
            {dish.lines.map((line) => <li key={line}>{line}</li>)}
          </ul>
          <div className="ember-price-row">
            <span className="ember-price">₹{dish.price}</span>
            <Link to="/menu" className="ember-order-btn">Add to order <ArrowRight size={16} /></Link>
          </div>
        </motion.div>
        <div className="ember-dish-visual">
          <motion.div className="ember-ring" style={{ rotate }} aria-hidden="true" />
          <motion.img
            src={dish.image}
            alt={dish.name}
            className="ember-dish-img"
            style={{ rotate, scale, y }}
            loading="lazy"
          />
          <motion.div className="ember-layer-chip chip-a" style={{ y: layerY, opacity: layerOpacity }}>{dish.lines[0]}</motion.div>
          <motion.div className="ember-layer-chip chip-b" style={{ y: layerY, opacity: layerOpacity }}>{dish.lines[1]}</motion.div>
          <motion.div className="ember-layer-chip chip-c" style={{ y: layerY, opacity: layerOpacity }}>{dish.lines[2]}</motion.div>
        </div>
      </div>
    </section>
  );
};

const Home = () => {
  const heroRef = useRef(null);
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ['start start', 'end start'] });
  const heroScale = useTransform(scrollYProgress, [0, 1], [1, 1.18]);
  const heroY = useTransform(scrollYProgress, [0, 1], [0, 120]);
  const titleY = useTransform(scrollYProgress, [0, 1], [0, -70]);

  return (
    <div className="ember-home">
      <section ref={heroRef} className="ember-hero">
        <motion.img src="/zorko-feast.webp" alt="ZORKO feast" className="ember-hero-bg" style={{ scale: heroScale, y: heroY }} />
        <div className="ember-hero-shade" />
        <motion.div className="ember-hero-content" style={{ y: titleY }}>
          <img src="/zorko-logo.webp" alt="ZORKO" className="ember-hero-logo" />
          <div className="ember-eyebrow center"><Flame size={14} /> BRAND OF FOOD LOVERS</div>
          <h1>ZORKO</h1>
          <p>100% pure-veg burgers, pizzas, pasta, chowmein &amp; more —<br />scroll and watch every dish come alive.</p>
          <div className="ember-hero-actions">
            <Link to="/menu" className="ember-order-btn big">Explore Menu <ArrowRight size={17} /></Link>
            <Link to="/book" className="ember-ghost-btn">Book a Table</Link>
          </div>
          <div className="ember-cats">
            {['BURGERS', 'PIZZAS', 'PASTA', 'CHOWMEIN', 'MOMOS'].map((c) => (
              <Link key={c} to="/menu">{c}</Link>
            ))}
          </div>
        </motion.div>
        <div className="ember-scroll-hint">SCROLL</div>
      </section>

      {DISHES.map((dish, i) => <DishSection key={dish.id} dish={dish} index={i} />)}

      <section className="ember-visit">
        <div className="ember-eyebrow center"><Flame size={14} /> VISIT US</div>
        <h2>Taste the fire,<br /><em>feel the flavour.</em></h2>
        <div className="ember-visit-grid">
          <div><MapPin size={20} /><strong>Find Us</strong><span>Shivhare Fitness Building, Jalesar Road, Vibhav Nagar, Firozabad</span></div>
          <div><Phone size={20} /><strong>Call Us</strong><span>+91 8077093159</span></div>
          <div><Clock size={20} /><strong>Open Daily</strong><span>10:00 AM – 10:00 PM</span></div>
        </div>
        <Link to="/menu" className="ember-order-btn big">See Full Menu <ArrowRight size={17} /></Link>
      </section>
    </div>
  );
};

export default Home;
