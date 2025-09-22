import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext'; // usa tu contexto
import ItemCount from './ItemCount';               // componente de cantidad
import '../components/productDetail.css'
import { imageUrl } from '../Utils/media'; 
      

export default function ProductDetail({ product }) {
  const { addItem } = useCart();
  const [addedQty, setAddedQty] = useState(0);

  if (!product) return null;

  const handleAdd = (qty) => {
    if (qty <= 0) return;
    // Estructura esperada: { id, title, price, stock, image, description, category }
    const payload = {
      id: product.id,
      title: product.title,
      price: Number(product.price) || 0,
      stock: Number(product.stock) || 0,
      thumbnail: product.image || '', // por compatibilidad con el contexto que espera thumbnail a veces
      image: product.image || ''
    };
    addItem(payload, qty);
    setAddedQty(qty);
  };

  const outOfStock = (Number(product.stock) || 0) <= 0;

  return (
    <section className="product-detail">
      <div className="product-detail__media">
        {product.image ? (
          <img src={imageUrl(product.image)} alt={product.title} />
        ) : (
          <div className="placeholder">Sin imagen</div>
        )}
      </div>

      <div className="product-detail__info">
        <h2>{product.title}</h2>
        <p className="price">${product.price}</p>
        <p className="desc">{product.description}</p>
        {product.category && (
          <p className="meta">
            Categoría: <strong>{product.category}</strong>
          </p>
        )}

        {outOfStock && <p className="no-stock">Producto sin stock</p>}

        {addedQty > 0 ? (
          <div className="post-add-actions">
            <Link className="btn" to="/cart">Ir al carrito</Link>
            <Link className="btn btn--secondary" to="/">Seguir comprando</Link>
          </div>
        ) : (
          <ItemCount
            stock={Number(product.stock) || 0}
            initial={1}
            onAdd={handleAdd}
            disabled={outOfStock}
          />
        )}
      </div>
    </section>
  );
}









