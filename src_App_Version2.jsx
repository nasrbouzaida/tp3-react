import React from 'react';
import Bienvenue from './components/Bienvenue';
import Compteur from './components/Compteur';
import Formulaire from './components/Formulaire';
import ListeCourses from './components/ListeCourses';
import TodoApp from './components/TodoApp';
import './App.css';

export default function App() {
  return (
    <div className="App">
      <h1>TP React — Exercices & Mini-App</h1>

      <section className="exercise">
        <h2>Exercice 1 : Composant simple (props)</h2>
        <p>Composant Bienvenue qui reçoit une prop "name".</p>
        <Bienvenue name="Nasr" />
        <Bienvenue name="Étudiant(e)" />
      </section>

      <section className="exercise">
        <h2>Exercice 2 : useState (compteur)</h2>
        <Compteur />
      </section>

      <section className="exercise">
        <h2>Exercice 3 : Gérer les événements (formulaire)</h2>
        <Formulaire />
      </section>

      <section className="exercise">
        <h2>Exercice 4 : Liste dynamique</h2>
        <ListeCourses />
      </section>

      <section className="exercise todo-section">
        <h2>Mini-App : Todo List Simple</h2>
        <TodoApp />
      </section>
    </div>
  );
}