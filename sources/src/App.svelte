<script>
  import { onMount } from 'svelte';
  import D from './data.json';
  import { T } from './textes.js';
  import { DRAPEAUX } from './drapeaux.js';

  /* ------------------------------------------------------------------
     Couleurs : quatre familles, dans la palette du Grand Continent.
     Économie en bleus d'encre, société en rouges GC, vie quotidienne
     en ocres et verts d'eau, géopolitique en gris et noir.
     ------------------------------------------------------------------ */
  const FAMILLES = [
    ['economie', 'chomage', 'finances_publiques'],
    ['immigration', 'terrorisme'],
    ['prix', 'energie', 'sante', 'environnement_climat'],
    ['situation_internationale', 'ukraine', 'moyen_orient', 'securite_defense', 'menaces_democratie']
  ];
  const COULEUR = {
    economie: '#28476a', chomage: '#6d8db0', finances_publiques: '#b3c6da',
    immigration: '#dd203c', terrorisme: '#8f0f24',
    prix: '#df9f2e', energie: '#f1d38f', sante: '#86aeab', environnement_climat: '#3c7d76',
    situation_internationale: '#8d8d93', ukraine: '#141414', moyen_orient: '#ad9473',
    securite_defense: '#4a4a4f', menaces_democratie: '#c6c6ca'
  };
  // réponses rattachées à une couleur commune
  const GROUPE = { environnement: 'environnement_climat', climat: 'environnement_climat' };
  const coul = (t) => COULEUR[GROUPE[t] || t] || '#e3e3e3';
  const cle = (t) => GROUPE[t] || t;

  /* ------------------------------------------------------------------
     Lignes : l'Union en tête, puis les pays par région.
     ------------------------------------------------------------------ */
  const REGIONS = [
    ['union', ['union']],
    ['nord', ['DK', 'SE', 'FI']],
    ['baltes', ['EE', 'LV', 'LT']],
    ['ouest', ['IE', 'NL', 'BE', 'LU', 'FR', 'DE', 'AT']],
    ['sud', ['PT', 'ES', 'IT', 'MT', 'EL', 'CY']],
    ['est', ['PL', 'CZ', 'SK', 'HU', 'SI', 'HR', 'RO', 'BG']]
  ];
  const NV = D.vagues.length;
  // première vague de chaque année (pour l'axe), et ruptures marquées
  const ANNEES = [[0, 2010], [1, 2011], [3, 2012], [5, 2013], [7, 2014], [9, 2015], [11, 2016], [13, 2017], [15, 2018], [17, 2019], [19, 2020], [20, 2021], [22, 2022], [24, 2023], [27, 2024], [29, 2025], [31, 2026]];
  const EVENEMENTS = [[19, T.evenements[0]], [23, T.evenements[1]]]; // avant l'été 2020, avant l'été 2022

  let cw = 0;
  let survol = null;   // { r, i } case survolée
  let fixe = null;     // case touchée (téléphone)
  const partage = typeof location !== 'undefined' && new URLSearchParams(location.search).has('partage');
  let themeFixe = null;   // thème isolé par un clic dans la clé
  let themeSurvol = null; // thème survolé dans la clé
  $: theme = themeSurvol || themeFixe;
  let boite;

  $: etroit = cw > 0 && cw < 600;
  $: LAB = etroit ? 100 : 150;
  $: DR = etroit ? 12 : 14;   // diamètre des drapeaux
  $: HAUT = etroit ? 60 : 46; // place pour les années et les ruptures
  $: CH = etroit ? 13 : 17;
  $: GAP = etroit ? 14 : 18; // espace entre régions (accueille le nom de région)
  $: CWD = cw > 0 ? (cw - LAB) / NV : 10;
  $: lignes = construire(CH, GAP, HAUT);
  // années : on garde 2026 et on retire les libellés trop serrés (en partant de la fin)
  $: annees = (() => {
    const ecart = etroit ? 30 : 36, garde = [];
    for (const a of ANNEES) {
      if (!garde.length || (a[0] - garde[garde.length - 1][0]) * CWD >= ecart) garde.push(a);
    }
    // 2026 est aligné à droite : son libellé commence environ 30 px avant le bord
    const fin = ANNEES[ANNEES.length - 1], debutFin = NV * CWD - 30;
    if (garde[garde.length - 1] === fin) garde.pop();
    while (garde.length && debutFin - garde[garde.length - 1][0] * CWD < ecart - 4) garde.pop();
    garde.push(fin);
    return garde;
  })();
  $: H = lignes.length ? lignes[lignes.length - 1].y + CH + 4 : 0;

  function construire(ch, gap, haut) {
    const out = [];
    let y = haut;
    REGIONS.forEach(([reg, codes], k) => {
      if (k === 1) y += 10;
      if (k > 0) y += gap;
      codes.forEach((c, j) => {
        out.push({ code: c, reg, premier: j === 0, y, cases: D.pays[c] });
        y += ch;
      });
    });
    return out;
  }

  $: actif = fixe || survol;
  $: info = actif ? { ligne: lignes[actif.r], i: actif.i, d: lignes[actif.r].cases[actif.i] } : null;

  function entrer(r, i) { if (!fixe) survol = { r, i }; }
  function sortir() { survol = null; }
  function toucher(e, r, i) {
    e.stopPropagation();
    fixe = fixe && fixe.r === r && fixe.i === i ? null : { r, i };
  }

  // position de l'infobulle, dans la boîte du graphique
  $: bulle = (() => {
    if (!info || !cw) return null;
    const x = LAB + info.i * CWD + CWD / 2, y = info.ligne.y;
    const larg = Math.min(250, cw - 8);
    let left = x + 14;
    if (left + larg > cw) left = x - 14 - larg;
    if (left < 0) left = Math.max(0, Math.min(cw - larg, x - larg / 2));
    const bas = y > H * 0.55;
    return { left, top: bas ? null : y + CH + 6, bottom: bas ? H - y + 6 : null, larg };
  })();


  onMount(() => {
    const fermer = (e) => { fixe = null; if (!e.target.closest || !e.target.closest('.graphe')) themeFixe = null; };
    document.addEventListener('click', fermer);
    return () => document.removeEventListener('click', fermer);
  });
