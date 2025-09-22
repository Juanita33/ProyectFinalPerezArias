import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';

// Firestore
import { db } from '../firebase';
import { doc, getDoc } from 'firebase/firestore';

import ProductDetail from './ProductDetail';

const ItemDetailContainer = () => {
  const { itemId } = useParams();
  const [product, setProduct]   = useState(null);
  const [loading, setLoading]   = useState(true);
  const [error, setError]       = useState(null);

  useEffect(() => {
    let cancelled = false;

    (async () => {
      setLoading(true);
      setError(null);
      setProduct(null);

      try {
        const ref = doc(db, 'products', itemId);
        const snap = await getDoc(ref);

        if (cancelled) return;

        if (!snap.exists()) {
          setError('Producto no encontrado.');
          setProduct(null);
        } else {
          // id + data
          setProduct({ id: snap.id, ...snap.data() });
        }
      } catch (e) {
        console.error(e);
        if (!cancelled) setError('No pudimos cargar el producto. Intenta nuevamente.');
      } finally {
        if (!cancelled) setLoading(false);
      }
    })();

    return () => { cancelled = true; };
  }, [itemId]);

  if (loading) return <p style={{ padding: 20, color: '#FEB477' }}>Cargando…</p>;
  if (error)   return <p style={{ padding: 20, color: '#c33' }}>{error}</p>;
  if (!product) return null;

  return <ProductDetail product={product} />;
};

export default ItemDetailContainer;

