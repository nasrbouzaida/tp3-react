import React, { useState } from 'react';

export default function Formulaire() {
  const [nom, setNom] = useState('');

  const handleClick = () => {
    if (nom.trim() === '') {
      alert('Veuillez entrer un nom.');
      return;
    }
    alert(`Bonjour, ${nom} !`);
    setNom('');
  };

  return (
    <div>
      <input
        type="text"
        value={nom}
        onChange={(e) => setNom(e.target.value)}
        placeholder="Entrez votre nom"
      />
      <button onClick={handleClick}>Dire bonjour</button>
    </div>
  );
}