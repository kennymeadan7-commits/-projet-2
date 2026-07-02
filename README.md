# Foot Insight - Plateforme d'analyse de matchs de football

Application web légère (HTML/CSS/JS) pour analyser des matchs de football avec visualisations avancées, filtres multi-critères et analyse joueurs.

## Fonctionnalités

### Visualisations avancées

- Courbe **xG par minute** (xG cumulé) pour le match principal.
- Comparaison **par mi-temps** (buts, tirs, xG).
- **Radar équipe** (passes, tirs, duels, pressing, tirs cadrés).

### Filtres et comparaison de matchs

- Filtres par **équipe**, **compétition**, **date min** et **date max**.
- Sélection de **2 matchs côte à côte** (match A / match B).
- Tableau comparatif des indicateurs globaux des deux matchs.

### Joueurs de tableau

- Classement multi-critères avec pondérations ajustables:
  - note moyenne
  - chaîne xG
  - passes clés
- **Fiche joueur** avec historique sur plusieurs matchs.
- Sélection d'un joueur par clic dans le tableau.

## Démarrage local

Depuis la racine du projet:

```bash
python -m http.server 8000
```

Puis ouvre:

`http://localhost:8000`

## Personnaliser les données

Le dataset se trouve dans `app.js` (tableau `matches`).

Pour ajouter un match, insère un nouvel objet avec:

- `home` / `away` (statistiques d'équipe)
- `shots` (minute, équipe, xG)
- `players` (nom, rôle, note, chaîne xG, passes clés)
- `events` (minute, type, détail)

Le dashboard se mettra à jour automatiquement (filtres, classements et visualisations).
