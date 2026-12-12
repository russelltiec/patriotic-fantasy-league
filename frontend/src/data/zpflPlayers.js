export const BUDGET_LIMIT = 100.0;
export const MAX_PER_CLUB = 3;

export const SQUAD_QUOTAS = {
  GK: 2,
  DEF: 5,
  MID: 5,
  FWD: 3,
};

export const ZPFL_PLAYERS = [
  { id: 101, name: "T. Sibanda", club: "CAPS United", position: "GK", price: 4.5, points: 24, status: "Available" },
  { id: 102, name: "N. Marichi", club: "Dynamos", position: "GK", price: 4.5, points: 22, status: "Available" },
  { id: 103, name: "W. Gahadzikwa", club: "FC Platinum", position: "GK", price: 5.0, points: 26, status: "Available" },
  { id: 104, name: "M. Ncube", club: "Highlanders", position: "DEF", price: 5.0, points: 31, status: "Available" },
  { id: 105, name: "P. Moyo", club: "Dynamos", position: "DEF", price: 5.5, points: 28, status: "Available" },
  { id: 106, name: "K. Chikwira", club: "FC Platinum", position: "DEF", price: 5.0, points: 26, status: "Available" },
  { id: 107, name: "T. Chimwemwe", club: "Ngezi Platinum", position: "DEF", price: 5.0, points: 25, status: "Doubtful" },
  { id: 108, name: "S. Ndlovu", club: "Chicken Inn", position: "DEF", price: 4.5, points: 19, status: "Available" },
  { id: 109, name: "G. Murwira", club: "Manica Diamonds", position: "DEF", price: 5.0, points: 23, status: "Available" },
  { id: 110, name: "B. Dube", club: "Ngezi Platinum", position: "MID", price: 6.5, points: 39, status: "Available" },
  { id: 111, name: "R. Maposa", club: "Manica Diamonds", position: "MID", price: 6.0, points: 34, status: "Available" },
  { id: 112, name: "L. Chirwa", club: "Simba Bhora", position: "MID", price: 7.0, points: 42, status: "Available" },
  { id: 113, name: "D. Nyoni", club: "Chicken Inn", position: "MID", price: 5.5, points: 29, status: "Available" },
  { id: 114, name: "Q. Amini", club: "CAPS United", position: "MID", price: 6.0, points: 31, status: "Available" },
  { id: 115, name: "T. Machope", club: "Simba Bhora", position: "MID", price: 6.5, points: 35, status: "Injured" },
  { id: 116, name: "W. Musona", club: "Dynamos", position: "FWD", price: 7.5, points: 45, status: "Available" },
  { id: 117, name: "T. Mutasa", club: "CAPS United", position: "FWD", price: 6.5, points: 33, status: "Available" },
  { id: 118, name: "J. Zvikomborero", club: "FC Platinum", position: "FWD", price: 6.0, points: 30, status: "Available" },
  { id: 119, name: "M. Tapera", club: "Highlanders", position: "FWD", price: 5.5, points: 21, status: "Available" },
];

export function countByPosition(players) {
  return players.reduce(
    (acc, p) => {
      acc[p.position] = (acc[p.position] || 0) + 1;
      return acc;
    },
    { GK: 0, DEF: 0, MID: 0, FWD: 0 }
  );
}

export function countByClub(players) {
  return players.reduce((acc, p) => {
    acc[p.club] = (acc[p.club] || 0) + 1;
    return acc;
  }, {});
}

export function validateSquad(squad, budgetRemaining) {
  const errors = [];
  const posCounts = countByPosition(squad);
  const clubCounts = countByClub(squad);

  if (budgetRemaining < -0.001) {
    errors.push(`Budget exceeded by ${Math.abs(budgetRemaining).toFixed(1)} cr (max 100.0 cr).`);
  }

  Object.entries(SQUAD_QUOTAS).forEach(([pos, limit]) => {
    const current = posCounts[pos] || 0;
    if (current > limit) {
      errors.push(`Too many ${pos} selected (${current}/${limit}).`);
    }
  });

  Object.entries(clubCounts).forEach(([club, count]) => {
    if (count > MAX_PER_CLUB) {
      errors.push(`Max ${MAX_PER_CLUB} players allowed from ${club} (currently ${count}).`);
    }
  });

  if (squad.length < 15) {
    errors.push(`Select ${15 - squad.length} more player(s) to complete your 15-man squad.`);
  }

  return errors;
}

export function validateStartingXI(starters) {
  const errors = [];
  const posCounts = countByPosition(starters);

  if (starters.length !== 11) {
    errors.push(`Starting XI must have 11 players (currently ${starters.length}).`);
  }
  if (posCounts.GK !== 1) {
    errors.push(`Starting XI requires exactly 1 GK (currently ${posCounts.GK}).`);
  }
  if (posCounts.DEF < 3 || posCounts.DEF > 5) {
    errors.push(`Starting XI requires 3–5 DEF (currently ${posCounts.DEF}).`);
  }
  if (posCounts.MID < 2 || posCounts.MID > 5) {
    errors.push(`Starting XI requires 2–5 MID (currently ${posCounts.MID}).`);
  }
  if (posCounts.FWD < 1 || posCounts.FWD > 3) {
    errors.push(`Starting XI requires 1–3 FWD (currently ${posCounts.FWD}).`);
  }

  return errors;
}

export function buildAutoPickSquad(players, budget = BUDGET_LIMIT) {
  const picked = [];
  let spent = 0;

  // Fill quotas greedily within remaining budget and club cap
  const order = ["GK", "DEF", "MID", "FWD"];
  for (const pos of order) {
    const needed = SQUAD_QUOTAS[pos];
    const candidates = players
      .filter((p) => p.position === pos)
      .sort((a, b) => a.price - b.price);

    let addedForPos = 0;
    for (const player of candidates) {
      if (addedForPos >= needed) break;
      const clubCount = picked.filter((p) => p.club === player.club).length;
      const slotsLeftAfterThis = 15 - (picked.length + 1);
      const minReserve = slotsLeftAfterThis * 4.5;

      if (
        clubCount < MAX_PER_CLUB &&
        spent + player.price + minReserve <= budget + 0.001
      ) {
        picked.push(player);
        spent += player.price;
        addedForPos += 1;
      }
    }
  }

  return picked;
}