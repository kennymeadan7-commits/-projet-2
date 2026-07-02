const matches = [
  {
    id: "ucl-psg-arsenal",
    competition: "UEFA Champions League",
    date: "2026-04-16",
    venue: "Parc des Princes",
    home: { name: "PSG", goals: 2, shots: 16, shotsOnTarget: 8, xg: 2.15, possession: 57, passesCompleted: 524, passesAttempted: 602, duelsWon: 55, duelsTotal: 97, recoveries: 44 },
    away: { name: "Arsenal", goals: 1, shots: 11, shotsOnTarget: 4, xg: 1.24, possession: 43, passesCompleted: 369, passesAttempted: 451, duelsWon: 42, duelsTotal: 97, recoveries: 39 },
    shots: [
      { minute: 6, team: "PSG", xg: 0.08 }, { minute: 12, team: "PSG", xg: 0.20 }, { minute: 18, team: "Arsenal", xg: 0.11 },
      { minute: 27, team: "Arsenal", xg: 0.34 }, { minute: 31, team: "PSG", xg: 0.19 }, { minute: 39, team: "PSG", xg: 0.41 },
      { minute: 49, team: "Arsenal", xg: 0.15 }, { minute: 55, team: "PSG", xg: 0.24 }, { minute: 63, team: "PSG", xg: 0.10 },
      { minute: 73, team: "Arsenal", xg: 0.28 }, { minute: 78, team: "PSG", xg: 0.52 }, { minute: 90, team: "Arsenal", xg: 0.36 }
    ],
    players: [
      { name: "O. Dembélé", team: "PSG", role: "Ailier", rating: 8.2, xgChain: 0.74, keyPasses: 4 },
      { name: "V. Vitinha", team: "PSG", role: "Milieu", rating: 7.9, xgChain: 0.58, keyPasses: 3 },
      { name: "B. Saka", team: "Arsenal", role: "Ailier", rating: 7.5, xgChain: 0.45, keyPasses: 2 },
      { name: "M. Odegaard", team: "Arsenal", role: "Milieu", rating: 7.3, xgChain: 0.41, keyPasses: 2 }
    ],
    events: [
      { minute: 12, team: "PSG", type: "Tir cadré", detail: "Dembélé force un arrêt de Raya." },
      { minute: 27, team: "Arsenal", type: "But", detail: "Saka conclut en contre-attaque." },
      { minute: 39, team: "PSG", type: "But", detail: "Mbappé égalise sur centre en retrait." },
      { minute: 63, team: "PSG", type: "Carton jaune", detail: "Ugarte pour anti-jeu au milieu." },
      { minute: 78, team: "PSG", type: "But", detail: "Hakimi marque sur projection côté droit." }
    ]
  },
  {
    id: "liga-real-barca",
    competition: "LaLiga",
    date: "2026-03-22",
    venue: "Santiago Bernabéu",
    home: { name: "Real Madrid", goals: 3, shots: 14, shotsOnTarget: 9, xg: 2.64, possession: 49, passesCompleted: 421, passesAttempted: 497, duelsWon: 47, duelsTotal: 88, recoveries: 41 },
    away: { name: "FC Barcelone", goals: 2, shots: 13, shotsOnTarget: 6, xg: 2.07, possession: 51, passesCompleted: 502, passesAttempted: 571, duelsWon: 41, duelsTotal: 88, recoveries: 36 },
    shots: [
      { minute: 5, team: "FC Barcelone", xg: 0.43 }, { minute: 15, team: "Real Madrid", xg: 0.17 }, { minute: 21, team: "Real Madrid", xg: 0.31 },
      { minute: 33, team: "FC Barcelone", xg: 0.22 }, { minute: 44, team: "Real Madrid", xg: 0.37 }, { minute: 50, team: "Real Madrid", xg: 0.20 },
      { minute: 61, team: "FC Barcelone", xg: 0.29 }, { minute: 67, team: "FC Barcelone", xg: 0.41 }, { minute: 75, team: "Real Madrid", xg: 0.24 },
      { minute: 82, team: "Real Madrid", xg: 0.53 }, { minute: 88, team: "FC Barcelone", xg: 0.30 }
    ],
    players: [
      { name: "J. Bellingham", team: "Real Madrid", role: "Milieu", rating: 8.6, xgChain: 0.81, keyPasses: 3 },
      { name: "Vinicius Jr.", team: "Real Madrid", role: "Ailier", rating: 8.1, xgChain: 0.72, keyPasses: 4 },
      { name: "Pedri", team: "FC Barcelone", role: "Milieu", rating: 7.8, xgChain: 0.66, keyPasses: 4 },
      { name: "R. Lewandowski", team: "FC Barcelone", role: "Avant-centre", rating: 7.6, xgChain: 0.69, keyPasses: 1 }
    ],
    events: [
      { minute: 5, team: "FC Barcelone", type: "But", detail: "Lewandowski conclut dans la surface." },
      { minute: 21, team: "Real Madrid", type: "But", detail: "Bellingham égalise de loin." },
      { minute: 44, team: "Real Madrid", type: "But", detail: "Vinicius termine une transition rapide." },
      { minute: 67, team: "FC Barcelone", type: "But", detail: "Pedri sur combinaison axe." },
      { minute: 82, team: "Real Madrid", type: "But", detail: "Valverde sur second ballon." }
    ]
  },
  {
    id: "premier-city-liverpool",
    competition: "Premier League",
    date: "2026-02-11",
    venue: "Etihad Stadium",
    home: { name: "Manchester City", goals: 2, shots: 15, shotsOnTarget: 6, xg: 1.98, possession: 61, passesCompleted: 644, passesAttempted: 710, duelsWon: 49, duelsTotal: 96, recoveries: 46 },
    away: { name: "Liverpool", goals: 2, shots: 12, shotsOnTarget: 5, xg: 1.76, possession: 39, passesCompleted: 318, passesAttempted: 387, duelsWon: 47, duelsTotal: 96, recoveries: 45 },
    shots: [
      { minute: 7, team: "Manchester City", xg: 0.15 }, { minute: 16, team: "Liverpool", xg: 0.29 }, { minute: 24, team: "Manchester City", xg: 0.31 },
      { minute: 40, team: "Liverpool", xg: 0.25 }, { minute: 45, team: "Manchester City", xg: 0.19 }, { minute: 53, team: "Manchester City", xg: 0.33 },
      { minute: 59, team: "Liverpool", xg: 0.18 }, { minute: 69, team: "Liverpool", xg: 0.38 }, { minute: 77, team: "Manchester City", xg: 0.27 },
      { minute: 85, team: "Liverpool", xg: 0.31 }
    ],
    players: [
      { name: "K. De Bruyne", team: "Manchester City", role: "Milieu", rating: 8.0, xgChain: 0.77, keyPasses: 5 },
      { name: "E. Haaland", team: "Manchester City", role: "Avant-centre", rating: 7.7, xgChain: 0.68, keyPasses: 1 },
      { name: "M. Salah", team: "Liverpool", role: "Ailier", rating: 8.1, xgChain: 0.73, keyPasses: 4 },
      { name: "A. Mac Allister", team: "Liverpool", role: "Milieu", rating: 7.6, xgChain: 0.54, keyPasses: 3 }
    ],
    events: [
      { minute: 24, team: "Manchester City", type: "But", detail: "Haaland termine une combinaison courte." },
      { minute: 40, team: "Liverpool", type: "But", detail: "Salah égalise en transition." },
      { minute: 53, team: "Manchester City", type: "But", detail: "Foden frappe au second poteau." },
      { minute: 69, team: "Liverpool", type: "But", detail: "Diaz conclut après récupération haute." }
    ]
  },
  {
    id: "seriea-inter-milan",
    competition: "Serie A",
    date: "2026-01-28",
    venue: "San Siro",
    home: { name: "Inter", goals: 1, shots: 10, shotsOnTarget: 4, xg: 1.31, possession: 52, passesCompleted: 476, passesAttempted: 541, duelsWon: 46, duelsTotal: 89, recoveries: 40 },
    away: { name: "AC Milan", goals: 0, shots: 9, shotsOnTarget: 2, xg: 0.84, possession: 48, passesCompleted: 438, passesAttempted: 509, duelsWon: 43, duelsTotal: 89, recoveries: 37 },
    shots: [
      { minute: 9, team: "Inter", xg: 0.12 }, { minute: 20, team: "AC Milan", xg: 0.08 }, { minute: 29, team: "Inter", xg: 0.21 },
      { minute: 36, team: "Inter", xg: 0.16 }, { minute: 48, team: "AC Milan", xg: 0.19 }, { minute: 57, team: "Inter", xg: 0.23 },
      { minute: 66, team: "AC Milan", xg: 0.15 }, { minute: 74, team: "Inter", xg: 0.28 }, { minute: 83, team: "AC Milan", xg: 0.22 },
      { minute: 87, team: "Inter", xg: 0.18 }
    ],
    players: [
      { name: "N. Barella", team: "Inter", role: "Milieu", rating: 7.9, xgChain: 0.61, keyPasses: 4 },
      { name: "L. Martinez", team: "Inter", role: "Avant-centre", rating: 7.8, xgChain: 0.63, keyPasses: 2 },
      { name: "R. Leao", team: "AC Milan", role: "Ailier", rating: 7.2, xgChain: 0.42, keyPasses: 2 },
      { name: "T. Reijnders", team: "AC Milan", role: "Milieu", rating: 7.1, xgChain: 0.38, keyPasses: 2 }
    ],
    events: [
      { minute: 57, team: "Inter", type: "But", detail: "Lautaro trouve la lucarne sur centre tendu." },
      { minute: 72, team: "AC Milan", type: "Carton jaune", detail: "Leao averti après protestation." }
    ]
  }
];

