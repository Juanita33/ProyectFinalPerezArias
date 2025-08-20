import React, { useMemo, useState } from 'react';
import { PRODUCTS } from '../data/products';
import { useCart } from '../context/CartContext';
import './OutfitBuilder.css';
import '../styles/productMedia.css';

const categories = {
  camisas: PRODUCTS.filter(p => p.category === 'camisas'),
  pantalones: PRODUCTS.filter(p => p.category === 'pantalones'),
  zapatos: PRODUCTS.filter(p => p.category === 'zapatos'),
};

export default function OutfitBuilder() {
  const { addOutfit } = useCart();

  const [camisaId, setCamisaId] = useState(categories.camisas[0]?.id || '');
  const [pantalonId, setPantalonId] = useState(categories.pantalones[0]?.id || '');
  const [zapatoId, setZapatoId] = useState(categories.zapatos[0]?.id || '');

  const camisa = useMemo(() => PRODUCTS.find(p => p.id === camisaId), [camisaId]);
  const pantalon = useMemo(() => PRODUCTS.find(p => p.id === pantalonId), [pantalonId]);
  const zapato = useMemo(() => PRODUCTS.find(p => p.id === zapatoId), [zapatoId]);

  const total = (camisa?.price || 0) + (pantalon?.price || 0) + (zapato?.price || 0);

  const handleAdd = () => {
    const outfit = {
      camisa,
      pantalon,
      zapato,
      total,
      createdAt: new Date().toISOString(),
    };
    addOutfit(outfit);
    alert('¡Outfit agregado al carrito!');
  };

  return (
    <main className="builder">
      <h1> Crea tú Outfit</h1>

      <section className="builder-grid">
        {/* CAMISA */}
        <div className="builder-col">
          <label className="label">Camisa</label>
          <select className="select" value={camisaId} onChange={e => setCamisaId(e.target.value)}>
            {categories.camisas.map(c => <option key={c.id} value={c.id}>{c.title} — ${c.price}</option>)}
          </select>
          <div className="thumb">
            {camisa?.image ? <img src={camisa.image} alt={camisa.title} /> : <div className="placeholder">IMG</div>}
          </div>
          <p className="mini-desc">{camisa?.description}</p>
        </div>

        {/* PANTALÓN */}
        <div className="builder-col">
          <label className="label">Pantalón</label>
          <select className="select" value={pantalonId} onChange={e => setPantalonId(e.target.value)}>
            {categories.pantalones.map(p => <option key={p.id} value={p.id}>{p.title} — ${p.price}</option>)}
          </select>
          <div className="thumb thumb--pant">
            {pantalon?.image ? <img src={pantalon.image} alt={pantalon.title} /> : <div className="placeholder">IMG</div>}
          </div>
          <p className="mini-desc">{pantalon?.description}</p>
        </div>

        {/* ZAPATO */}
        <div className="builder-col">
          <label className="label">Zapatos</label>
          <select className="select" value={zapatoId} onChange={e => setZapatoId(e.target.value)}>
            {categories.zapatos.map(z => <option key={z.id} value={z.id}>{z.title} — ${z.price}</option>)}
          </select>
          <div className="thumb thumb--shoe">
            {zapato?.image ? <img src={zapato.image} alt={zapato.title} /> : <div className="placeholder">IMG</div>}
          </div>
          <p className="mini-desc">{zapato?.description}</p>
        </div>
      </section>

      <section className="builder-summary">
        <h2>Total: ${total}</h2>
        <button className="btn" onClick={handleAdd}>Agregar outfit al carrito</button>
      </section>
    </main>
  );
}
