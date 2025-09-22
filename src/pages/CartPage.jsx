import React, { useMemo } from 'react';
import { useCart } from '../context/CartContext';
import './CartPage.css';
import '../styles/productMedia.css';
import { imageUrl } from '../Utils/media';

export default function CartPage() {
  const { items, removeItem, clear, total: ctxTotal } = useCart();

  const hasItems = items.length > 0;

  // Calcula total aunque vengan ítems en formato viejo o nuevo
  const total = useMemo(() => {
    return items.reduce((acc, it) => {
      const data = it.product ? it.product : it;     // plano vs anidado
      const price = Number(data?.price) || 0;
      const qty   = Number(it?.qty) || 0;
      return acc + price * qty;
    }, 0);
  }, [items]);

  const handleCheckout = () => {
    if (!hasItems) return;
    alert(`¡Gracias por tu compra!\nTotal: $${total}`);
    clear();
  };

  return (
    <main className="cart">
      <h1>Carrito</h1>

      {!hasItems ? (
        <p>No hay productos u outfits en el carrito.</p>
      ) : (
        <>
          <ul className="cart-list">
            {items.map((it) => {
              // Soporta ambas estructuras:
              const data = it.product ? it.product : it; // si viene anidado usa product; si no, el plano
              const title = data?.title || 'Producto';
              const price = Number(data?.price) || 0;
              const qty   = Number(it?.qty) || 0;
              const subtotal = price * qty;

              return (
                <li key={it.id} className="cart-item">
<div className="cart-images">
  {Array.isArray(data?.images) && data.images.length > 0 ? (
    data.images.slice(0, 3).map((img, idx) => (
      <div className="thumb" key={idx}>
        {img ? (
          <img src={imageUrl(img)} alt={`${title} ${idx + 1}`} />
        ) : (
          <div className="placeholder">IMG</div>
        )}
      </div>
    ))
  ) : (
    <div className="thumb">
      {data?.image || data?.thumbnail ? (
        <img src={imageUrl(data.image || data.thumbnail)} alt={title} />
      ) : (
        <div className="placeholder">IMG</div>
      )}
    </div>
  )}
</div>

                    

                  <div className="cart-info">
                    <p><strong>{title}</strong></p>
                    <p>Precio: ${price}</p>
                    <p>Cantidad: {qty}</p>
                    <p className="cart-total">Subtotal: ${subtotal}</p>
                  </div>

                  <button className="btn btn-danger" onClick={() => removeItem(it.id)}>
                    Eliminar
                  </button>
                </li>
              );
            })}
          </ul>

          <div className="cart-footer">
            <h2>Total a pagar: ${total ?? ctxTotal}</h2>
            <button className="btn btn-outline" onClick={clear}>Vaciar carrito</button>
            <button className="btn" onClick={handleCheckout}>Finalizar compra</button>
          </div>
        </>
      )}
    </main>
  );
}
