import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import NavBar from './components/NavBar';
import ItemListContainer from './components/ItemListContainer';
import ItemDetailContainer from './components/ItemDetailContainer';
import OutfitBuilder from './components/OutfitBuilder';
import CartPage from './pages/CartPage';
import { CartProvider } from './context/CartContext';
import './App.css';

function App() {
  return (
    <CartProvider>
      <BrowserRouter>
        <NavBar />
        <Routes>
          <Route path="/" element={<ItemListContainer greeting="¡Bienvenido a Stylish, elige tu outfit ideal!" />} />
          <Route path="/category/:categoryId" element={<ItemListContainer greeting="Catálogo filtrado" />} />
          <Route path="/item/:itemId" element={<ItemDetailContainer />} />
          <Route path="/builder" element={<OutfitBuilder />} />
          <Route path="/cart" element={<CartPage />} />
          <Route path="*" element={<div style={{ padding: 30 }}><h2>Página no encontrada</h2></div>} />
        </Routes>
      </BrowserRouter>
    </CartProvider>
  );
}

export default App;
