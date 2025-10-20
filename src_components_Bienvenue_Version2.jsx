import React from 'react';

export default function Bienvenue({ name = 'Visiteur' }) {
  return (
    <div>
      <p>Bienvenue, {name} !</p>
    </div>
  );
}