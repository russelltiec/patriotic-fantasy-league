import { useMemo, useState } from "react";
import {
  BUDGET_LIMIT,
  MAX_PER_CLUB,
  SQUAD_QUOTAS,
  buildAutoPickSquad,
  countByClub,
  countByPosition,
  validateSquad,
  validateStartingXI,
} from "../data/zpflPlayers";

export default function SquadBuilderView({ players }) {
  const initialSquad = useMemo(() => buildAutoPickSquad(players), [players]);
  const [squadIds, setSquadIds] = useState(() => initialSquad.map((p) => p.id));
  const [starterIds, setStarterIds] = useState(() => initialSquad.slice(0, 11).map((p) => p.id));
  const [captainId, setCaptainId] = useState(() => initialSquad[9]?.id ?? initialSquad[0]?.id ?? null);
  const [viceCaptainId, setViceCaptainId] = useState(
    () => initialSquad[8]?.id ?? initialSquad[1]?.id ?? null
  );

  const [search, setSearch] = useState("");
  const [posFilter, setPosFilter] = useState("ALL");
  const [clubFilter, setClubFilter] = useState("ALL");
  const [sortBy, setSortBy] = useState("points");
  const [statusMessage, setStatusMessage] = useState("");

  const squad = useMemo(
    () => players.filter((p) => squadIds.includes(p.id)),
    [players, squadIds]
  );

  const starters = useMemo(
    () => squad.filter((p) => starterIds.includes(p.id)),
    [squad, starterIds]
  );

  const bench = useMemo(
    () => squad.filter((p) => !starterIds.includes(p.id)),
    [squad, starterIds]
  );

  const clubs = useMemo(
    () => ["ALL", ...Array.from(new Set(players.map((p) => p.club)))],
    [players]
  );

  const filteredPlayers = useMemo(() => {
    return players
      .filter((p) => {
        if (posFilter !== "ALL" && p.position !== posFilter) return false;
        if (clubFilter !== "ALL" && p.club !== clubFilter) return false;
        if (search.trim()) {
          const q = search.toLowerCase();
          if (!p.name.toLowerCase().includes(q) && !p.club.toLowerCase().includes(q)) {
            return false;
          }
        }
        return true;
      })
      .sort((a, b) => {
        if (sortBy === "price-asc") return a.price - b.price;
        if (sortBy === "price-desc") return b.price - a.price;
        return b.points - a.points;
      });
  }, [players, posFilter, clubFilter, search, sortBy]);

  const totalCost = squad.reduce((sum, p) => sum + p.price, 0);
  const bankRemaining = BUDGET_LIMIT - totalCost;
  const posCounts = countByPosition(squad);
  const clubCounts = countByClub(squad);
  const starterPosCounts = countByPosition(starters);

  const squadErrors = validateSquad(squad, bankRemaining);
  const lineupErrors = validateStartingXI(starters);
  const formationLabel = `${starterPosCounts.DEF || 0}-${starterPosCounts.MID || 0}-${starterPosCounts.FWD || 0}`;

  function handleAddPlayer(player) {
    setStatusMessage("");
    if (squadIds.includes(player.id)) return;
    if (squadIds.length >= 15) {
      setStatusMessage("Squad already has 15 players. Remove one before adding.");
      return;
    }
    if ((posCounts[player.position] || 0) >= SQUAD_QUOTAS[player.position]) {
      setStatusMessage(`Already selected maximum ${SQUAD_QUOTAS[player.position]} ${player.position} players.`);
      return;
    }
    if ((clubCounts[player.club] || 0) >= MAX_PER_CLUB) {
      setStatusMessage(`Maximum ${MAX_PER_CLUB} players allowed from ${player.club}.`);
      return;
    }
    if (bankRemaining - player.price < -0.001) {
      setStatusMessage(`Not enough budget (${bankRemaining.toFixed(1)} cr left) for ${player.name}.`);
      return;
    }

    const nextSquadIds = [...squadIds, player.id];
    setSquadIds(nextSquadIds);
    if (starterIds.length < 11) {
      setStarterIds((prev) => [...prev, player.id]);
    }
    if (!captainId) setCaptainId(player.id);
    else if (!viceCaptainId && player.id !== captainId) setViceCaptainId(player.id);
  }

  function handleRemovePlayer(playerId) {
    setStatusMessage("");
    const nextSquadIds = squadIds.filter((id) => id !== playerId);
    const nextStarterIds = starterIds.filter((id) => id !== playerId);
    setSquadIds(nextSquadIds);
    setStarterIds(nextStarterIds);

    if (captainId === playerId) {
      setCaptainId(nextStarterIds[0] ?? nextSquadIds[0] ?? null);
    }
    if (viceCaptainId === playerId) {
      setViceCaptainId(nextStarterIds[1] ?? nextSquadIds[1] ?? null);
    }
  }

  function handleToggleStarter(playerId) {
    setStatusMessage("");
    if (starterIds.includes(playerId)) {
      setStarterIds((prev) => prev.filter((id) => id !== playerId));
      if (captainId === playerId) setCaptainId(null);
      if (viceCaptainId === playerId) setViceCaptainId(null);
    } else {
      if (starterIds.length >= 11) {
        setStatusMessage("Starting XI already has 11 players. Move a starter to bench first.");
        return;
      }
      setStarterIds((prev) => [...prev, playerId]);
    }
  }

  function handleSetCaptain(playerId) {
    setStatusMessage("");
    if (viceCaptainId === playerId) {
      setViceCaptainId(captainId);
    }
    setCaptainId(playerId);
  }

  function handleSetViceCaptain(playerId) {
    setStatusMessage("");
    if (captainId === playerId) {
      setCaptainId(viceCaptainId);
    }
    setViceCaptainId(playerId);
  }

  function handleAutoPick() {
    const auto = buildAutoPickSquad(players);
    setSquadIds(auto.map((p) => p.id));
    setStarterIds(auto.slice(0, 11).map((p) => p.id));
    setCaptainId(auto[9]?.id ?? auto[0]?.id ?? null);
    setViceCaptainId(auto[8]?.id ?? auto[1]?.id ?? null);
    setStatusMessage("Generated a valid 15-player squad within 100.0 cr.");
  }

  function handleClearSquad() {
    setSquadIds([]);
    setStarterIds([]);
    setCaptainId(null);
    setViceCaptainId(null);
    setStatusMessage("Cleared squad selection.");
  }

  function handleSaveSquad() {
    if (squadErrors.length > 0 || lineupErrors.length > 0) {
      setStatusMessage("Fix squad or Starting XI rule issues before saving.");
      return;
    }
    if (!captainId || !viceCaptainId || captainId === viceCaptainId) {
      setStatusMessage("Select both a Captain and a distinct Vice-Captain before saving.");
      return;
    }
    setStatusMessage("Squad, Starting XI, and captaincy validated and saved locally.");
  }

  const startersByPos = (pos) => starters.filter((p) => p.position === pos);

  return (
    <div>
      <div className="hud-strip">
        <div className="hud-pill">
          <span className="hud-label">Squad Size</span>
          <span className="hud-val">{squad.length} / 15</span>
        </div>
        <div className={`hud-pill ${bankRemaining < 0 ? "warn" : ""}`}>
          <span className="hud-label">Bank Remaining</span>
          <span className="hud-val">{bankRemaining.toFixed(1)} cr</span>
        </div>
        <div className="hud-pill">
          <span className="hud-label">Quotas (GK/DEF/MID/FWD)</span>
          <span className="hud-val">
            {posCounts.GK}/{SQUAD_QUOTAS.GK} · {posCounts.DEF}/{SQUAD_QUOTAS.DEF} ·{" "}
            {posCounts.MID}/{SQUAD_QUOTAS.MID} · {posCounts.FWD}/{SQUAD_QUOTAS.FWD}
          </span>
        </div>
        <div className="hud-pill">
          <span className="hud-label">Starting XI / Formation</span>
          <span className="hud-val">
            {starters.length}/11 ({formationLabel})
          </span>
        </div>
      </div>

      {statusMessage && (
        <div className="validation-box ok" role="status">
          {statusMessage}
        </div>
      )}

      {(squadErrors.length > 0 || lineupErrors.length > 0) && (
        <div className="validation-box error" role="alert">
          <strong>Squad &amp; Lineup Checks</strong>
          <ul className="validation-list">
            {[...squadErrors, ...lineupErrors].map((err) => (
              <li key={err}>{err}</li>
            ))}
          </ul>
        </div>
      )}

      <div className="squad-workspace">
        <section className="panel-card" aria-label="ZPFL Player Pool">
          <div className="panel-header">
            <h2 className="panel-title">ZPFL Player Pool</h2>
            <div style={{ display: "flex", gap: "0.4rem" }}>
              <button type="button" className="mini-btn add" onClick={handleAutoPick}>
                Auto-Pick 15
              </button>
              <button type="button" className="mini-btn" onClick={handleClearSquad}>
                Clear
              </button>
            </div>
          </div>

          <div className="filters-row">
            <input
              type="search"
              className="control-input"
              placeholder="Search player or club..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
            <select
              aria-label="Filter by position"
              className="control-select"
              value={posFilter}
              onChange={(e) => setPosFilter(e.target.value)}
            >
              <option value="ALL">All Pos</option>
              <option value="GK">GK</option>
              <option value="DEF">DEF</option>
              <option value="MID">MID</option>
              <option value="FWD">FWD</option>
            </select>
            <select
              aria-label="Filter by club"
              className="control-select"
              value={clubFilter}
              onChange={(e) => setClubFilter(e.target.value)}
            >
              {clubs.map((club) => (
                <option key={club} value={club}>
                  {club === "ALL" ? "All Clubs" : club}
                </option>
              ))}
            </select>
            <select
              aria-label="Sort players"
              className="control-select"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
            >
              <option value="points">Sort: Points</option>
              <option value="price-asc">Price: Low–High</option>
              <option value="price-desc">Price: High–Low</option>
            </select>
          </div>

          <div className="pool-list">
            {filteredPlayers.map((player) => {
              const inSquad = squadIds.includes(player.id);
              const clubCount = clubCounts[player.club] || 0;
              const canAfford = player.price <= bankRemaining + 0.001;
              const posFull = (posCounts[player.position] || 0) >= SQUAD_QUOTAS[player.position];
              const clubFull = clubCount >= MAX_PER_CLUB;

              return (
                <div key={player.id} className="pool-row">
                  <div className="pool-main">
                    <div className="pool-name">
                      {player.name}{" "}
                      <span className="pool-sub">
                        ({player.position} · {player.club})
                      </span>
                    </div>
                    <div className="pool-sub">
                      {player.points} pts · {player.status} · Club picks: {clubCount}/{MAX_PER_CLUB}
                    </div>
                  </div>
                  <div className="pool-actions">
                    <span className="price-tag">{player.price.toFixed(1)} cr</span>
                    {inSquad ? (
                      <button
                        type="button"
                        className="mini-btn remove"
                        onClick={() => handleRemovePlayer(player.id)}
                      >
                        Remove
                      </button>
                    ) : (
                      <button
                        type="button"
                        className="mini-btn add"
                        disabled={squadIds.length >= 15 || posFull || clubFull || !canAfford}
                        onClick={() => handleAddPlayer(player)}
                      >
                        Add
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        <section aria-label="Starting XI Pitch and Bench">
          <div className="panel-header">
            <h2 className="panel-title">Starting XI &amp; Captaincy</h2>
            <button type="button" className="btn-primary" onClick={handleSaveSquad}>
              Save Squad
            </button>
          </div>

          <div className="pitch-board">
            {["FWD", "MID", "DEF", "GK"].map((pos) => (
              <div key={pos} className="pitch-row">
                {startersByPos(pos).map((player) => {
                  const isCap = captainId === player.id;
                  const isVice = viceCaptainId === player.id;
                  return (
                    <div key={player.id} className="pitch-slot-card">
                      <div className="slot-badges">
                        <span className="player-pos">{player.position}</span>
                        {isCap && <span className="role-chip">C (2x)</span>}
                        {isVice && <span className="role-chip vc">VC</span>}
                      </div>
                      <div className="player-name" title={player.name}>
                        {player.name}
                      </div>
                      <div className="player-meta">
                        {player.club} · {player.price.toFixed(1)} cr
                      </div>
                      <div className="slot-controls">
                        <button
                          type="button"
                          className={`mini-btn ${isCap ? "captain-active" : ""}`}
                          onClick={() => handleSetCaptain(player.id)}
                        >
                          C
                        </button>
                        <button
                          type="button"
                          className="mini-btn"
                          onClick={() => handleSetViceCaptain(player.id)}
                        >
                          VC
                        </button>
                        <button
                          type="button"
                          className="mini-btn"
                          onClick={() => handleToggleStarter(player.id)}
                        >
                          Bench
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            ))}
          </div>

          <div className="bench-section">
            <div className="panel-header" style={{ marginBottom: 0 }}>
              <h3 className="panel-title">Substitutes Bench ({bench.length} / 4)</h3>
              <span className="pool-sub">Spent: {totalCost.toFixed(1)} / {BUDGET_LIMIT.toFixed(1)} cr</span>
            </div>

            <div className="bench-grid">
              {bench.map((player, idx) => (
                <div key={player.id} className="bench-card">
                  <div className="pool-name">
                    #{idx + 1} {player.name}
                  </div>
                  <div className="pool-sub">
                    {player.position} · {player.club} · {player.price.toFixed(1)} cr
                  </div>
                  <div style={{ display: "flex", gap: "0.35rem", marginTop: "0.2rem" }}>
                    <button
                      type="button"
                      className="mini-btn add"
                      onClick={() => handleToggleStarter(player.id)}
                    >
                      Start XI
                    </button>
                    <button
                      type="button"
                      className="mini-btn remove"
                      onClick={() => handleRemovePlayer(player.id)}
                    >
                      Remove
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}