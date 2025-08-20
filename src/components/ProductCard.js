import React from 'react';
import { Link } from 'react-router-dom';
import './ProductCard.css';
import '../styles/productMedia.css'; // <--- importante


const ProductCard = ({ product }) => {
  return (
    <div className="card">
      <div className="thumb">
        {product.image ? (
          <img src={product.image} alt={product.title} />
        ) : (
          <div className="placeholder">IMG</div>
        )}
      </div>
      <div className="card-body">
        <h3>{product.title}</h3>
        <p className="price">${product.price}</p>
        <Link className="btn" to={`/item/${product.id}`}>Ver detalle</Link>
      </div>
    </div>
  );
};

export default ProductCard;