const teamFilter = document.getElementById("teamFilter");
const competitionFilter = document.getElementById("competitionFilter");
const dateFrom = document.getElementById("dateFrom");
const dateTo = document.getElementById("dateTo");
const matchSelectA = document.getElementById("matchSelectA");
const matchSelectB = document.getElementById("matchSelectB");
const scoreboards = document.getElementById("scoreboards");
const xgChart = document.getElementById("xgChart");
const halfComparison = document.getElementById("halfComparison");
const radarChart = document.getElementById("radarChart");
const matchComparisonTable = document.getElementById("matchComparisonTable");
const playersTable = document.getElementById("playersTable");
const playerProfile = document.getElementById("playerProfile");
const timeline = document.getElementById("timeline");
const weightRating = document.getElementById("weightRating");
const weightXgChain = document.getElementById("weightXgChain");
const weightKeyPasses = document.getElementById("weightKeyPasses");
const weightRatingValue = document.getElementById("weightRatingValue");
const weightXgChainValue = document.getElementById("weightXgChainValue");
const weightKeyPassesValue = document.getElementById("weightKeyPassesValue");

const state = {
  team: "all",
  competition: "all",
  dateMin: "",
  dateMax: "",
  matchA: null,
  matchB: null,
  selectedPlayer: null,
  weights: { rating: 50, xgChain: 30, keyPasses: 20 }
};

