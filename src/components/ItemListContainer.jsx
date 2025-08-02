import React from 'react';
import './ItemListContainer.css';

const ItemListContainer = ({ greeting }) => {
  return (
    <div className="item-container">
      <h1>{greeting}</h1>
      <p>Explora nuestros outfits personalizados y compra el que más te guste.</p>
    </div>
  );
};

export default ItemListContainer;

