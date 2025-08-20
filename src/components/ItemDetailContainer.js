import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { getProductById } from '../Utils/mockApi';
import ProductDetail from './ProductDetail'; // <- usa el presentacional

const ItemDetailContainer = () => {
  const { itemId } = useParams();
  const [product, setProduct] = useState(null);

  useEffect(() => {
    setProduct(null);
    getProductById(itemId).then((data) => setProduct(data));
  }, [itemId]);

  if (!product) return <p style={{ padding: 20, color: '#FEB477' }}>Cargando...</p>;

  return <ProductDetail product={product} />;
};

export default ItemDetailContainer;