function pressingIndex(recoveries, opponentPossession) {
  const noBallTime = Math.max(1, 100 - opponentPossession);
  return (recoveries / noBallTime) * 10;
}

function formatMatchLabel(match) {
  return `${match.home.name} vs ${match.away.name} · ${match.competition} · ${match.date}`;
}

function collectFilterValues() {
  const teams = [...new Set(matches.flatMap((match) => [match.home.name, match.away.name]))].sort();
  const competitions = [...new Set(matches.map((match) => match.competition))].sort();
  return { teams, competitions };
}

function hydrateFilterSelects() {
  const { teams, competitions } = collectFilterValues();
  teamFilter.innerHTML = [`<option value="all">Toutes les équipes</option>`, ...teams.map((team) => `<option value="${team}">${team}</option>`)].join("");
  competitionFilter.innerHTML = [`<option value="all">Toutes les compétitions</option>`, ...competitions.map((competition) => `<option value="${competition}">${competition}</option>`)].join("");
}

function matchById(id) {
  return matches.find((match) => match.id === id) || null;
}

function getFilteredMatches() {
  return matches.filter((match) => {
    const teamOk =
      state.team === "all" || match.home.name === state.team || match.away.name === state.team;
    const competitionOk =
      state.competition === "all" || match.competition === state.competition;
    const minOk = !state.dateMin || match.date >= state.dateMin;
    const maxOk = !state.dateMax || match.date <= state.dateMax;
    return teamOk && competitionOk && minOk && maxOk;
  });
}

