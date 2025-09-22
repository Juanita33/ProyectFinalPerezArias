import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { collection, getDocs, query, where } from 'firebase/firestore';
import { db } from '../firebase';               // <-- usa tu conexión
import './ItemListContainer.css';
import '../styles/productMedia.css';
import { imageUrl } from '../Utils/media';


const ItemListContainer = ({ greeting }) => {
  const { categoryId } = useParams();
  const [products, setProducts] = useState([]);
  const [loading, setLoading]   = useState(true);
  const [error, setError]       = useState(null);

  useEffect(() => {
    let cancelled = false;

    (async () => {
      setLoading(true);
      setError(null);
      try {
        // Colección base
        const ref = collection(db, 'products');
        // Si hay categoría en la URL, filtramos
        const q = categoryId ? query(ref, where('category', '==', categoryId)) : ref;

        const snap = await getDocs(q);
        if (cancelled) return;

        const docs = snap.docs.map(d => ({ id: d.id, ...d.data() }));
        setProducts(docs);
      } catch (e) {
        console.error(e);
        if (!cancelled) setError('No pudimos cargar el catálogo. Intenta nuevamente.');
      } finally {
        if (!cancelled) setLoading(false);
      }
    })();

    return () => { cancelled = true; };
  }, [categoryId]);

  return (
    <div className="item-container">
      <h1 className="title">{greeting}</h1>
      {categoryId && <p className="hint">Filtrando por: <strong>{categoryId}</strong></p>}

      {loading && <p className="loading">Cargando...</p>}
      {error && <p className="error">{error}</p>}

      {!loading && !error && (
        products.length === 0 ? (
          <p className="empty">No hay productos{categoryId ? ` en la categoría “${categoryId}”` : ''}.</p>
        ) : (
          <div className="products-grid">
            {products.map((prod) => {
              const thumbClass = prod.category === 'pantalones' ? 'thumb thumb--vertical' : 'thumb';
              return (
                <div className="product-card" key={prod.id}>
                  <div className={thumbClass}>
                    {prod.image
                      ? <img src={imageUrl(prod.image)} alt={prod.title} />
                      : <div className="placeholder">IMG</div>}
                  </div>
                  <h3 className="product-title">{prod.title}</h3>
                  <p className="price">${prod.price}</p>
                  <p className="desc">{prod.description}</p>
                  <Link className="btn" to={`/item/${prod.id}`}>Ver detalle</Link>
                </div>
              );
            })}
          </div>
        )
      )}
    </div>
  );
};

export default ItemListContainer;







