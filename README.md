# Sketch of War

![Présentation de Sketch of War](public/assets/ui/key-art-sketch-of-war.png)

Prototype jouable d'une aventure web 2D vue du dessus, inspirée d'une histoire et d'un personnage imaginés par un enfant. Milo explore une arène de tranchées fictive, stylisée, lisible et sans violence graphique.

## État

**Phases 0 et 1 terminées :** fondation technique, menu, arène procédurale, Milo, déplacement, collisions, caméra, pause et résultats provisoires. Aucun tir, ennemi, dégât ou système de progression n'est inclus.

## Stack

Phaser 3, TypeScript strict, Vite, Vitest, ESLint, Prettier et npm. Aucun framework UI, backend ni service externe.

## Installation et commandes

Prérequis : Node.js 20.19+ ou 22.12+ et npm.

```bash
npm install
npm run dev       # serveur de développement
npm run build     # production dans dist/
npm run preview   # prévisualisation du build
npm run typecheck
npm run lint
npm run format
npm run test
npm run validate  # typecheck + lint + tests + build
```

## Contrôles

- **Déplacement :** ZQSD, WASD ou flèches (huit directions, diagonale normalisée).
- **Entrée :** lancer depuis le menu.
- **Flèches :** choisir un bouton du menu ; le contour clair indique le focus.
- **Échap :** fermer une fenêtre du menu ou ouvrir/fermer la pause.
- **Souris :** tous les boutons sont cliquables.

Le bouton discret **Fin (dev)** ouvre l'écran de résultats provisoire.

## Architecture

```text
src/game/constants   réglages et palette
src/game/entities    Milo et futures entités
src/game/scenes      Boot, Menu, Game et Results
src/game/systems     adaptation Phaser du déplacement
src/game/ui          composants d'interface
src/game/utils       logique pure testable
src/styles           enveloppe responsive
tests                tests unitaires
docs                 conception, art, assets et roadmap
public/assets         ressources validées
```

## Documentation

- [Game design](docs/GAME_DESIGN.md)
- [Direction artistique](docs/ART_DIRECTION.md)
- [Registre des assets](docs/ASSET_REGISTER.md)
- [Roadmap](docs/ROADMAP.md)

## Limites et prochaines phases

Les formes, collisions et trois points de vie sont provisoires. Il n'existe ni combat, ni bots, ni audio, ni score, ni sauvegarde. La Phase 2 étudiera la visée, le tir et un premier automate uniquement après validation séparée ; les phases suivantes sont détaillées dans la roadmap.
