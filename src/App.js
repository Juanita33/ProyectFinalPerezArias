// src/App.js
import React from 'react';
import { HashRouter, Routes, Route, Navigate } from 'react-router-dom';
import NavBar from './components/NavBar';
import ItemListContainer from './components/ItemListContainer';
import ItemDetailContainer from './components/ItemDetailContainer';
import OutfitBuilder from './components/OutfitBuilder';
import CartPage from './pages/CartPage';
import CheckoutForm from './components/CheckoutForm'; // <-- añade este componente si aún no existe
import { CartProvider } from './context/CartContext';
import './App.css';

function App() {
  return (
    <CartProvider>
      {/* HashRouter evita 404 al refrescar rutas en GitHub Pages */}
      <HashRouter>
        <NavBar />
        <main style={{ padding: 16, maxWidth: 1200, margin: '0 auto' }}>
          <Routes>
            {/* Catálogo completo */}
            <Route
              path="/"
              element={<ItemListContainer greeting="¡Bienvenido a Stylish, elige tu outfit ideal!" />}
            />

            {/* Catálogo por categoría */}
            <Route
              path="/category/:categoryId"
              element={<ItemListContainer greeting="Catálogo filtrado" />}
            />

            {/* Detalle de producto */}
            <Route path="/item/:itemId" element={<ItemDetailContainer />} />

            {/* Builder que ya tenías */}
            <Route path="/builder" element={<OutfitBuilder />} />

            {/* Carrito */}
            <Route path="/cart" element={<CartPage />} />

            {/* Checkout (genera orden en Firestore y muestra id) */}
            <Route path="/CheckOut" element={<CheckoutForm />} />

            {/* Not found → redirige al catálogo */}
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </main>
      </HashRouter>
    </CartProvider>
  );
}

export default App;

