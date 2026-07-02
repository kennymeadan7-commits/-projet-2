/**
 * FootAnalytics — logique de la plateforme d'analyse de matchs.
 * Gestion de l'état, du stockage local, du rendu de l'analyse et des graphiques.
 */

const STORAGE_KEY = "footanalytics.matchs.v1";

const state = {
  matchs: [],
  matchActifId: null,
  filtre: "all",
  charts: {},
};

/* ------------------------------------------------------------------ */
/* Persistance                                                         */
/* ------------------------------------------------------------------ */

function chargerMatchs() {
  let personnalises = [];
  try {
    const brut = localStorage.getItem(STORAGE_KEY);
    if (brut) personnalises = JSON.parse(brut);
  } catch (e) {
    console.warn("Impossible de lire le stockage local :", e);
  }
  // Les matchs d'exemple sont toujours présents, suivis des matchs ajoutés.
  state.matchs = [...SAMPLE_MATCHES, ...personnalises];
}

function sauvegarderMatchs() {
  const personnalises = state.matchs.filter((m) => m.perso);
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(personnalises));
  } catch (e) {
    console.warn("Impossible d'écrire dans le stockage local :", e);
  }
}

/* ------------------------------------------------------------------ */
/* Helpers                                                             */
/* ------------------------------------------------------------------ */

function matchsFiltres() {
  if (state.filtre === "all") return state.matchs;
  return state.matchs.filter((m) => m.competition === state.filtre);
}

function trouverMatch(id) {
  return state.matchs.find((m) => m.id === id);
}

function formatDate(iso) {
  if (!iso) return "";
  const d = new Date(iso + "T00:00:00");
  if (isNaN(d)) return iso;
  return d.toLocaleDateString("fr-FR", { day: "2-digit", month: "long", year: "numeric" });
}

function resultatTexte(m) {
  const d = m.domicile.score;
  const e = m.exterieur.score;
  if (d > e) return `Victoire de ${m.domicile.nom}`;
  if (e > d) return `Victoire de ${m.exterieur.nom}`;
  return "Match nul";
}

/* ------------------------------------------------------------------ */
/* Rendu de la barre latérale                                          */
/* ------------------------------------------------------------------ */

function remplirFiltres() {
  const select = document.getElementById("filtre-competition");
  const comps = [...new Set(state.matchs.map((m) => m.competition))].sort();
  select.innerHTML = '<option value="all">Toutes les compétitions</option>';
  comps.forEach((c) => {
    const opt = document.createElement("option");
    opt.value = c;
    opt.textContent = c;
    select.appendChild(opt);
  });
  select.value = state.filtre;
}

function rendreListeMatchs() {
  const ul = document.getElementById("liste-matchs");
  ul.innerHTML = "";
  const liste = matchsFiltres();

  if (liste.length === 0) {
    ul.innerHTML = '<li class="mi-date">Aucun match pour ce filtre.</li>';
    return;
  }

  liste.forEach((m) => {
    const li = document.createElement("li");
    li.className = "match-item" + (m.id === state.matchActifId ? " active" : "");
    li.innerHTML = `
      <div class="mi-comp">${m.competition}</div>
      <div class="mi-teams">
        <span>${m.domicile.abrev || m.domicile.nom}</span>
        <span class="mi-score">${m.domicile.score} - ${m.exterieur.score}</span>
        <span>${m.exterieur.abrev || m.exterieur.nom}</span>
      </div>
      <div class="mi-date">${formatDate(m.date)}</div>
    `;
    li.addEventListener("click", () => selectionnerMatch(m.id));
    ul.appendChild(li);
  });
}

function selectionnerMatch(id) {
  state.matchActifId = id;
  rendreListeMatchs();
  rendreAnalyse();
}

/* ------------------------------------------------------------------ */
/* Rendu de l'analyse                                                  */
/* ------------------------------------------------------------------ */

