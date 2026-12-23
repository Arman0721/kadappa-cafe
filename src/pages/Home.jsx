import React, { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ChevronDown, Minus, Plus } from 'lucide-react';

const DISHES = [
  {
    id: 'burger', category: 'BURGERS', name: 'The ZORKO Burger',
    desc: 'Double cheese overload. Crispy veg patty. House sauce.',
    price: 129, image: '/zorko-burger.webp',
  },
  {
    id: 'pizza', category: 'PIZZA', name: 'The Tandoori Paneer',
    desc: 'Smoky tandoori paneer. Mozzarella. Fresh capsicum.',
    price: 249, image: '/zorko-pizza.webp',
  },
  {
    id: 'momos', category: 'MOMOS', name: 'The Kurkure Momos',
    desc: 'Crunchy golden shell. Spiced veg filling. Fiery chutney.',
    price: 119, image: '/zorko-momos.webp',
  },
  {
    id: 'pasta', category: 'PASTA', name: 'The Pink Sauce Pasta',
    desc: 'Signature pink sauce. Penne pasta. Italian herbs.',
    price: 169, image: '/zorko-feast.webp',
  },
  {
    id: 'chowmein', category: 'CHOWMEIN', name: 'The Schezwan Chowmein',
    desc: 'Wok-tossed noodles. Schezwan spice. Crunchy veggies.',
    price: 129, image: '/zorko-momos.webp',
  },
  {
    id: 'coffee', category: 'COLD COFFEE', name: 'The Signature Coffee',
    desc: 'Slow-brewed coffee. Creamy blend. Chocolate finish.',
    price: 109, image: '/zorko-drinks.webp',
  },
];

const DishSection = ({ dish, index }) => {
  const ref = useRef(null);
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'center center'] });

  // Layer-by-layer assembly: three slices of the dish drop in one by one
  const slice1Y = useTransform(scrollYProgress, [0.15, 0.55], [-260, 0]);
  const slice2Y = useTransform(scrollYProgress, [0.3, 0.7], [-320, 0]);
  const slice3Y = useTransform(scrollYProgress, [0.45, 0.85], [-380, 0]);
  const sliceOpacity = useTransform(scrollYProgress, [0.1, 0.4], [0, 1]);
  const flameOpacity = useTransform(scrollYProgress, [0.7, 0.95], [0, 1]);
  const textOpacity = useTransform(scrollYProgress, [0.55, 0.9], [0, 1]);
  const textY = useTransform(scrollYProgress, [0.55, 0.9], [46, 0]);
  const plateScale = useTransform(scrollYProgress, [0, 0.5], [0.8, 1]);

  const next = DISHES.slice(index + 1).concat(DISHES.slice(0, index)).slice(0, 3);

  return (
    <section ref={ref} className="ember-screen">
      <div className="ember-stage">
        <motion.div className="ember-flames" style={{ opacity: flameOpacity }} aria-hidden="true">
          <span /><span /><span /><span /><span />
        </motion.div>
        <motion.div className="ember-plate" style={{ scale: plateScale }} aria-hidden="true" />
        <div className="ember-dish-stack" role="img" aria-label={dish.name}>
          <motion.div className="ember-slice s1" style={{ y: slice1Y, opacity: sliceOpacity, backgroundImage: `url(${dish.image})` }} />
          <motion.div className="ember-slice s2" style={{ y: slice2Y, opacity: sliceOpacity, backgroundImage: `url(${dish.image})` }} />
          <motion.div className="ember-slice s3" style={{ y: slice3Y, opacity: sliceOpacity, backgroundImage: `url(${dish.image})` }} />
        </div>
        <div className="ember-steam" aria-hidden="true"><span /><span /><span /></div>
      </div>

      <motion.div className="ember-copy" style={{ opacity: textOpacity, y: textY }}>
        <h2>{dish.name}</h2>
        <p>{dish.desc}</p>
        <div className="ember-amount">₹{dish.price}</div>
        <div className="ember-buy-row">
          <div className="ember-qty">
            <button type="button" aria-label="Decrease quantity" onClick={() => setQty(Math.max(1, qty - 1))}><Minus size={13} /></button>
            <span>{qty}</span>
            <button type="button" aria-label="Increase quantity" onClick={() => setQty(qty + 1)}><Plus size={13} /></button>
          </div>
          <button
            type="button"
            className="ember-add-btn"
            onClick={() => { setAdded(true); setTimeout(() => setAdded(false), 1800); }}
          >
            {added ? 'Added ✓' : 'Add to order'}
          </button>
        </div>
      </motion.div>

      <div className="ember-thumbs" aria-hidden="true">
        {next.map((d) => <img key={d.id} src={d.image} alt="" loading="lazy" />)}
      </div>
      <div className="ember-chevron" aria-hidden="true"><ChevronDown size={20} strokeWidth={1.5} /></div>
    </section>
  );
};

const Home = () => (
  <div className="ember-home-v2">
    {DISHES.map((dish, i) => <DishSection key={dish.id} dish={dish} index={i} />)}
    <section className="ember-screen ember-visit-screen">
      <div className="ember-copy center">
        <h2>Visit ZORKO</h2>
        <p>Shivhare Fitness Building, Jalesar Road, Vibhav Nagar, Firozabad</p>
        <p>Open daily 10:00 AM – 10:00 PM · +91 8077093159</p>
        <div className="ember-buy-row center">
          <Link to="/menu" className="ember-add-btn">See full menu</Link>
          <Link to="/book" className="ember-outline-btn">Book a table</Link>
        </div>
      </div>
    </section>
  </div>
);

export default Home;
