const matches = [
  {
    id: "ucl-psg-arsenal",
    competition: "UEFA Champions League",
    date: "2026-04-16",
    venue: "Parc des Princes",
    home: {
      name: "PSG",
      goals: 2,
      shots: 16,
      shotsOnTarget: 8,
      xg: 2.15,
      possession: 57,
      passesCompleted: 524,
      passesAttempted: 602,
      duelsWon: 55,
      duelsTotal: 97,
      recoveries: 44
    },
    away: {
      name: "Arsenal",
      goals: 1,
      shots: 11,
      shotsOnTarget: 4,
      xg: 1.24,
      possession: 43,
      passesCompleted: 369,
      passesAttempted: 451,
      duelsWon: 42,
      duelsTotal: 97,
      recoveries: 39
    },
    players: [
      { name: "O. Dembélé", team: "PSG", role: "Ailier", rating: 8.2, xgChain: 0.74 },
      { name: "V. Vitinha", team: "PSG", role: "Milieu", rating: 7.9, xgChain: 0.58 },
      { name: "B. Saka", team: "Arsenal", role: "Ailier", rating: 7.5, xgChain: 0.45 },
      { name: "M. Ødegaard", team: "Arsenal", role: "Milieu", rating: 7.3, xgChain: 0.41 }
    ],
    events: [
      { minute: 12, team: "PSG", type: "Tir cadré", detail: "Dembélé force un arrêt de Raya." },
      { minute: 27, team: "Arsenal", type: "But", detail: "Saka conclut en contre-attaque." },
      { minute: 39, team: "PSG", type: "But", detail: "Mbappé égalise sur centre en retrait." },
      { minute: 63, team: "PSG", type: "Carton jaune", detail: "Ugarte pour anti-jeu au milieu." },
      { minute: 78, team: "PSG", type: "But", detail: "Hakimi marque sur projection côté droit." },
      { minute: 90, team: "Arsenal", type: "Occasion", detail: "Tête de Rice au-dessus." }
    ]
  },
  {
    id: "liga-real-barca",
    competition: "LaLiga",
    date: "2026-03-22",
    venue: "Santiago Bernabéu",
    home: {
      name: "Real Madrid",
      goals: 3,
      shots: 14,
      shotsOnTarget: 9,
      xg: 2.64,
      possession: 49,
      passesCompleted: 421,
      passesAttempted: 497,
      duelsWon: 47,
      duelsTotal: 88,
      recoveries: 41
    },
    away: {
      name: "FC Barcelone",
      goals: 2,
      shots: 13,
      shotsOnTarget: 6,
      xg: 2.07,
      possession: 51,
      passesCompleted: 502,
      passesAttempted: 571,
      duelsWon: 41,
      duelsTotal: 88,
      recoveries: 36
    },
    players: [
      { name: "J. Bellingham", team: "Real Madrid", role: "Milieu", rating: 8.6, xgChain: 0.81 },
      { name: "Vinícius Jr.", team: "Real Madrid", role: "Ailier", rating: 8.1, xgChain: 0.72 },
      { name: "Pedri", team: "FC Barcelone", role: "Milieu", rating: 7.8, xgChain: 0.66 },
      { name: "R. Lewandowski", team: "FC Barcelone", role: "Avant-centre", rating: 7.6, xgChain: 0.69 }
    ],
    events: [
      { minute: 5, team: "FC Barcelone", type: "But", detail: "Lewandowski conclut dans la surface." },
      { minute: 21, team: "Real Madrid", type: "But", detail: "Bellingham égalise de loin." },
      { minute: 44, team: "Real Madrid", type: "But", detail: "Vinícius termine une transition rapide." },
      { minute: 67, team: "FC Barcelone", type: "But", detail: "Pedri sur combinaison axe." },
      { minute: 82, team: "Real Madrid", type: "But", detail: "Valverde sur second ballon." }
    ]
  }
];

const matchSelect = document.getElementById("matchSelect");
const scoreboard = document.getElementById("scoreboard");
const kpiGrid = document.getElementById("kpiGrid");
const comparisonGrid = document.getElementById("comparisonGrid");
const topPlayers = document.getElementById("topPlayers");
const timeline = document.getElementById("timeline");

function pct(value) {
  return `${value.toFixed(1)}%`;
}

function ratio(numerator, denominator) {
  if (!denominator) {
    return 0;
  }
  return (numerator / denominator) * 100;
}

function pressingIndex(recoveries, opponentPossession) {
  const noBallTime = Math.max(1, 100 - opponentPossession);
  return (recoveries / noBallTime) * 10;
}

