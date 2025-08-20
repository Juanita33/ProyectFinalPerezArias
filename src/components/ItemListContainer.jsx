import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { getProducts } from '../Utils/mockApi';
import './ItemListContainer.css';
import '../styles/productMedia.css';  // <--- importante

const ItemListContainer = ({ greeting }) => {
  const { categoryId } = useParams();
  const [products, setProducts] = useState([]);
  const [loading, setLoading]   = useState(true);

  useEffect(() => {
    setLoading(true);
    getProducts(categoryId).then(setProducts).finally(() => setLoading(false));
  }, [categoryId]);

  return (
    <div className="item-container">
      <h1 className="title">{greeting}</h1>
      {categoryId && <p className="hint">Filtrando por: <strong>{categoryId}</strong></p>}

      {loading ? (
        <p className="loading">Cargando...</p>
      ) : (
        <div className="products-grid">
          {products.map((prod) => {
            const thumbClass = prod.category === 'pantalones' ? 'thumb thumb--vertical' : 'thumb';
            return (
              <div className="product-card" key={prod.id}>
                <div className={thumbClass}>
                  {prod.image ? <img src={prod.image} alt={prod.title} /> : <div className="placeholder">IMG</div>}
                </div>
                <h3 className="product-title">{prod.title}</h3>
                <p className="price">${prod.price}</p>
                <p className="desc">{prod.description}</p>
                <Link className="btn" to={`/item/${prod.id}`}>Ver detalle</Link>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default ItemListContainer;






