# Foot Insight - Plateforme d'analyse de matchs de football

Application web légère (HTML/CSS/JS) pour analyser des matchs de football avec des indicateurs clés, comparaisons d'équipes et timeline d'événements.

## Fonctionnalités

- Sélection d'un match dans une liste.
- Affichage du score, xG, compétition, date et stade.
- Calcul automatique des KPI:
  - Précision des tirs
  - Précision des passes
  - Indice de pressing (récupérations ajustées au temps sans ballon)
- Comparaison visuelle des équipes (possession, tirs, duels, récupérations).
- Classement des meilleurs joueurs par note.
- Chronologie des événements du match.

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
- `players` (nom, rôle, note, xG chain)
- `events` (minute, type, détail)

Le dashboard se mettra à jour automatiquement.