function syncMatchSelects(filteredMatches) {
  const options = filteredMatches.map(
    (match) => `<option value="${match.id}">${formatMatchLabel(match)}</option>`
  );
  matchSelectA.innerHTML = options.join("");
  matchSelectB.innerHTML = options.join("");

  if (!filteredMatches.length) {
    state.matchA = null;
    state.matchB = null;
    return;
  }

  const validIds = filteredMatches.map((match) => match.id);
  if (!validIds.includes(state.matchA)) {
    state.matchA = filteredMatches[0].id;
  }
  if (!validIds.includes(state.matchB)) {
    state.matchB = filteredMatches[Math.min(1, filteredMatches.length - 1)].id;
  }

  matchSelectA.value = state.matchA;
  matchSelectB.value = state.matchB;
}

function renderScoreboards(matchA, matchB) {
  const cards = [matchA, matchB]
    .filter(Boolean)
    .map(
      (match, index) => `
      <article class="score-card">
        <div class="meta">Match ${index === 0 ? "A" : "B"} · ${match.competition}</div>
        <div class="meta">${match.date} · ${match.venue}</div>
        <div class="scoreboard">
          <div>
            <div class="team-name">${match.home.name}</div>
            <div class="score-value">${match.home.goals}</div>
            <div class="meta">xG ${match.home.xg.toFixed(2)}</div>
          </div>
          <div class="meta">vs</div>
          <div>
            <div class="team-name">${match.away.name}</div>
            <div class="score-value">${match.away.goals}</div>
            <div class="meta">xG ${match.away.xg.toFixed(2)}</div>
          </div>
        </div>
      </article>
    `
    );
  scoreboards.innerHTML = cards.length ? cards.join("") : `<p class="meta">Aucun match pour ce filtre.</p>`;
}

function buildCumulativeSeries(match, teamName) {
  const teamShots = match.shots.filter((shot) => shot.team === teamName).sort((a, b) => a.minute - b.minute);
  const points = [{ minute: 0, xg: 0 }];
  let cumulative = 0;
  teamShots.forEach((shot) => {
    cumulative += shot.xg;
    points.push({ minute: shot.minute, xg: cumulative });
  });
  points.push({ minute: 90, xg: cumulative });
  return points;
}

function mapPointsToPolyline(points, maxXg, width, height, padding) {
  return points
    .map((point) => {
      const x = padding + (point.minute / 90) * (width - 2 * padding);
      const y = height - padding - (point.xg / maxXg) * (height - 2 * padding);
      return `${x.toFixed(1)},${y.toFixed(1)}`;
    })
    .join(" ");
}

function renderXgChart(match) {
  if (!match) {
    xgChart.innerHTML = `<p class="meta">Aucune donnée.</p>`;
    return;
  }

  const width = 620;
  const height = 260;
  const padding = 28;
  const homeSeries = buildCumulativeSeries(match, match.home.name);
  const awaySeries = buildCumulativeSeries(match, match.away.name);
  const maxXg = Math.max(
    0.6,
    ...homeSeries.map((point) => point.xg),
    ...awaySeries.map((point) => point.xg)
  );

  const homePolyline = mapPointsToPolyline(homeSeries, maxXg, width, height, padding);
  const awayPolyline = mapPointsToPolyline(awaySeries, maxXg, width, height, padding);

  const verticalTicks = [0, 15, 30, 45, 60, 75, 90]
    .map((minute) => {
      const x = padding + (minute / 90) * (width - 2 * padding);
      return `<line x1="${x}" y1="${padding}" x2="${x}" y2="${height - padding}" class="grid-line" />
      <text x="${x}" y="${height - 6}" class="axis-label">${minute}</text>`;
    })
    .join("");

  xgChart.innerHTML = `
    <svg viewBox="0 0 ${width} ${height}" class="chart-svg" role="img" aria-label="Courbe xG par minute">
      <rect x="0" y="0" width="${width}" height="${height}" class="chart-bg"></rect>
      ${verticalTicks}
      <polyline points="${homePolyline}" class="line-home" />
      <polyline points="${awayPolyline}" class="line-away" />
      <text x="${padding}" y="${padding - 8}" class="axis-label">xG cumulé</text>
      <text x="${width - 182}" y="${padding + 14}" class="legend-home">${match.home.name}</text>
      <text x="${width - 182}" y="${padding + 34}" class="legend-away">${match.away.name}</text>
    </svg>
  `;
}