function rendreAnalyse() {
  const cont = document.getElementById("contenu-analyse");
  detruireCharts();

  const m = trouverMatch(state.matchActifId);
  if (!m) {
    cont.innerHTML = `
      <div class="empty">
        <div class="big">⚽</div>
        <h2>Sélectionnez un match</h2>
        <p>Choisissez un match dans la liste ou ajoutez votre propre analyse.</p>
      </div>`;
    return;
  }

  cont.innerHTML = `
    ${scoreboardHTML(m)}
    ${kpisHTML(m)}
    <div class="panel">
      <h3>📊 Comparaison des statistiques</h3>
      <div class="legend">
        <span><span class="dot" style="background:${m.domicile.couleur}"></span>${m.domicile.nom}</span>
        <span><span class="dot" style="background:${m.exterieur.couleur}"></span>${m.exterieur.nom}</span>
      </div>
      <div id="stat-bars"></div>
    </div>
    <div class="charts-grid">
      <div class="panel">
        <h3>🎯 Profil comparé (radar)</h3>
        <div class="chart-box"><canvas id="chart-radar"></canvas></div>
      </div>
      <div class="panel">
        <h3>📈 Momentum du match</h3>
        <div class="chart-box"><canvas id="chart-momentum"></canvas></div>
      </div>
    </div>
    <div class="panel">
      <h3>⚽ Chronologie des buts</h3>
      <div id="timeline" class="timeline"></div>
    </div>
  `;

  rendreBarresStats(m);
  rendreTimeline(m);
  rendreRadar(m);
  rendreMomentum(m);
}

function scoreboardHTML(m) {
  const d = m.domicile, e = m.exterieur;
  return `
    <div class="scoreboard">
      <div class="sb-meta">
        <span>🏆 ${m.competition}</span>
        <span>📅 ${formatDate(m.date)}</span>
        ${m.stade ? `<span>🏟️ ${m.stade}</span>` : ""}
        ${m.perso ? '<span>📝 Analyse personnelle</span>' : ""}
      </div>
      <div class="sb-main">
        <div class="sb-team">
          <div class="sb-badge" style="background:${d.couleur}">${d.abrev || d.nom.slice(0, 3).toUpperCase()}</div>
          <div class="sb-team-name">${d.nom}</div>
          <div class="sb-score">${d.score}</div>
        </div>
        <div class="sb-sep">—</div>
        <div class="sb-team away">
          <div class="sb-badge" style="background:${e.couleur}">${e.abrev || e.nom.slice(0, 3).toUpperCase()}</div>
          <div class="sb-team-name">${e.nom}</div>
          <div class="sb-score">${e.score}</div>
        </div>
      </div>
      <div class="sb-result">${resultatTexte(m)}</div>
    </div>`;
}

function kpisHTML(m) {
  const d = m.domicile, e = m.exterieur;
  const totalTirs = d.tirs + e.tirs;
  const efficaciteD = d.tirs ? Math.round((d.score / d.tirs) * 100) : 0;
  const efficaciteE = e.tirs ? Math.round((e.score / e.tirs) * 100) : 0;
  return `
    <div class="cards-grid">
      <div class="kpi">
        <div class="k-label">Buts totaux</div>
        <div class="k-value">${d.score + e.score}</div>
        <div class="k-sub">${d.score} dom. / ${e.score} ext.</div>
      </div>
      <div class="kpi">
        <div class="k-label">Total des tirs</div>
        <div class="k-value">${totalTirs}</div>
        <div class="k-sub">${d.tirsCadres + e.tirsCadres} cadrés</div>
      </div>
      <div class="kpi">
        <div class="k-label">xG cumulé</div>
        <div class="k-value">${(d.xg + e.xg).toFixed(1)}</div>
        <div class="k-sub">${d.xg} vs ${e.xg}</div>
      </div>
      <div class="kpi">
        <div class="k-label">Efficacité tirs</div>
        <div class="k-value">${Math.max(efficaciteD, efficaciteE)}%</div>
        <div class="k-sub">meilleure des 2 équipes</div>
      </div>
      <div class="kpi">
        <div class="k-label">Cartons</div>
        <div class="k-value">${d.cartonsJaunes + e.cartonsJaunes + d.cartonsRouges + e.cartonsRouges}</div>
        <div class="k-sub">🟥 ${d.cartonsRouges + e.cartonsRouges} · 🟨 ${d.cartonsJaunes + e.cartonsJaunes}</div>
      </div>
    </div>`;
}