function buildKpis(match) {
  const home = match.home;
  const away = match.away;
  return [
    {
      label: `Précision tirs ${home.name}`,
      value: pct(ratio(home.shotsOnTarget, home.shots))
    },
    {
      label: `Précision tirs ${away.name}`,
      value: pct(ratio(away.shotsOnTarget, away.shots))
    },
    {
      label: `Précision passes ${home.name}`,
      value: pct(ratio(home.passesCompleted, home.passesAttempted))
    },
    {
      label: `Précision passes ${away.name}`,
      value: pct(ratio(away.passesCompleted, away.passesAttempted))
    },
    {
      label: `Indice pressing ${home.name}`,
      value: pressingIndex(home.recoveries, away.possession).toFixed(2)
    },
    {
      label: `Indice pressing ${away.name}`,
      value: pressingIndex(away.recoveries, home.possession).toFixed(2)
    }
  ];
}

function renderScoreboard(match) {
  scoreboard.innerHTML = `
    <div>
      <div class="team-name">${match.home.name}</div>
      <div class="score-value">${match.home.goals}</div>
      <div class="meta">xG ${match.home.xg.toFixed(2)}</div>
    </div>
    <div>
      <div class="meta">${match.competition}</div>
      <div class="meta">${match.date} · ${match.venue}</div>
    </div>
    <div>
      <div class="team-name">${match.away.name}</div>
      <div class="score-value">${match.away.goals}</div>
      <div class="meta">xG ${match.away.xg.toFixed(2)}</div>
    </div>
  `;
}

function renderKpis(match) {
  const kpis = buildKpis(match);
  kpiGrid.innerHTML = kpis
    .map(
      (kpi) => `
      <article class="kpi-card">
        <div class="kpi-title">${kpi.label}</div>
        <div class="kpi-value">${kpi.value}</div>
      </article>
    `
    )
    .join("");
}

function renderComparisons(match) {
  const metrics = [
    { label: "Possession", key: "possession", unit: "%" },
    { label: "Tirs", key: "shots", unit: "" },
    { label: "Tirs cadrés", key: "shotsOnTarget", unit: "" },
    { label: "Duels gagnés", key: "duelsWon", unit: "" },
    { label: "Récupérations", key: "recoveries", unit: "" }
  ];

  comparisonGrid.innerHTML = metrics
    .map((metric) => {
      const homeValue = match.home[metric.key];
      const awayValue = match.away[metric.key];
      const total = Math.max(1, homeValue + awayValue);
      const homePct = (homeValue / total) * 100;
      const awayPct = (awayValue / total) * 100;
      return `
        <div class="comparison-row">
          <div class="row-label">${metric.label}</div>
          <div class="bar-track">
            <div class="bar-fill home" style="width:${homePct}%"></div>
          </div>
          <div class="bar-track">
            <div class="bar-fill away" style="width:${awayPct}%"></div>
          </div>
          <div class="comparison-values">
            <span>${match.home.name}: ${homeValue}${metric.unit}</span>
            <span>${match.away.name}: ${awayValue}${metric.unit}</span>
          </div>
        </div>
      `;
    })
    .join("");
}

function renderPlayers(match) {
  const sortedPlayers = [...match.players].sort((a, b) => b.rating - a.rating);
  topPlayers.innerHTML = sortedPlayers
    .map(
      (player, index) => `
      <div class="player-row">
        <div>
          <strong>${index + 1}. ${player.name}</strong>
          <div class="player-meta">${player.team} · ${player.role}</div>
        </div>
        <div>
          <div class="badge">Note ${player.rating.toFixed(1)}</div>
          <div class="player-meta">xG Chain ${player.xgChain.toFixed(2)}</div>
        </div>
      </div>
    `
    )
    .join("");
}

function renderTimeline(match) {
  const sortedEvents = [...match.events].sort((a, b) => a.minute - b.minute);
  timeline.innerHTML = sortedEvents
    .map(
      (event) => `
      <li>
        <div>
          <span class="minute">${event.minute}'</span>
          <strong> ${event.team}</strong>
          <div class="player-meta ${event.type === "Carton rouge" ? "danger" : ""}">
            ${event.detail}
          </div>
        </div>
        <span class="event-kind">${event.type}</span>
      </li>
    `
    )
    .join("");
}

function renderMatch(matchId) {
  const match = matches.find((item) => item.id === matchId);
  if (!match) {
    return;
  }
  renderScoreboard(match);
  renderKpis(match);
  renderComparisons(match);
  renderPlayers(match);
  renderTimeline(match);
}

function init() {
  matchSelect.innerHTML = matches
    .map(
      (match) =>
        `<option value="${match.id}">${match.home.name} vs ${match.away.name} · ${match.competition}</option>`
    )
    .join("");

  matchSelect.addEventListener("change", (event) => {
    renderMatch(event.target.value);
  });

  renderMatch(matches[0].id);
}

init();
