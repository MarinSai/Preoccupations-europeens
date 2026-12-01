# Sources de la frise

- `donnees/eurobarometre_qa5_par_pays.csv` : pourcentage de sondés citant chaque problème, par vague (`eb`) et par pays
  (`union` = moyenne de l'Union : UE27 avant la Croatie jusqu'à la vague 79, UE28 de la vague 80 à la vague 92, UE27 sans le Royaume-Uni ensuite).
  Extrait des fichiers « Volume A » de chaque vague (data.europa.eu).
- `src/data.json` : données de la frise (problème le plus cité et quatre premières réponses par pays et par vague).
  Jusqu'à la vague 92 (automne 2019), « l'environnement » et « le changement climatique » sont deux réponses séparées, représentées par la même couleur. À la vague 92, la question a été posée en deux versions à deux moitiés de l'échantillon (QA5a, réponses séparées ; QA5b, réponse unique) : la frise utilise QA5a, réponses séparées, comme le rapport de la Commission. La ligne « environnement_climat » de la vague 92 dans le CSV est le total « environnement ou climat » de QA5a, qui n'est pas comparable à la réponse unique des vagues suivantes.
  Vérification : les vagues 75 à 105 ont été recoupées cellule par cellule avec les volumes AP de la Commission (vague en cours et vague précédente) ; la vague 74 ne figure que dans le volume A.
- `src/textes.js` : textes en français, espagnol et italien.

Compilation : `npm install` puis `npm run build` (crée `dist-fr`, `dist-es`, `dist-it`).
Contrôle visuel : `node shot.mjs <chemin du html> <sortie.png> <largeur>`.
