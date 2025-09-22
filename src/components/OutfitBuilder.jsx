import React, { useEffect, useMemo, useState } from 'react';
import { collection, getDocs, query, where } from 'firebase/firestore';
import { db } from '../firebase';
import { useCart } from '../context/CartContext';
import './OutfitBuilder.css';
import '../styles/productMedia.css';
import { imageUrl } from '../Utils/media'; // 👈 IMPORTANTE

export default function OutfitBuilder() {
  const { addItem } = useCart();

  const [camisas, setCamisas] = useState([]);
  const [pantalones, setPantalones] = useState([]);
  const [zapatos, setZapatos] = useState([]);

  const [camisaId, setCamisaId] = useState('');
  const [pantalonId, setPantalonId] = useState('');
  const [zapatoId, setZapatoId] = useState('');

  const [loading, setLoading] = useState(true);
  const [error,   setError]   = useState(null);

  // Carga por categorías desde Firestore
  useEffect(() => {
    let cancelled = false;

    (async () => {
      setLoading(true);
      setError(null);
      try {
        const ref = collection(db, 'products');

        const [snapCamisas, snapPantalones, snapZapatos] = await Promise.all([
          getDocs(query(ref, where('category', '==', 'camisas'))),
          getDocs(query(ref, where('category', '==', 'pantalones'))),
          getDocs(query(ref, where('category', '==', 'zapatos'))),
        ]);

        if (cancelled) return;

        const C = snapCamisas.docs.map(d => ({ id: d.id, ...d.data() }));
        const P = snapPantalones.docs.map(d => ({ id: d.id, ...d.data() }));
        const Z = snapZapatos.docs.map(d => ({ id: d.id, ...d.data() }));

        setCamisas(C);
        setPantalones(P);
        setZapatos(Z);

        setCamisaId(C[0]?.id || '');
        setPantalonId(P[0]?.id || '');
        setZapatoId(Z[0]?.id || '');
      } catch (e) {
        console.error(e);
        setError('No pudimos cargar las categorías. Intenta nuevamente.');
      } finally {
        if (!cancelled) setLoading(false);
      }
    })();

    return () => { cancelled = true; };
  }, []);

  const camisa   = useMemo(() => camisas.find(p => p.id === camisaId),       [camisas, camisaId]);
  const pantalon = useMemo(() => pantalones.find(p => p.id === pantalonId),  [pantalones, pantalonId]);
  const zapato   = useMemo(() => zapatos.find(p => p.id === zapatoId),       [zapatos, zapatoId]);

  const total = (Number(camisa?.price) || 0) + (Number(pantalon?.price) || 0) + (Number(zapato?.price) || 0);

  const mainImage =
    camisa?.image || camisa?.thumbnail ||
    pantalon?.image || pantalon?.thumbnail ||
    zapato?.image || zapato?.thumbnail || '';

  const stockMin = Math.max(
    0,
    Math.min(
      Number(camisa?.stock ?? Infinity),
      Number(pantalon?.stock ?? Infinity),
      Number(zapato?.stock ?? Infinity),
    )
  );

  const disabled = !camisa || !pantalon || !zapato || total <= 0 || stockMin <= 0;

  const handleAdd = () => {
    if (disabled) return;

        const payload = {
           id: `outfit-${Date.now()}`,
           title: `Outfit: ${camisa.title} + ${pantalon.title} + ${zapato.title}`,
           price: Number(total) || 0,
           qty: 1,
           stock: stockMin,
          
           // compatibilidad (por si algún render usa una sola imagen)
           image: mainImage,
           thumbnail: mainImage,
           // 👇 NUEVO: marca que es un outfit y manda TODAS las imágenes
           type: 'outfit',
           images: [
             camisa?.image || camisa?.thumbnail || '',
             pantalon?.image || pantalon?.thumbnail || '',
             zapato?.image || zapato?.thumbnail || '',
           ],
           // (opcional) detalle por prenda
           detail: {
             camisa:   { id: camisa.id,   title: camisa.title,   price: camisa.price,   image: camisa.image },
            pantalon: { id: pantalon.id, title: pantalon.title, price: pantalon.price, image: pantalon.image },
            zapato:   { id: zapato.id,   title: zapato.title,   price: zapato.price,   image: zapato.image },
           },
        };
        
        
    addItem(payload, 1);
    alert('¡Outfit agregado al carrito!');
  };

  if (loading) return <main className="builder"><p>Cargando prendas…</p></main>;
  if (error)   return <main className="builder"><p className="error">{error}</p></main>;

  return (
    <main className="builder">
      <h1>Crea tu Outfit</h1>

      <section className="builder-grid">
        {/* CAMISA */}
        <div className="builder-col">
          <label className="label">Camisa</label>
          <select className="select" value={camisaId} onChange={e => setCamisaId(e.target.value)}>
            {camisas.map(c => (
              <option key={c.id} value={c.id}>{c.title} — ${c.price}</option>
            ))}
          </select>
          <div className="thumb">
            {camisa?.image || camisa?.thumbnail
              ? <img src={imageUrl(camisa.image || camisa.thumbnail)} alt={camisa?.title} />
              : <div className="placeholder">IMG</div>}
          </div>
          <p className="mini-desc">{camisa?.description}</p>
        </div>

        {/* PANTALÓN */}
        <div className="builder-col">
          <label className="label">Pantalón</label>
          <select className="select" value={pantalonId} onChange={e => setPantalonId(e.target.value)}>
            {pantalones.map(p => (
              <option key={p.id} value={p.id}>{p.title} — ${p.price}</option>
            ))}
          </select>
          <div className="thumb thumb--pant">
            {pantalon?.image || pantalon?.thumbnail
              ? <img src={imageUrl(pantalon.image || pantalon.thumbnail)} alt={pantalon?.title} />
              : <div className="placeholder">IMG</div>}
          </div>
          <p className="mini-desc">{pantalon?.description}</p>
        </div>

        {/* ZAPATO */}
        <div className="builder-col">
          <label className="label">Zapatos</label>
          <select className="select" value={zapatoId} onChange={e => setZapatoId(e.target.value)}>
            {zapatos.map(z => (
              <option key={z.id} value={z.id}>{z.title} — ${z.price}</option>
            ))}
          </select>
          <div className="thumb thumb--shoe">
            {zapato?.image || zapato?.thumbnail
              ? <img src={imageUrl(zapato.image || zapato.thumbnail)} alt={zapato?.title} />
              : <div className="placeholder">IMG</div>}
          </div>
          <p className="mini-desc">{zapato?.description}</p>
        </div>
      </section>

      <section className="builder-summary">
        <h2>Total: ${total}</h2>
        {stockMin <= 0 && <p className="no-stock">Alguna prenda del outfit no tiene stock.</p>}
        <button className="btn" onClick={handleAdd} disabled={disabled}>
          Agregar outfit al carrito
        </button>
      </section>
    </main>
  );
}
