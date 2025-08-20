import React, { useState } from 'react';

const ItemCount = ({ initial = 1, min = 1, max = 10, onChange }) => {
  const [count, setCount] = useState(initial);

  const increase = () => {
    if (count < max) {
      const newCount = count + 1;
      setCount(newCount);
      onChange && onChange(newCount);
    }
  };

  const decrease = () => {
    if (count > min) {
      const newCount = count - 1;
      setCount(newCount);
      onChange && onChange(newCount);
    }
  };

  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
      <button className="btn btn-outline" onClick={decrease}>-</button>
      <span style={{ color: '#FEB477', fontSize: '1.2rem' }}>{count}</span>
      <button className="btn btn-outline" onClick={increase}>+</button>
    </div>
  );
};

export default ItemCount;
