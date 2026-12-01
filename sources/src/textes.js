// Textes de la frise en trois langues. La langue est choisie à la compilation (VITE_LANGUE = fr, es ou it).

// Saisons de terrain des vagues 74 à 105 de l'Eurobaromètre standard (dans l'ordre des données).
const SAISONS = [
  ['a', 2010], ['p', 2011], ['a', 2011], ['p', 2012], ['a', 2012], ['p', 2013], ['a', 2013], ['p', 2014],
  ['a', 2014], ['p', 2015], ['a', 2015], ['p', 2016], ['a', 2016], ['p', 2017], ['a', 2017], ['p', 2018],
  ['a', 2018], ['p', 2019], ['a', 2019], ['e', 2020], ['h', 2021], ['p', 2021], ['h', 2022], ['e', 2022],
  ['h', 2023], ['p', 2023], ['a', 2023], ['p', 2024], ['a', 2024], ['p', 2025], ['a', 2025], ['p', 2026]
];

const NOMS = {
  fr: { p: 'printemps', a: 'automne', e: 'été', h: 'hiver' },
  es: { p: 'primavera', a: 'otoño', e: 'verano', h: 'invierno' },
  it: { p: 'primavera', a: 'autunno', e: 'estate', h: 'inverno' }
};

function vague(langue, i) {
  const [s, an] = SAISONS[i];
  const n = NOMS[langue][s];
  if (s === 'h') return `${n} ${an - 1}-${an}`;
  if (langue === 'fr') return `${n} ${an}`;
  if (langue === 'es') return `${n} de ${an}`;
  return `${n} ${an}`;
}

