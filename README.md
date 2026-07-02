# FootAnalytics ⚽

Plateforme web d'**analyse de matchs de football**. Application 100 % front-end
(HTML / CSS / JavaScript vanilla), sans backend ni installation : il suffit
d'ouvrir la page dans un navigateur.

## Fonctionnalités

- **Liste des matchs** avec filtre par compétition.
- **Tableau de bord d'analyse** pour chaque match :
  - Score, compétition, date et stade.
  - Indicateurs clés (buts, tirs, xG cumulé, efficacité, cartons).
  - **Comparaison statistique** en barres (possession, tirs, passes, corners, fautes…).
  - **Radar de profil** comparant les deux équipes.
  - **Graphique de momentum** minute par minute.
  - **Chronologie des buts**.
- **Ajout de vos propres matchs** via un formulaire, avec **sauvegarde locale**
  (localStorage) : vos analyses restent disponibles après rechargement.
- Interface **responsive** et thème sombre moderne.

## Utilisation

Ouvrez simplement `index.html` dans votre navigateur.

Pour un rendu optimal des graphiques (Chart.js chargé via CDN), servez le dossier
avec un petit serveur local :

```bash
python3 -m http.server 8000
# puis ouvrez http://localhost:8000
```

## Structure du projet

```
.
├── index.html        # Page principale et modale d'ajout
├── css/
│   └── style.css     # Thème sombre, mise en page responsive
└── js/
    ├── data.js       # Données d'exemple + métadonnées des statistiques
    └── app.js        # État, rendu, graphiques et persistance locale
```

## Technologies

- HTML5 / CSS3 (grid, flexbox, variables CSS)
- JavaScript vanilla (aucune dépendance de build)
- [Chart.js](https://www.chartjs.org/) via CDN pour les graphiques radar et momentum

## Personnalisation des données

Les matchs d'exemple sont définis dans `js/data.js` (`SAMPLE_MATCHES`). Vous pouvez
y ajouter vos propres entrées, ou utiliser le bouton **« + Nouveau match »** dans
l'interface pour saisir un match et le conserver dans le navigateur.
