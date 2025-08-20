import React from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import './CartWidget.css';

const CartWidget = () => {
  const { count } = useCart();

  return (
    <Link
      to="/cart"
      className="cart-btn"
      aria-label={`Carrito, ${count} ${count === 1 ? 'ítem' : 'ítems'}`}
    >
      {/* Ícono carrito (SVG, sin dependencias) */}
      <svg
        className="cart-icon"
        width="28"
        height="28"
        viewBox="0 0 24 24"
        fill="none"
        aria-hidden="true"
      >
        <path d="M7 4h-2l-1 2v2h2l3 7h8l3-8h-12" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
        <circle cx="10" cy="20" r="1.6" fill="currentColor"/>
        <circle cx="17" cy="20" r="1.6" fill="currentColor"/>
      </svg>

      <span className="cart-label">Carrito</span>

      <span className="cart-badge" aria-live="polite">
        {count}
      </span>
    </Link>
  );
};

export default CartWidget;