function rendreBarresStats(m) {
  const cont = document.getElementById("stat-bars");
  const d = m.domicile, e = m.exterieur;
  cont.innerHTML = STAT_META.map((s) => {
    const vd = d[s.cle] ?? 0;
    const ve = e[s.cle] ?? 0;
    const total = vd + ve || 1;
    const pctD = (vd / total) * 100;
    const pctE = (ve / total) * 100;
    return `
      <div class="stat-row" style="--home-color:${d.couleur}; --away-color:${e.couleur}">
        <div class="stat-top">
          <span>${vd}${s.suffixe}</span>
          <span class="s-label">${s.label}</span>
          <span>${ve}${s.suffixe}</span>
        </div>
        <div class="stat-bar">
          <div class="bar-home" style="width:${pctD}%"></div>
          <div class="bar-away" style="width:${pctE}%"></div>
        </div>
      </div>`;
  }).join("");
}

function rendreTimeline(m) {
  const cont = document.getElementById("timeline");
  if (!m.buts || m.buts.length === 0) {
    cont.innerHTML = '<p class="mi-date">Aucun but enregistré pour ce match.</p>';
    return;
  }
  const buts = [...m.buts].sort((a, b) => a.minute - b.minute);
  cont.innerHTML = buts.map((b) => {
    const equipe = b.equipe === "domicile" ? m.domicile : m.exterieur;
    return `
      <div class="goal-event ${b.equipe === "exterieur" ? "away" : ""}">
        <span class="goal-min">${b.minute}'</span>
        <span class="goal-dot">⚽</span>
        <span><strong>${b.joueur || "But"}</strong> — ${equipe.nom}</span>
      </div>`;
  }).join("");
}

/* ------------------------------------------------------------------ */
/* Graphiques Chart.js                                                 */
/* ------------------------------------------------------------------ */

function detruireCharts() {
  Object.values(state.charts).forEach((c) => c && c.destroy());
  state.charts = {};
}

function rendreRadar(m) {
  if (typeof Chart === "undefined") return;
  const ctx = document.getElementById("chart-radar");
  if (!ctx) return;
  const d = m.domicile, e = m.exterieur;
  const valeurs = (t) => RADAR_AXES.map((a) => Math.round(((t[a.cle] ?? 0) / a.max) * 100));

  state.charts.radar = new Chart(ctx, {
    type: "radar",
    data: {
      labels: RADAR_AXES.map((a) => a.label),
      datasets: [
        dataset(d.nom, valeurs(d), d.couleur),
        dataset(e.nom, valeurs(e), e.couleur),
      ],
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      scales: {
        r: {
          suggestedMin: 0, suggestedMax: 100,
          angleLines: { color: "rgba(255,255,255,0.08)" },
          grid: { color: "rgba(255,255,255,0.08)" },
          pointLabels: { color: "#93a1c0", font: { size: 11 } },
          ticks: { display: false },
        },
      },
      plugins: { legend: { labels: { color: "#e7ecf6" } } },
    },
  });

  function dataset(label, data, color) {
    return {
      label, data,
      borderColor: color,
      backgroundColor: hexAlpha(color, 0.2),
      pointBackgroundColor: color,
      borderWidth: 2,
    };
  }
}

function rendreMomentum(m) {
  if (typeof Chart === "undefined") return;
  const ctx = document.getElementById("chart-momentum");
  if (!ctx || !m.momentum) return;
  const labels = m.momentum.map((_, i) => `${(i + 1) * 5}'`);
  const data = m.momentum;

  state.charts.momentum = new Chart(ctx, {
    type: "bar",
    data: {
      labels,
      datasets: [{
        label: `Pression (${m.domicile.abrev} ↑ / ${m.exterieur.abrev} ↓)`,
        data,
        backgroundColor: data.map((v) =>
          v >= 0 ? hexAlpha(m.domicile.couleur, 0.85) : hexAlpha(m.exterieur.couleur, 0.85)
        ),
        borderRadius: 4,
      }],
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      scales: {
        x: { grid: { display: false }, ticks: { color: "#93a1c0", maxRotation: 0, autoSkip: true } },
        y: { grid: { color: "rgba(255,255,255,0.06)" }, ticks: { color: "#93a1c0" } },
      },
      plugins: { legend: { labels: { color: "#e7ecf6" } } },
    },
  });
}