function emptyHalfStats() {
  return {
    home: { goals: 0, shots: 0, xg: 0 },
    away: { goals: 0, shots: 0, xg: 0 }
  };
}

function buildHalfStats(match) {
  const firstHalf = emptyHalfStats();
  const secondHalf = emptyHalfStats();
  match.shots.forEach((shot) => {
    const target = shot.minute <= 45 ? firstHalf : secondHalf;
    const key = shot.team === match.home.name ? "home" : "away";
    target[key].shots += 1;
    target[key].xg += shot.xg;
  });

  match.events
    .filter((event) => event.type === "But")
    .forEach((goal) => {
      const target = goal.minute <= 45 ? firstHalf : secondHalf;
      const key = goal.team === match.home.name ? "home" : "away";
      target[key].goals += 1;
    });

  return { firstHalf, secondHalf };
}

function renderHalfComparison(match) {
  if (!match) {
    halfComparison.innerHTML = `<p class="meta">Aucune donnée.</p>`;
    return;
  }
  const stats = buildHalfStats(match);
  const halves = [
    { title: "1re mi-temps", data: stats.firstHalf },
    { title: "2e mi-temps", data: stats.secondHalf }
  ];

  halfComparison.innerHTML = halves
    .map((half) => {
      const maxGoals = Math.max(1, half.data.home.goals, half.data.away.goals);
      const maxShots = Math.max(1, half.data.home.shots, half.data.away.shots);
      const maxXg = Math.max(0.2, half.data.home.xg, half.data.away.xg);
      const metrics = [
        {
          label: "Buts",
          homeValue: half.data.home.goals,
          awayValue: half.data.away.goals,
          homePct: (half.data.home.goals / maxGoals) * 100,
          awayPct: (half.data.away.goals / maxGoals) * 100
        },
        {
          label: "Tirs",
          homeValue: half.data.home.shots,
          awayValue: half.data.away.shots,
          homePct: (half.data.home.shots / maxShots) * 100,
          awayPct: (half.data.away.shots / maxShots) * 100
        },
        {
          label: "xG",
          homeValue: half.data.home.xg.toFixed(2),
          awayValue: half.data.away.xg.toFixed(2),
          homePct: (half.data.home.xg / maxXg) * 100,
          awayPct: (half.data.away.xg / maxXg) * 100
        }
      ];
      return `
        <article class="half-card">
          <h3>${half.title}</h3>
          ${metrics
            .map(
              (metric) => `
            <div class="comparison-row">
              <div class="row-label">${metric.label}</div>
              <div class="dual-bars">
                <div class="bar-track"><div class="bar-fill home" style="width:${metric.homePct}%"></div></div>
                <div class="bar-track"><div class="bar-fill away" style="width:${metric.awayPct}%"></div></div>
              </div>
              <div class="comparison-values">
                <span>${match.home.name}: ${metric.homeValue}</span>
                <span>${match.away.name}: ${metric.awayValue}</span>
              </div>
            </div>
          `
            )
            .join("")}
        </article>
      `;
    })
    .join("");
}

function normalizeRadarMetrics(match) {
  const homePressing = pressingIndex(match.home.recoveries, match.away.possession);
  const awayPressing = pressingIndex(match.away.recoveries, match.home.possession);
  const defs = [
    { key: "passesCompleted", label: "Passes", homeValue: match.home.passesCompleted, awayValue: match.away.passesCompleted },
    { key: "shots", label: "Tirs", homeValue: match.home.shots, awayValue: match.away.shots },
    { key: "duelsWon", label: "Duels", homeValue: match.home.duelsWon, awayValue: match.away.duelsWon },
    { key: "pressing", label: "Pressing", homeValue: homePressing, awayValue: awayPressing },
    { key: "shotsOnTarget", label: "Tirs cadrés", homeValue: match.home.shotsOnTarget, awayValue: match.away.shotsOnTarget }
  ];

  return defs.map((metric) => {
    const max = Math.max(1, metric.homeValue, metric.awayValue);
    return {
      label: metric.label,
      home: metric.homeValue / max,
      away: metric.awayValue / max
    };
  });
}

