import React, { useMemo } from 'react';
import { useCart } from '../context/CartContext';
import './CartPage.css';
import '../styles/productMedia.css';

export default function CartPage() {
  const { items, removeItem, clear, total, lineTotal } = useCart();

  const hasItems = items.length > 0;
  const orderId = useMemo(
    () => `ORD-${String(Math.floor(Math.random() * 1e6)).padStart(6, '0')}`,
    [items.length]
  );

  const handleCheckout = () => {
    if (!hasItems) return;
    alert(`¡Gracias por tu compra!\nPedido: ${orderId}\nTotal: $${total}`);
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
            {items.map(it => {
              const subtotal = lineTotal(it);

              // Línea de prenda individual
              if (it.kind === 'product') {
                return (
                  <li key={it.id} className="cart-item">
                    <div className="cart-images">
                      <div className="thumb">
                        {it.product?.image && <img src={it.product.image} alt={it.product.title} />}
                      </div>
                    </div>
                    <div className="cart-info">
                      <p><strong>{it.product?.title}</strong></p>
                      <p>Precio: ${it.product?.price}</p>
                      <p>Cantidad: {it.qty}</p>
                      <p className="cart-total">Subtotal: ${subtotal}</p>
                    </div>
                    <button className="btn btn-danger" onClick={() => removeItem(it.id)}>Eliminar</button>
                  </li>
                );
              }

              // Línea de outfit
              if (it.kind === 'outfit') {
                const o = it.outfit;
                return (
                  <li key={it.id} className="cart-item">
                    <div className="cart-images">
                      <div className="thumb">{o.camisa?.image && <img src={o.camisa.image} alt={o.camisa.title} />}</div>
                      <div className="thumb thumb--pant">{o.pantalon?.image && <img src={o.pantalon.image} alt={o.pantalon.title} />}</div>
                      <div className="thumb thumb--shoe">{o.zapato?.image && <img src={o.zapato.image} alt={o.zapato.title} />}</div>
                    </div>
                    <div className="cart-info">
                      <p><strong>Outfit</strong></p>
                      <p>👕 {o.camisa?.title} - ${o.camisa?.price}</p>
                      <p>👖 {o.pantalon?.title} - ${o.pantalon?.price}</p>
                      <p>👟 {o.zapato?.title} - ${o.zapato?.price}</p>
                      <p className="cart-total">Subtotal: ${subtotal}</p>
                    </div>
                    <button className="btn btn-danger" onClick={() => removeItem(it.id)}>Eliminar</button>
                  </li>
                );
              }

              return null;
            })}
          </ul>

          <div className="cart-footer">
            <h2>Total a pagar: ${total}</h2>
            <button className="btn btn-outline" onClick={clear}>Vaciar carrito</button>
            <button className="btn" onClick={handleCheckout}>Finalizar compra</button>
          </div>
        </>
      )}
    </main>
  );
}