export const LANGUES = {
  fr: {
    titre: 'Les questions géopolitiques sont devenues la première préoccupation dans presque tous les États membres',
    chapo: 'Problème le plus cité dans chaque État membre à la question «Quels sont, selon vous, les deux problèmes les plus importants auxquels l’Union est actuellement confrontée ?», de l’automne 2010 au printemps 2026',
    source: 'Source : Eurobaromètre standard, Commission européenne, vagues 74 à 105 · Graphique : Le Grand Continent',
    note: 'Jusqu’en 2019, «l’environnement» et «le changement climatique» sont deux réponses distinctes, représentées ici par la même couleur. Case partagée : ex aequo. Case grise : pays non interrogé.',
    vague: (i) => vague('fr', i),
    union: 'Union',
    regions: { union: '', nord: 'Nord', baltes: 'Baltes', ouest: 'Ouest', sud: 'Sud', est: 'Centre et Est' },
    evenements: ['Covid-19', 'Invasion de l’Ukraine'],
    familles: ['Économie', 'Société', 'Vie quotidienne', 'Géopolitique'],
    survol: 'Survolez ou touchez une case pour voir les réponses',
    exaequo: 'ex aequo',
    graphique: 'Frise montrant, pour chaque État membre de l’Union et pour chaque vague de l’Eurobaromètre de l’automne 2010 au printemps 2026, le problème le plus cité parmi les deux plus importants auxquels l’Union est confrontée : la situation économique jusqu’en 2014, l’immigration à partir de 2015, puis la santé, les prix, la guerre en Ukraine et, au printemps 2026, le conflit au Moyen-Orient.',
    themes: {
      economie: 'Situation économique', chomage: 'Chômage', finances_publiques: 'Finances publiques des États membres',
      impots: 'Impôts', retraites: 'Retraites', education: 'Éducation',
      immigration: 'Immigration', terrorisme: 'Terrorisme', crime: 'Insécurité',
      prix: 'Prix, inflation, coût de la vie', energie: 'Approvisionnement énergétique', sante: 'Santé',
      environnement_climat: 'Environnement et climat', environnement: 'Environnement', climat: 'Changement climatique',
      situation_internationale: 'Situation internationale', ukraine: 'Guerre en Ukraine', moyen_orient: 'Conflit au Moyen-Orient',
      securite_defense: 'Sécurité et défense', menaces_democratie: 'Menaces pour la démocratie',
      influence_ue: 'Influence de l’Union dans le monde', budget_ue: 'Budget de l’Union'
    },
    pays: {
      union: 'Union', DK: 'Danemark', SE: 'Suède', FI: 'Finlande', EE: 'Estonie', LV: 'Lettonie', LT: 'Lituanie',
      IE: 'Irlande', NL: 'Pays-Bas', BE: 'Belgique', LU: 'Luxembourg', FR: 'France', DE: 'Allemagne', AT: 'Autriche',
      PT: 'Portugal', ES: 'Espagne', IT: 'Italie', MT: 'Malte', EL: 'Grèce', CY: 'Chypre',
      PL: 'Pologne', CZ: 'Tchéquie', SK: 'Slovaquie', HU: 'Hongrie', SI: 'Slovénie', HR: 'Croatie', RO: 'Roumanie', BG: 'Bulgarie'
    }
  },
  es: {
    titre: 'Las cuestiones geopolíticas se han convertido en la principal preocupación en casi todos los Estados miembros',
    chapo: 'Problema más citado en cada Estado miembro a la pregunta «¿Cuáles cree que son los dos problemas más importantes a los que se enfrenta actualmente la UE?», del otoño de 2010 a la primavera de 2026',
    source: 'Fuente: Eurobarómetro estándar, Comisión Europea, oleadas 74 a 105 · Gráfico: El Grand Continent',
    note: 'Hasta 2019, «el medio ambiente» y «el cambio climático» son dos respuestas distintas, representadas aquí con el mismo color. Casilla compartida: empate. Casilla gris: país no encuestado.',
    vague: (i) => vague('es', i),
    union: 'Unión',
    regions: { union: '', nord: 'Norte', baltes: 'Bálticos', ouest: 'Oeste', sud: 'Sur', est: 'Centro y Este' },
    evenements: ['Covid-19', 'Invasión de Ucrania'],
    familles: ['Economía', 'Sociedad', 'Vida cotidiana', 'Geopolítica'],
    survol: 'Pase el cursor o toque una casilla para ver las respuestas',
    exaequo: 'empate',
    graphique: 'Gráfico que muestra, para cada Estado miembro de la Unión y cada oleada del Eurobarómetro del otoño de 2010 a la primavera de 2026, el problema más citado entre los dos más importantes a los que se enfrenta la Unión: la situación económica hasta 2014, la inmigración a partir de 2015, luego la salud, los precios, la guerra en Ucrania y, en la primavera de 2026, el conflicto en Oriente Próximo.',
    themes: {
      economie: 'Situación económica', chomage: 'Desempleo', finances_publiques: 'Finanzas públicas de los Estados miembros',
      impots: 'Impuestos', retraites: 'Pensiones', education: 'Educación',
      immigration: 'Inmigración', terrorisme: 'Terrorismo', crime: 'Delincuencia',
      prix: 'Precios, inflación, coste de la vida', energie: 'Suministro energético', sante: 'Salud',
      environnement_climat: 'Medio ambiente y clima', environnement: 'Medio ambiente', climat: 'Cambio climático',
      situation_internationale: 'Situación internacional', ukraine: 'Guerra en Ucrania', moyen_orient: 'Conflicto en Oriente Próximo',
      securite_defense: 'Seguridad y defensa', menaces_democratie: 'Amenazas a la democracia',
      influence_ue: 'Influencia de la Unión en el mundo', budget_ue: 'Presupuesto de la Unión'
    },
    pays: {
      union: 'Unión', DK: 'Dinamarca', SE: 'Suecia', FI: 'Finlandia', EE: 'Estonia', LV: 'Letonia', LT: 'Lituania',
      IE: 'Irlanda', NL: 'Países Bajos', BE: 'Bélgica', LU: 'Luxemburgo', FR: 'Francia', DE: 'Alemania', AT: 'Austria',
      PT: 'Portugal', ES: 'España', IT: 'Italia', MT: 'Malta', EL: 'Grecia', CY: 'Chipre',
      PL: 'Polonia', CZ: 'Chequia', SK: 'Eslovaquia', HU: 'Hungría', SI: 'Eslovenia', HR: 'Croacia', RO: 'Rumanía', BG: 'Bulgaria'
    }
  },
  it: {
    titre: 'Le questioni geopolitiche sono diventate la prima preoccupazione in quasi tutti gli Stati membri',
    chapo: 'Problema più citato in ogni Stato membro alla domanda «Quali sono, secondo lei, i due problemi più importanti che l’UE deve affrontare attualmente?», dall’autunno 2010 alla primavera 2026',
    source: 'Fonte: Eurobarometro standard, Commissione europea, ondate da 74 a 105 · Grafico: Il Grand Continent',
    note: 'Fino al 2019, «l’ambiente» e «il cambiamento climatico» sono due risposte distinte, qui rappresentate con lo stesso colore. Casella divisa: parità. Casella grigia: paese non intervistato.',
    vague: (i) => vague('it', i),
    union: 'Unione',
    regions: { union: '', nord: 'Nord', baltes: 'Baltici', ouest: 'Ovest', sud: 'Sud', est: 'Centro ed Est' },
    evenements: ['Covid-19', 'Invasione dell’Ucraina'],
    familles: ['Economia', 'Società', 'Vita quotidiana', 'Geopolitica'],
    survol: 'Passa il cursore o tocca una casella per vedere le risposte',
    exaequo: 'parità',
    graphique: 'Grafico che mostra, per ogni Stato membro dell’Unione e per ogni ondata dell’Eurobarometro dall’autunno 2010 alla primavera 2026, il problema più citato tra i due più importanti che l’Unione deve affrontare: la situazione economica fino al 2014, l’immigrazione dal 2015, poi la salute, i prezzi, la guerra in Ucraina e, nella primavera 2026, il conflitto in Medio Oriente.',
    themes: {
      economie: 'Situazione economica', chomage: 'Disoccupazione', finances_publiques: 'Finanze pubbliche degli Stati membri',
      impots: 'Tasse', retraites: 'Pensioni', education: 'Istruzione',
      immigration: 'Immigrazione', terrorisme: 'Terrorismo', crime: 'Criminalità',
      prix: 'Prezzi, inflazione, costo della vita', energie: 'Approvvigionamento energetico', sante: 'Salute',
      environnement_climat: 'Ambiente e clima', environnement: 'Ambiente', climat: 'Cambiamento climatico',
      situation_internationale: 'Situazione internazionale', ukraine: 'Guerra in Ucraina', moyen_orient: 'Conflitto in Medio Oriente',
      securite_defense: 'Sicurezza e difesa', menaces_democratie: 'Minacce alla democrazia',
      influence_ue: 'Influenza dell’Unione nel mondo', budget_ue: 'Bilancio dell’Unione'
    },
    pays: {
      union: 'Unione', DK: 'Danimarca', SE: 'Svezia', FI: 'Finlandia', EE: 'Estonia', LV: 'Lettonia', LT: 'Lituania',
      IE: 'Irlanda', NL: 'Paesi Bassi', BE: 'Belgio', LU: 'Lussemburgo', FR: 'Francia', DE: 'Germania', AT: 'Austria',
      PT: 'Portogallo', ES: 'Spagna', IT: 'Italia', MT: 'Malta', EL: 'Grecia', CY: 'Cipro',
      PL: 'Polonia', CZ: 'Cechia', SK: 'Slovacchia', HU: 'Ungheria', SI: 'Slovenia', HR: 'Croazia', RO: 'Romania', BG: 'Bulgaria'
    }
  }
};

export const LANGUE = (import.meta.env && import.meta.env.VITE_LANGUE) || 'fr';
export const T = LANGUES[LANGUE];