</script>

<div class="bloc">
  <header class="tete">
    <h1>{T.titre}</h1>
    {#if !partage}<p class="chapo">{T.chapo}</p>{/if}
  </header>

  {#if !partage}
  <div class="cle" aria-label="Clé de lecture">
    {#each FAMILLES as fam, f}
      <div class="famille">
        <span class="fam-nom">{T.familles[f]}</span>
        <ul>
          {#each fam as t}
            <li>
              <button class:eteint={theme && theme !== t} class:actif={themeFixe === t} aria-pressed={themeFixe === t}
                on:mouseenter={() => (themeSurvol = t)} on:mouseleave={() => (themeSurvol = null)}
                on:click|stopPropagation={() => { themeFixe = themeFixe === t ? null : t; themeSurvol = null; }}>
                <i style="background:{COULEUR[t]}"></i>{T.themes[t]}
              </button>
            </li>
          {/each}
        </ul>
      </div>
    {/each}
  </div>

  {/if}

  <div class="graphe" bind:clientWidth={cw} bind:this={boite}>
    {#if cw > 0}
      <svg width={cw} height={H} role="img" aria-label={T.graphique}>
        <!-- ruptures -->
        {#each EVENEMENTS as [i, nom], k}
          <line class="rupture" x1={LAB + i * CWD - 0.5} x2={LAB + i * CWD - 0.5} y1={14} y2={H - 2} />
        {/each}
        {#each EVENEMENTS as [i, nom], k}
          <text class="evenement" x={LAB + i * CWD + (k === 0 || etroit ? -4 : 4)} y={etroit ? 12 + k * 15 : 12} text-anchor={k === 0 || etroit ? 'end' : 'start'}>{nom}</text>
        {/each}

        <!-- années -->
        {#each annees as [i, an]}
          <text class="annee" x={i === NV - 1 ? LAB + NV * CWD : LAB + i * CWD} y={HAUT - 8} text-anchor={i === NV - 1 ? 'end' : 'start'}>{an}</text>
          <line class="tic" x1={LAB + i * CWD} x2={LAB + i * CWD} y1={HAUT - 5} y2={HAUT - 1} />
        {/each}
        {#each lignes as l, r}
          {#if l.premier && l.reg !== 'union'}
            <text class="region" x={0} y={l.y - 5}>{T.regions[l.reg]}</text>
          {/if}
          <text class="pays" class:union={l.code === 'union'} class:fort={info && info.ligne === l}
            x={DR + 6} y={l.y + CH / 2 + 4}>{T.pays[l.code]}</text>
          <image href={DRAPEAUX[l.code]} x={0} y={l.y + (CH - 1 - DR) / 2} width={DR} height={DR} />
          <circle class="lisere" cx={DR / 2} cy={l.y + (CH - 1) / 2} r={DR / 2 - 0.25} />
          {#each l.cases as d, i}
            {#if !d}
              <rect class="vide" x={LAB + i * CWD} y={l.y} width={Math.max(1, CWD - 1)} height={CH - 1} />
            {:else}
              <g class="case">
                {#each d.t as t, j}
                  <rect class:pale={theme && cle(t) !== theme} x={LAB + i * CWD} y={l.y + (j * (CH - 1)) / d.t.length} width={Math.max(1, CWD - 1)} height={(CH - 1) / d.t.length} fill={coul(t)} />
                {/each}
              </g>
            {/if}
          {/each}
        {/each}

        <!-- case active -->
        {#if info}
          <rect class="cadre" x={LAB + info.i * CWD - 1} y={info.ligne.y - 1} width={CWD + 1} height={CH + 1} />
        {/if}

        <!-- zones de survol -->
        {#each lignes as l, r}
          {#each l.cases as d, i}
            {#if d}
              <rect class="cible" x={LAB + i * CWD} y={l.y} width={CWD} height={CH}
                on:mouseenter={() => entrer(r, i)} on:mouseleave={sortir} on:click={(e) => toucher(e, r, i)} role="presentation" />
            {/if}
          {/each}
        {/each}
      </svg>

      {#if info && bulle}
        <div class="bulle" style="left:{bulle.left}px;width:{bulle.larg}px;{bulle.top !== null ? `top:${bulle.top}px` : `bottom:${bulle.bottom}px`}">
          <p class="b-titre"><img class="b-drapeau" src={DRAPEAUX[info.ligne.code]} alt="" />{T.pays[info.ligne.code]}</p>
          <p class="b-vague">{T.vague(info.i)}</p>
          <ul>
            {#each info.d.l as [t, v], k}
              <li class:premier={info.d.t.includes(t)}>
                <span class="b-lib"><i style="background:{coul(t)}"></i>{T.themes[t] || t}</span>
                <span class="b-val">{v} %</span>
                <span class="b-barre"><b style="width:{Math.min(100, v / 0.8)}%;background:{coul(t)}"></b></span>
              </li>
            {/each}
          </ul>
          {#if info.d.t.length > 1}<p class="b-note">{T.exaequo}</p>{/if}
        </div>
      {/if}
    {/if}
  </div>

  {#if !partage}<p class="note">{T.note}</p>{/if}
  <p class="source">{T.source}</p>
</div>

<style>
  .bloc{max-width:1040px;margin:0 auto;padding:6px var(--marge) 10px;display:flex;flex-direction:column;gap:14px}
  .tete{display:flex;flex-direction:column;gap:6px}
  h1{font-family:var(--titre);font-weight:700;font-size:clamp(21px,3.3vw,28px);line-height:1.16;text-wrap:balance}
  .chapo{font-size:15px;line-height:1.4;color:var(--gris);max-width:72ch}

  .cle{display:grid;grid-template-columns:1fr;gap:10px 22px}
  @media (min-width:480px){.cle{grid-template-columns:repeat(2,minmax(0,1fr))}}
  @media (min-width:860px){.cle{grid-template-columns:repeat(4,minmax(0,1fr))}}
  .famille{display:flex;flex-direction:column;gap:3px}
  .fam-nom{font-size:11px;font-weight:600;letter-spacing:.06em;text-transform:uppercase;color:var(--gris)}
  .cle ul{list-style:none;display:flex;flex-wrap:wrap;gap:0 12px}
  .cle button{display:inline-flex;align-items:center;gap:6px;padding:2px 0;border:0;background:none;font:inherit;font-size:12.5px;line-height:1.3;
              color:#3b3b40;cursor:pointer;text-align:left;-webkit-tap-highlight-color:transparent;transition:opacity .15s}
  .cle button.eteint{opacity:.35}
  .cle button.actif{font-weight:600;color:var(--encre)}
  .cle button.actif i{box-shadow:0 0 0 1.5px #fff,0 0 0 2.5px var(--encre)}
  .cle i{flex:none;display:block;width:12px;height:12px;border-radius:2px}

  .graphe{position:relative;width:100%;line-height:0;user-select:none;-webkit-user-select:none}
  svg{display:block;overflow:visible}
  .annee{font-family:var(--texte);font-size:11.5px;fill:var(--gris);font-variant-numeric:tabular-nums lining-nums;paint-order:stroke;stroke:#fff;stroke-width:4px;stroke-linejoin:round}
  .tic{stroke:#b5b5b5;stroke-width:1}
  .rupture{stroke:var(--encre);stroke-width:1;stroke-dasharray:2 2;opacity:.55}
  .evenement{font-family:var(--texte);font-size:11px;font-weight:600;fill:var(--rouge);paint-order:stroke;stroke:#fff;stroke-width:5px;stroke-linejoin:round}
  .region{font-family:var(--texte);font-size:10px;font-weight:600;letter-spacing:.08em;text-transform:uppercase;fill:#9a9aa0}
  .pays{font-family:var(--texte);font-size:12.5px;fill:#3b3b40}
  .lisere{fill:none;stroke:#d6d6d6;stroke-width:.5}
  .b-drapeau{width:14px;height:14px;vertical-align:-2px;margin-right:6px}
  .pays.union{font-family:var(--titre);font-weight:700;font-size:13px;fill:var(--encre)}
  .pays.fort{font-weight:600;fill:var(--encre)}
  .case{transition:opacity .15s}
  .case rect{transition:opacity .15s}
  .case rect.pale{opacity:.08}
  .cadre{fill:none;stroke:var(--encre);stroke-width:1.6}
  .cible{fill:transparent;cursor:pointer}
  .vide{fill:#f1f1f1}

  .bulle{position:absolute;z-index:2;background:#fff;border:1px solid var(--filet);box-shadow:0 2px 10px rgba(0,0,0,.12);padding:9px 11px 8px;
         line-height:1.3;pointer-events:none}
  .b-titre{font-family:var(--titre);font-weight:700;font-size:15px}
  .b-vague{font-size:12px;color:var(--gris);margin-bottom:6px}
  .bulle ul{list-style:none;display:flex;flex-direction:column;gap:5px}
  .bulle li{display:grid;grid-template-columns:1fr auto;gap:2px 8px;font-size:12px;color:#3b3b40}
  .bulle li.premier{color:var(--encre);font-weight:600}
  .b-lib{display:flex;align-items:center;gap:6px}
  .b-lib i{flex:none;width:9px;height:9px;border-radius:2px}
  .b-val{font-variant-numeric:tabular-nums}
  .b-barre{grid-column:1/3;height:3px;background:#f0f0f0;border-radius:2px;overflow:hidden}
  .b-barre b{display:block;height:100%}
  .b-note{font-size:11px;color:var(--gris);margin-top:5px}

  .note{font-size:12px;line-height:1.4;color:var(--gris);margin-top:-4px}
  .source{font-size:12px;line-height:1.4;color:var(--gris);border-top:1px solid var(--filet);padding-top:7px}
  button:focus-visible{outline:2px solid #1f4aa8;outline-offset:3px}

  @media (max-width:600px){
    .pays{font-size:11px}
    .pays.union{font-size:11.5px}
    .annee{font-size:10.5px}
    .cle{grid-template-columns:1fr 1fr}
  }
</style>
