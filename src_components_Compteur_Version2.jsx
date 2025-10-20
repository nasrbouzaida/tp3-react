import React, { useState } from 'react';

export default function Compteur() {
  const [count, setCount] = useState(0);

  return (
    <div>
      <p>Valeur du compteur : <strong>{count}</strong></p>
      <button onClick={() => setCount(c => c - 1)}>-</button>
      <button onClick={() => setCount(c => c + 1)}>+</button>
      <button className="secondary" onClick={() => setCount(0)} style={{marginLeft:8}}>Réinitialiser</button>
    </div>
  );
}