# Sources de la frise

- `donnees/eurobarometre_qa5_par_pays.csv` : pourcentage de sondés citant chaque problème, par vague (`eb`) et par pays
  (`union` = moyenne de l'Union : UE27 avant la Croatie jusqu'à la vague 79, UE28 de la vague 80 à la vague 92, UE27 sans le Royaume-Uni ensuite).
  Extrait des fichiers « Volume A » de chaque vague (data.europa.eu).
- `src/data.json` : données de la frise (problème le plus cité et quatre premières réponses par pays et par vague).
  Jusqu'à la vague 91, « l'environnement » et « le changement climatique » sont deux réponses séparées ; à la vague 92, on utilise la réponse agrégée publiée.
- `src/textes.js` : textes en français, espagnol et italien.

Compilation : `npm install` puis `npm run build` (crée `dist-fr`, `dist-es`, `dist-it`).
Contrôle visuel : `node shot.mjs <chemin du html> <sortie.png> <largeur>`.
