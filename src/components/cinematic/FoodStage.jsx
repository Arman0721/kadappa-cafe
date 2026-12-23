import React from 'react';

/* Layered ingredient assembly stages, built from original CSS/SVG layers.
   Each layer falls with its own delay, rotation and squash when the
   section enters the viewport (.in-view on the parent section). */

export const BurgerStage = () => (
  <div className="food-stage" role="img" aria-label="Burger ingredients assembling layer by layer">
    <div className="stage-plate" aria-hidden="true" />
    <div className="burger-stack" aria-hidden="true">
      <div className="layer bun-bottom" />
      <div className="layer sauce" />
      <div className="layer patty" />
      <div className="layer cheese" />
      <div className="layer tomato" />
      <div className="layer lettuce" />
      <div className="layer bun-top"><i /><i /><i /><i /><i /></div>
    </div>
    <div className="stage-flames" aria-hidden="true"><span /><span /><span /><span /><span /></div>
    <div className="stage-steam" aria-hidden="true"><span /><span /><span /></div>
  </div>
);

export const PizzaStage = () => (
  <div className="food-stage" role="img" aria-label="Pizza assembling: dough, sauce, cheese, tomatoes and basil">
    <div className="pizza-board" aria-hidden="true" />
    <div className="pizza-stack" aria-hidden="true">
      <div className="layer dough" />
      <div className="layer pizza-sauce" />
      <div className="layer pizza-cheese" />
      <div className="layer pizza-toppings">
        <i className="tom t1" /><i className="tom t2" /><i className="tom t3" /><i className="tom t4" /><i className="tom t5" />
      </div>
      <div className="layer pizza-basil">
        <i className="leaf l1" /><i className="leaf l2" /><i className="leaf l3" /><i className="leaf l4" /><i className="leaf l5" /><i className="leaf l6" />
      </div>
    </div>
    <div className="stage-steam" aria-hidden="true"><span /><span /><span /></div>
  </div>
);

export const SkilletStage = () => (
  <div className="food-stage" role="img" aria-label="Sizzling paneer skillet with butter, flames, herbs and steam">
    <div className="skillet" aria-hidden="true">
      <div className="skillet-pan">
        <div className="skillet-butter" />
        <div className="skillet-paneer"><i /><i /><i /><i /><i /><i /></div>
        <div className="skillet-herbs"><i /><i /><i /><i /><i /><i /><i /><i /></div>
      </div>
      <div className="skillet-handle" />
    </div>
    <div className="stage-flames big" aria-hidden="true"><span /><span /><span /><span /><span /><span /><span /></div>
    <div className="stage-steam dense" aria-hidden="true"><span /><span /><span /><span /><span /></div>
    <div className="stage-sparks" aria-hidden="true"><i /><i /><i /><i /><i /><i /><i /><i /></div>
  </div>
);

export const PhotoStage = ({ item }) => (
  <div className="food-stage" role="img" aria-label={item.name}>
    <div className="stage-plate" aria-hidden="true" />
    <img src={item.image} alt="" className="stage-photo" loading="lazy" />
    <div className="stage-flames" aria-hidden="true"><span /><span /><span /><span /><span /></div>
    <div className="stage-steam" aria-hidden="true"><span /><span /><span /></div>
  </div>
);
