import React from 'react';
import { Link, NavLink } from 'react-router-dom';
import CartWidget from './CartWidget';
import './NavBar.css';

const NavBar = () => {
  return (
    <header className="navbar" role="banner">
      {/* Logo */}
      <div className="brand">
        <Link to="/" aria-label="Ir al inicio">
          <img
            src="/images/logo.jpg"  /* tu logo en public/images/logo.jpg */
            alt="Logo de la tienda"
            className="brand__img"
          />
        </Link>
      </div>

      {/* Navigation */}
      <nav className="nav" aria-label="Principal">
        <ul className="nav__list">
          <li><NavLink className="nav-btn" to="/" end>Inicio</NavLink></li>
          <li><NavLink className="nav-btn" to="/category/camisas">Camisas</NavLink></li>
          <li><NavLink className="nav-btn" to="/category/pantalones">Pantalones</NavLink></li>
          <li><NavLink className="nav-btn" to="/category/zapatos">Zapatos</NavLink></li>
          <li><NavLink className="nav-btn" to="/builder"> Crea tú Outfit </NavLink></li> {/* nuevo */}
          <li><NavLink className="nav-btn" to="/cart">Carrito</NavLink></li> 
        </ul>
      </nav>

      {/* Cart */}
      <CartWidget count={0} />
    </header>
  );
};

export default NavBar;