function radarPolygonPoints(normalizedValues, cx, cy, radius) {
  const angleSlice = (Math.PI * 2) / normalizedValues.length;
  return normalizedValues
    .map((value, idx) => {
      const angle = -Math.PI / 2 + idx * angleSlice;
      const r = radius * value;
      const x = cx + Math.cos(angle) * r;
      const y = cy + Math.sin(angle) * r;
      return `${x.toFixed(1)},${y.toFixed(1)}`;
    })
    .join(" ");
}

function renderRadarChart(match) {
  if (!match) {
    radarChart.innerHTML = `<p class="meta">Aucune donnée.</p>`;
    return;
  }

  const metrics = normalizeRadarMetrics(match);
  const width = 350;
  const height = 300;
  const cx = width / 2;
  const cy = height / 2 + 8;
  const radius = 105;
  const rings = [0.25, 0.5, 0.75, 1];
  const angleSlice = (Math.PI * 2) / metrics.length;

  const axisLines = metrics
    .map((_, idx) => {
      const angle = -Math.PI / 2 + idx * angleSlice;
      const x = cx + Math.cos(angle) * radius;
      const y = cy + Math.sin(angle) * radius;
      return `<line x1="${cx}" y1="${cy}" x2="${x}" y2="${y}" class="axis-line"/>`;
    })
    .join("");

  const labels = metrics
    .map((metric, idx) => {
      const angle = -Math.PI / 2 + idx * angleSlice;
      const x = cx + Math.cos(angle) * (radius + 24);
      const y = cy + Math.sin(angle) * (radius + 24);
      return `<text x="${x}" y="${y}" class="axis-label axis-label-center">${metric.label}</text>`;
    })
    .join("");

  const homePoints = radarPolygonPoints(metrics.map((metric) => metric.home), cx, cy, radius);
  const awayPoints = radarPolygonPoints(metrics.map((metric) => metric.away), cx, cy, radius);
  const ringPolygons = rings
    .map((scale) => {
      const pts = radarPolygonPoints(metrics.map(() => scale), cx, cy, radius);
      return `<polygon points="${pts}" class="ring"></polygon>`;
    })
    .join("");

  radarChart.innerHTML = `
    <svg viewBox="0 0 ${width} ${height}" class="chart-svg" role="img" aria-label="Radar des équipes">
      ${ringPolygons}
      ${axisLines}
      <polygon points="${homePoints}" class="radar-home"></polygon>
      <polygon points="${awayPoints}" class="radar-away"></polygon>
      ${labels}
      <text x="12" y="20" class="legend-home">${match.home.name}</text>
      <text x="12" y="38" class="legend-away">${match.away.name}</text>
    </svg>
  `;
}

function buildMatchAggregate(match) {
  return {
    score: `${match.home.goals}-${match.away.goals}`,
    xgTotal: (match.home.xg + match.away.xg).toFixed(2),
    shotsTotal: match.home.shots + match.away.shots,
    shotsOnTargetTotal: match.home.shotsOnTarget + match.away.shotsOnTarget,
    duelIntensity: `${match.home.duelsTotal}`
  };
}

function renderMatchComparison(matchA, matchB) {
  if (!matchA || !matchB) {
    matchComparisonTable.innerHTML = `<p class="meta">Sélectionne deux matchs.</p>`;
    return;
  }
  const aggA = buildMatchAggregate(matchA);
  const aggB = buildMatchAggregate(matchB);
  const rows = [
    { label: "Score", a: aggA.score, b: aggB.score },
    { label: "xG total", a: aggA.xgTotal, b: aggB.xgTotal },
    { label: "Tirs totaux", a: aggA.shotsTotal, b: aggB.shotsTotal },
    { label: "Tirs cadrés totaux", a: aggA.shotsOnTargetTotal, b: aggB.shotsOnTargetTotal },
    { label: "Intensité duels", a: aggA.duelIntensity, b: aggB.duelIntensity }
  ];
  matchComparisonTable.innerHTML = `
    <table class="data-table">
      <thead>
        <tr>
          <th>Indicateur</th>
          <th>Match A<br><span class="meta">${formatMatchLabel(matchA)}</span></th>
          <th>Match B<br><span class="meta">${formatMatchLabel(matchB)}</span></th>
        </tr>
      </thead>
      <tbody>
        ${rows
          .map(
            (row) => `
          <tr>
            <td>${row.label}</td>
            <td>${row.a}</td>
            <td>${row.b}</td>
          </tr>
        `
          )
          .join("")}
      </tbody>
    </table>
  `;
}

