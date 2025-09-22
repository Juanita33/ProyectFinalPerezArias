// src/components/CheckoutForm.jsx
import React, { useState } from "react";
import { collection, addDoc, serverTimestamp } from "firebase/firestore";
import { db } from "../firebase";
import { useCart } from "../context/CartContext";

export default function CheckoutForm() {
  const { items, totalAmount, clearCart } = useCart();
  const [buyer, setBuyer] = useState({ name: "", phone: "", email: "" });
  const [loading, setLoading] = useState(false);
  const [orderId, setOrderId] = useState(null);
  const [error, setError] = useState("");

  const disabled =
    !buyer.name.trim() || !buyer.phone.trim() || !buyer.email.trim() || !items.length;

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (disabled) return;

    try {
      setLoading(true);
      setError("");

      // Normalizamos los items para guardar en la orden
      const orderItems = items.map(({ id, title, price, qty }) => ({
        id,
        title,
        price: Number(price) || 0,
        qty: Number(qty) || 0,
      }));

      const order = {
        buyer,
        items: orderItems,
        total: Number(totalAmount) || 0,
        status: "generated",
        createdAt: serverTimestamp(),
      };

      const ref = await addDoc(collection(db, "orders"), order);
      setOrderId(ref.id);
      clearCart();
    } catch (err) {
      console.error(err);
      setError("Ocurrió un error al generar la orden. Intenta nuevamente.");
    } finally {
      setLoading(false);
    }
  };

  // Si ya no hay items y existe una orden -> pantalla de gracias
  if (!items.length && orderId) {
    return (
      <section style={{ padding: 16 }}>
        <h2>¡Gracias por tu compra! 🎉</h2>
        <p>
          Tu id de orden es: <code>{orderId}</code>
        </p>
        <p>Te enviaremos el detalle al email ingresado.</p>
      </section>
    );
  }

  // Si no hay items y no hay orden -> carrito vacío
  if (!items.length) {
    return (
      <section style={{ padding: 16 }}>
        <h2>Checkout</h2>
        <p>Tu carrito está vacío.</p>
      </section>
    );
  }

  return (
    <section style={{ padding: 16, maxWidth: 460 }}>
      <h2>Checkout</h2>
      <p>Total a pagar: <strong>${totalAmount}</strong></p>

      <form onSubmit={handleSubmit} style={{ display: "grid", gap: 12 }}>
        <input
          placeholder="Nombre"
          value={buyer.name}
          onChange={(e) => setBuyer({ ...buyer, name: e.target.value })}
        />
        <input
          placeholder="Teléfono"
          value={buyer.phone}
          onChange={(e) => setBuyer({ ...buyer, phone: e.target.value })}
        />
        <input
          type="email"
          placeholder="Email"
          value={buyer.email}
          onChange={(e) => setBuyer({ ...buyer, email: e.target.value })}
        />

        <button disabled={disabled || loading}>
          {loading ? "Generando orden..." : "Confirmar compra"}
        </button>
      </form>

      {error && <p style={{ color: "#c33", marginTop: 8 }}>{error}</p>}
    </section>
  );
}
