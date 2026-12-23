import React from 'react';
import { Link, NavLink } from 'react-router-dom';
import { ShoppingBag } from 'lucide-react';

const Navbar = () => {
  return (
    <header className="ember-nav">
      <div className="ember-nav-row">
        <Link to="/" className="ember-brand">
          <img src="/zorko-logo.webp" alt="ZORKO" />
          <span>ZORKO</span>
        </Link>
        <nav className="ember-nav-links">
          <NavLink to="/menu">MENU</NavLink>
          <NavLink to="/about">OUR KITCHEN</NavLink>
          <NavLink to="/contact">VISIT</NavLink>
        </nav>
        <Link to="/book" className="ember-bag" aria-label="Book a table">
          <ShoppingBag size={19} strokeWidth={1.6} />
        </Link>
      </div>
      <div className="ember-subnav">
        <Link to="/menu">BURGERS</Link>
        <span>|</span>
        <Link to="/menu">PIZZA</Link>
        <span>|</span>
        <Link to="/menu">PASTA</Link>
        <span>|</span>
        <Link to="/menu">CHOWMEIN</Link>
        <span>|</span>
        <Link to="/menu">MOMOS</Link>
      </div>
    </header>
  );
};

export default Navbar;
