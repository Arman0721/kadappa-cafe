import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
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
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);
  const next = DISHES.slice(index + 1).concat(DISHES.slice(0, index)).slice(0, 3);
  const slice = (delay) => ({
    initial: { y: -420, opacity: 0, rotate: -4 },
    whileInView: { y: 0, opacity: 1, rotate: 0 },
    viewport: { once: false, amount: 0.45 },
    transition: { delay, duration: 0.85, type: 'spring', stiffness: 55, damping: 13 },
  });

  return (
    <section className="ember-screen">
      <div className="ember-stage">
        <motion.div
          className="ember-flames" aria-hidden="true"
          initial={{ opacity: 0, scale: 0.7 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: false, amount: 0.45 }}
          transition={{ delay: 1.15, duration: 0.7 }}
        >
          <span /><span /><span /><span /><span />
        </motion.div>
        <motion.div
          className="ember-plate" aria-hidden="true"
          initial={{ scale: 0.6, opacity: 0 }}
          whileInView={{ scale: 1, opacity: 1 }}
          viewport={{ once: false, amount: 0.45 }}
          transition={{ duration: 0.7 }}
        />
        <motion.img
          src={dish.image}
          alt={dish.name}
          className="ember-dish-photo"
          initial={{ y: -460, opacity: 0, rotate: -7, scale: 0.82 }}
          whileInView={{ y: 0, opacity: 1, rotate: 0, scale: 1 }}
          viewport={{ once: false, amount: 0.45 }}
          transition={{ delay: 0.25, duration: 1.05, type: 'spring', stiffness: 46, damping: 12 }}
        />
        {dish.desc.split('. ').map((part, i) => (
          <motion.span
            key={part}
            className={`ember-ing-chip chip-${i}`}
            initial={{ y: -320, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: false, amount: 0.45 }}
            transition={{ delay: 0.75 + i * 0.32, duration: 0.8, type: 'spring', stiffness: 60, damping: 13 }}
          >
            {part.replace('.', '')}
          </motion.span>
        ))}
        <div className="ember-steam" aria-hidden="true"><span /><span /><span /></div>
      </div>

      <motion.div
        className="ember-copy"
        initial={{ opacity: 0, y: 60 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: false, amount: 0.45 }}
        transition={{ delay: 1.25, duration: 0.75 }}
      >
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
