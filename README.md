```markdown
# TP React - Exercices & Todo List

Ce dépôt contient une petite application React qui couvre :
- Exercice 1 : composant fonctionnel et props (Bienvenue)
- Exercice 2 : gestion d'état avec useState (Compteur)
- Exercice 3 : gestion d'événements (Formulaire)
- Exercice 4 : liste dynamique (ListeCourses)
- Mini-App : Todo List simple (TodoApp)

Installation et exécution
1. Installer les dépendances :
   npm install
2. Lancer le serveur de développement :
   npm run dev
3. Ouvrir le navigateur à l'URL indiquée (généralement http://localhost:5173)

Structure
- src/
  - main.jsx
  - App.jsx
  - App.css
  - index.css
  - components/
    - Bienvenue.jsx
    - Compteur.jsx
    - Formulaire.jsx
    - ListeCourses.jsx
    - TodoApp.jsx

Explications rapides
- Bienvenue reçoit une prop `name` et affiche "Bienvenue, name !".
- Compteur utilise useState pour incrémenter/décrémenter et réinitialiser.
- Formulaire capture l'entrée utilisateur et affiche une alert "Bonjour, [nom] !".
- ListeCourses montre l'ajout dynamique d'articles dans un tableau.
- TodoApp permet d'ajouter, marquer comme terminé/annuler et supprimer des tâches.
```
