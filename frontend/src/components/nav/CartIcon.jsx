import React from 'react';
import { NavLink } from 'react-router-dom';
import { useSelector } from 'react-redux';

const CartIcon = () => {
  const cart = useSelector(s => s.cart);
  return (
    <NavLink to="/cart" className="cart-icon">
      <span role="img" aria-label="cart">🛒</span>
      {cart.items.length > 0 && <span className="cart-badge">{cart.items.length}</span>}
    </NavLink>
  );
};

export default CartIcon;