function hexAlpha(hex, alpha) {
  const h = hex.replace("#", "");
  const full = h.length === 3 ? h.split("").map((c) => c + c).join("") : h;
  const r = parseInt(full.slice(0, 2), 16);
  const g = parseInt(full.slice(2, 4), 16);
  const b = parseInt(full.slice(4, 6), 16);
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}

/* ------------------------------------------------------------------ */
/* Ajout d'un match via la modale                                      */
/* ------------------------------------------------------------------ */

function ouvrirModale() {
  document.getElementById("modale").classList.remove("hidden");
}
function fermerModale() {
  document.getElementById("modale").classList.add("hidden");
  document.getElementById("form-match").reset();
}

function couleurAleatoire() {
  const palette = ["#22c55e", "#38bdf8", "#f59e0b", "#ef4444", "#a855f7", "#ec4899", "#14b8a6", "#f97316"];
  return palette[Math.floor(Math.random() * palette.length)];
}

function equipeDepuisForm(fd, prefixe) {
  const num = (cle) => Number(fd.get(`${prefixe}_${cle}`)) || 0;
  const nom = (fd.get(`${prefixe}_nom`) || "").trim();
  return {
    nom,
    abrev: nom.slice(0, 3).toUpperCase(),
    couleur: couleurAleatoire(),
    score: num("score"),
    possession: num("possession"),
    tirs: num("tirs"),
    tirsCadres: num("tirsCadres"),
    xg: Number(fd.get(`${prefixe}_xg`)) || 0,
    passes: num("passes"),
    precisionPasses: num("precisionPasses"),
    corners: num("corners"),
    fautes: num("fautes"),
    cartonsJaunes: num("cartonsJaunes"),
    cartonsRouges: num("cartonsRouges"),
    horsJeu: num("horsJeu"),
  };
}

function soumettreMatch(ev) {
  ev.preventDefault();
  const fd = new FormData(ev.target);
  const domicile = equipeDepuisForm(fd, "dom");
  const exterieur = equipeDepuisForm(fd, "ext");

  // Momentum simulé à partir de la différence de possession et d'xG.
  const biais = (domicile.possession - exterieur.possession) / 3 + (domicile.xg - exterieur.xg) * 5;
  const momentum = Array.from({ length: 18 }, () =>
    Math.round(biais + (Math.random() - 0.5) * 60)
  );

  const nouveau = {
    id: "u" + Date.now(),
    perso: true,
    competition: (fd.get("competition") || "Personnel").trim(),
    date: fd.get("date") || new Date().toISOString().slice(0, 10),
    stade: (fd.get("stade") || "").trim(),
    domicile,
    exterieur,
    buts: [],
    momentum,
  };

  state.matchs.push(nouveau);
  sauvegarderMatchs();
  fermerModale();
  remplirFiltres();
  selectionnerMatch(nouveau.id);
}

/* ------------------------------------------------------------------ */
/* Initialisation                                                      */
/* ------------------------------------------------------------------ */

function init() {
  chargerMatchs();
  remplirFiltres();
  rendreListeMatchs();
  if (state.matchs.length) selectionnerMatch(state.matchs[0].id);
  else rendreAnalyse();

  document.getElementById("btn-nouveau").addEventListener("click", ouvrirModale);
  document.getElementById("fermer-modale").addEventListener("click", fermerModale);
  document.getElementById("annuler-modale").addEventListener("click", fermerModale);
  document.getElementById("form-match").addEventListener("submit", soumettreMatch);
  document.getElementById("filtre-competition").addEventListener("change", (e) => {
    state.filtre = e.target.value;
    rendreListeMatchs();
  });
  document.getElementById("modale").addEventListener("click", (e) => {
    if (e.target.id === "modale") fermerModale();
  });
}

document.addEventListener("DOMContentLoaded", init);
