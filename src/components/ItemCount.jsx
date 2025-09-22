import React, { useState } from 'react';
import '../components/itemCount.css'; // opcional

export default function ItemCount({ stock = 0, initial = 1, onAdd, disabled = false }) {
  const [qty, setQty] = useState(initial);

  const dec = () => setQty(q => Math.max(1, q - 1));
  const inc = () => setQty(q => Math.min(stock, q + 1));

  return (
    <div className="item-count">
      <div className="item-count__controls">
        <button onClick={dec} disabled={disabled || qty <= 1}>–</button>
        <span>{qty}</span>
        <button onClick={inc} disabled={disabled || qty >= stock || stock === 0}>+</button>
      </div>
      <button
        className="btn"
        onClick={() => onAdd(qty)}
        disabled={disabled || stock === 0}
      >
        Agregar al carrito
      </button>
      {stock > 0 && <small className="hint">Stock disponible: {stock}</small>}
    </div>
  );
}

