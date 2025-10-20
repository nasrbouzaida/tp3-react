import React, { useState } from 'react';

export default function ListeCourses() {
  const [items, setItems] = useState([]);
  const [text, setText] = useState('');

  const addItem = () => {
    const val = text.trim();
    if (val === '') return;
    setItems(prev => [...prev, val]);
    setText('');
  };

  return (
    <div className="list">
      <div>
        <input
          type="text"
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Ajouter un article"
        />
        <button onClick={addItem}>Ajouter</button>
      </div>

      <ul>
        {items.map((it, idx) => (
          <li key={idx}>
            <span className="text">{it}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}