function aggregatePlayers(filteredMatches) {
  const map = new Map();
  filteredMatches.forEach((match) => {
    match.players.forEach((player) => {
      const key = `${player.name}::${player.team}`;
      if (!map.has(key)) {
        map.set(key, {
          key,
          name: player.name,
          team: player.team,
          roleSet: new Set([player.role]),
          appearances: 0,
          ratingTotal: 0,
          xgChainTotal: 0,
          keyPassesTotal: 0,
          history: []
        });
      }
      const row = map.get(key);
      row.appearances += 1;
      row.ratingTotal += player.rating;
      row.xgChainTotal += player.xgChain;
      row.keyPassesTotal += player.keyPasses;
      row.roleSet.add(player.role);
      row.history.push({
        matchId: match.id,
        matchLabel: formatMatchLabel(match),
        opponent: match.home.name === player.team ? match.away.name : match.home.name,
        date: match.date,
        rating: player.rating,
        xgChain: player.xgChain,
        keyPasses: player.keyPasses
      });
    });
  });

  return [...map.values()].map((player) => ({
    ...player,
    avgRating: player.ratingTotal / player.appearances,
    primaryRole: [...player.roleSet][0]
  }));
}

function rankPlayers(rows) {
  const maxXg = Math.max(0.01, ...rows.map((row) => row.xgChainTotal));
  const maxKeyPasses = Math.max(1, ...rows.map((row) => row.keyPassesTotal));
  return rows
    .map((row) => {
      const ratingNorm = row.avgRating / 10;
      const xgNorm = row.xgChainTotal / maxXg;
      const keyPassesNorm = row.keyPassesTotal / maxKeyPasses;
      const score =
        ratingNorm * (state.weights.rating / 100) +
        xgNorm * (state.weights.xgChain / 100) +
        keyPassesNorm * (state.weights.keyPasses / 100);
      return { ...row, score };
    })
    .sort((a, b) => b.score - a.score);
}

function renderPlayersTable(filteredMatches) {
  const rows = rankPlayers(aggregatePlayers(filteredMatches));
  if (!rows.length) {
    playersTable.innerHTML = `<p class="meta">Aucun joueur sur ce filtre.</p>`;
    playerProfile.innerHTML = `<p class="meta">Sélectionne un joueur dans le tableau.</p>`;
    return;
  }

  if (!state.selectedPlayer || !rows.some((row) => row.key === state.selectedPlayer)) {
    state.selectedPlayer = rows[0].key;
  }

  playersTable.innerHTML = `
    <table class="data-table clickable-table">
      <thead>
        <tr>
          <th>Joueur</th>
          <th>Equipe</th>
          <th>Matchs</th>
          <th>Note moyenne</th>
          <th>Chaîne xG</th>
          <th>Passes clés</th>
          <th>Score pondéré</th>
        </tr>
      </thead>
      <tbody>
        ${rows
          .map(
            (row) => `
          <tr data-player-key="${row.key}" class="${row.key === state.selectedPlayer ? "is-selected" : ""}">
            <td>${row.name}</td>
            <td>${row.team}</td>
            <td>${row.appearances}</td>
            <td>${row.avgRating.toFixed(2)}</td>
            <td>${row.xgChainTotal.toFixed(2)}</td>
            <td>${row.keyPassesTotal}</td>
            <td>${(row.score * 100).toFixed(1)}</td>
          </tr>
        `
          )
          .join("")}
      </tbody>
    </table>
  `;

  playersTable.querySelectorAll("tbody tr").forEach((rowEl) => {
    rowEl.addEventListener("click", () => {
      state.selectedPlayer = rowEl.dataset.playerKey;
      renderAll();
    });
  });

  const selected = rows.find((row) => row.key === state.selectedPlayer);
  renderPlayerProfile(selected);
}

