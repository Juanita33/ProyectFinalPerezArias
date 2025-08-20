import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import './ProductDetail.css';
import '../styles/productMedia.css';
import ItemCount from './ItemCount';
import { useCart } from '../context/CartContext';

const ProductDetail = ({ product }) => {
  const { addItem } = useCart();
  const [qty, setQty] = useState(1);

  const thumbClass =
    product.category === 'pantalones'
      ? 'detail-thumb detail-thumb--pant'
      : 'detail-thumb';

  const handleAdd = () => {
    if (!product) return;
    addItem(product, qty); // <- AGREGA UNA PRENDA SUELTA
    alert(`Agregado: ${qty} x "${product.title}"`);
  };

  return (
    <div className="detail">
      <div className={thumbClass}>
        {product.image ? <img src={product.image} alt={product.title} /> : <div className="placeholder">IMG</div>}
      </div>

      <div className="detail-info">
        <h2 className="detail-title">{product.title}</h2>
        <p className="detail-category">Categoría: {product.category}</p>
        <p className="detail-desc">{product.description}</p>
        <p className="detail-price">${product.price}</p>

        <ItemCount initial={1} min={1} max={10} onChange={setQty} />

        <div className="detail-actions" style={{ marginTop: 12 }}>
          <button className="btn" onClick={handleAdd}>Agregar al carrito</button>
          <Link className="btn btn-outline" to={-1}>Volver</Link>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;