function renderPlayerProfile(player) {
  if (!player) {
    playerProfile.innerHTML = `<p class="meta">Sélectionne un joueur dans le tableau.</p>`;
    return;
  }
  const historyRows = [...player.history]
    .sort((a, b) => b.date.localeCompare(a.date))
    .map(
      (item) => `
      <tr>
        <td>${item.date}</td>
        <td>${item.opponent}</td>
        <td>${item.rating.toFixed(1)}</td>
        <td>${item.xgChain.toFixed(2)}</td>
        <td>${item.keyPasses}</td>
      </tr>
    `
    )
    .join("");

  playerProfile.innerHTML = `
    <div class="profile-header">
      <h3>${player.name}</h3>
      <div class="meta">${player.team} · ${player.primaryRole}</div>
    </div>
    <div class="profile-kpis">
      <div class="kpi-card"><div class="kpi-title">Matchs</div><div class="kpi-value">${player.appearances}</div></div>
      <div class="kpi-card"><div class="kpi-title">Note moyenne</div><div class="kpi-value">${player.avgRating.toFixed(2)}</div></div>
      <div class="kpi-card"><div class="kpi-title">Chaîne xG</div><div class="kpi-value">${player.xgChainTotal.toFixed(2)}</div></div>
      <div class="kpi-card"><div class="kpi-title">Passes clés</div><div class="kpi-value">${player.keyPassesTotal}</div></div>
    </div>
    <h4>Historique multi-matchs</h4>
    <table class="data-table">
      <thead>
        <tr>
          <th>Date</th>
          <th>Adversaire</th>
          <th>Note</th>
          <th>Chaîne xG</th>
          <th>Passes clés</th>
        </tr>
      </thead>
      <tbody>${historyRows}</tbody>
    </table>
  `;
}

function renderTimeline(match) {
  if (!match) {
    timeline.innerHTML = `<li><span class="meta">Aucune donnée.</span></li>`;
    return;
  }
  const sortedEvents = [...match.events].sort((a, b) => a.minute - b.minute);
  timeline.innerHTML = sortedEvents
    .map(
      (event) => `
      <li>
        <div>
          <span class="minute">${event.minute}'</span>
          <strong> ${event.team}</strong>
          <div class="player-meta">${event.detail}</div>
        </div>
        <span class="event-kind">${event.type}</span>
      </li>
    `
    )
    .join("");
}

function renderAll() {
  const filteredMatches = getFilteredMatches();
  syncMatchSelects(filteredMatches);
  const matchA = matchById(state.matchA);
  const matchB = matchById(state.matchB);
  renderScoreboards(matchA, matchB);
  renderXgChart(matchA);
  renderHalfComparison(matchA);
  renderRadarChart(matchA);
  renderMatchComparison(matchA, matchB);
  renderPlayersTable(filteredMatches);
  renderTimeline(matchA);
}

function bindEvents() {
  teamFilter.addEventListener("change", (event) => {
    state.team = event.target.value;
    renderAll();
  });
  competitionFilter.addEventListener("change", (event) => {
    state.competition = event.target.value;
    renderAll();
  });
  dateFrom.addEventListener("change", (event) => {
    state.dateMin = event.target.value;
    renderAll();
  });
  dateTo.addEventListener("change", (event) => {
    state.dateMax = event.target.value;
    renderAll();
  });
  matchSelectA.addEventListener("change", (event) => {
    state.matchA = event.target.value;
    renderAll();
  });
  matchSelectB.addEventListener("change", (event) => {
    state.matchB = event.target.value;
    renderAll();
  });

  const weightControls = [
    { el: weightRating, key: "rating", valueEl: weightRatingValue },
    { el: weightXgChain, key: "xgChain", valueEl: weightXgChainValue },
    { el: weightKeyPasses, key: "keyPasses", valueEl: weightKeyPassesValue }
  ];

  weightControls.forEach((control) => {
    control.el.addEventListener("input", (event) => {
      state.weights[control.key] = Number(event.target.value);
      control.valueEl.textContent = `${state.weights[control.key]}%`;
      renderAll();
    });
  });
}

function init() {
  hydrateFilterSelects();
  const defaultMatches = getFilteredMatches();
  state.matchA = defaultMatches[0]?.id || null;
  state.matchB = defaultMatches[Math.min(1, defaultMatches.length - 1)]?.id || null;
  bindEvents();
  renderAll();
}

init();
