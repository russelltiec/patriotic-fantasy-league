import { useState } from 'react';

const DEFAULT_PLAYERS = [
  { id: 'gk', name: 'Donovan B.', club: 'CHICKEN INN', pos: 'GKP', pts: '54 pts', price: '$5.5M', x: 50, y: 86, color: '#F59E0B', text: '#000' },
  { id: 'def1', name: 'P. Muduhwa', club: 'HIGHLANDERS', pos: 'DEF', pts: '68 pts', price: '$6.0M', x: 22, y: 69, color: '#111827', text: '#FFF' },
  { id: 'def2', name: 'K. Moyo', club: 'DYNAMOS', pos: 'DEF', pts: '72 pts', price: '$6.5M', x: 50, y: 71, color: '#1D4ED8', text: '#FFF' },
  { id: 'def3', name: 'G. Murwira', club: 'CAPS UTD', pos: 'DEF', pts: '61 pts', price: '$5.5M', x: 78, y: 69, color: '#047857', text: '#FFF' },
  { id: 'mid1', name: 'W. Musona (C)', club: 'SIMBA BHORA', pos: 'MID', pts: '118 pts', price: '$9.5M', x: 20, y: 47, color: '#DC2626', text: '#FFF', captain: true },
  { id: 'mid2', name: 'K. Billiat', club: 'YADAH', pos: 'MID', pts: '104 pts', price: '$9.0M', x: 40, y: 50, color: '#7C3AED', text: '#FFF' },
  { id: 'mid3', name: 'J. Ngodzo', club: 'FC PLATINUM', pos: 'MID', pts: '86 pts', price: '$7.5M', x: 60, y: 50, color: '#059669', text: '#FFF' },
  { id: 'mid4', name: 'T. Machope', club: 'SIMBA BHORA', pos: 'MID', pts: '81 pts', price: '$7.0M', x: 80, y: 47, color: '#DC2626', text: '#FFF' },
  { id: 'fwd1', name: 'L. Chikuhwa', club: 'HIGHLANDERS', pos: 'FWD', pts: '112 pts', price: '$8.5M', x: 35, y: 27, color: '#111827', text: '#FFF' },
  { id: 'fwd2', name: 'W. Manondo', club: 'CAPS UTD', pos: 'FWD', pts: '97 pts', price: '$8.0M', x: 65, y: 27, color: '#047857', text: '#FFF' },
];

export default function PitchBoard({ players = DEFAULT_PLAYERS, bank = '$2.5M', formation = '3-4-3', onSelectPlayer }) {
  const [selectedId, setSelectedId] = useState(players[8]?.id || 'fwd1');
  const activePlayer = players.find((p) => p.id === selectedId) || players[0];

  return (
    <div className="relative w-full max-w-[540px] mx-auto select-none">
      <div className="absolute -inset-3 bg-gradient-to-tr from-emerald-500/20 via-amber-400/10 to-emerald-400/20 rounded-3xl blur-2xl pointer-events-none" />

      <div className="relative rounded-2xl bg-[#0A1912] border border-emerald-500/30 shadow-[0_24px_60px_rgba(0,0,0,0.75)] overflow-hidden">
        <div className="flex items-center justify-between px-4 py-2.5 bg-gradient-to-r from-[#0D2318] via-[#123122] to-[#0D2318] border-b border-emerald-500/20">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <span className="text-[11px] font-bold uppercase tracking-wider text-emerald-300">
              ZPSL Matchday XI Pitch
            </span>
          </div>
          <div className="flex items-center gap-3 text-[11px] font-semibold">
            <span className="text-slate-400">
              Bank: <strong className="text-amber-400">{bank}</strong>
            </span>
            <span className="px-2 py-0.5 rounded bg-emerald-500/15 text-emerald-300 border border-emerald-500/30">
              {formation}
            </span>
          </div>
        </div>

        <div className="relative aspect-[4/3.35] w-full bg-[#0B2216] overflow-hidden">
          <svg viewBox="0 0 400 335" className="w-full h-full object-cover" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <linearGradient id="pitchBase" x1="0" y1="0" x2="0" y2="335" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#0B291A" />
                <stop offset="50%" stopColor="#103824" />
                <stop offset="100%" stopColor="#092215" />
              </linearGradient>
            </defs>
            <rect width="400" height="335" fill="url(#pitchBase)" />
            <g stroke="rgba(255,255,255,0.42)" strokeWidth="1.6" fill="none">
              <polygon points="52,18 348,18 386,315 14,315" />
              <line x1="34" y1="158" x2="366" y2="158" />
              <ellipse cx="200" cy="158" rx="44" ry="26" />
              <polygon points="124,18 276,18 286,66 114,66" />
              <polygon points="104,255 296,255 310,315 90,315" />
            </g>
          </svg>

          {players.map((player) => {
            const isSelected = player.id === selectedId;
            return (
              <button
                key={player.id}
                type="button"
                onClick={() => {
                  setSelectedId(player.id);
                  if (onSelectPlayer) onSelectPlayer(player);
                }}
                style={{ left: `${player.x}%`, top: `${player.y}%` }}
                className={`absolute -translate-x-1/2 -translate-y-1/2 flex flex-col items-center transition-transform duration-200 ${
                  isSelected ? 'scale-110 z-20' : 'hover:scale-105 z-10'
                }`}
              >
                <div
                  className={`relative w-8 h-8 sm:w-9 sm:h-9 rounded-full flex items-center justify-center shadow-lg border-2 ${
                    isSelected ? 'border-amber-400 ring-4 ring-amber-400/30' : 'border-white/80'
                  }`}
                  style={{ backgroundColor: player.color, color: player.text }}
                >
                  <svg viewBox="0 0 24 24" className="w-5 h-5 fill-current">
                    <path d="M16.5 3L21 6.5L18.8 9.5L17 8.2V20H7V8.2L5.2 9.5L3 6.5L7.5 3C8.5 4.3 10.1 5 12 5C13.9 5 15.5 4.3 16.5 3Z" />
                  </svg>
                  {player.captain && (
                    <span className="absolute -top-1.5 -right-1.5 w-4 h-4 rounded-full bg-amber-400 text-black text-[9px] font-black flex items-center justify-center">
                      C
                    </span>
                  )}
                </div>
                <div
                  className={`mt-1 px-1.5 py-0.5 rounded text-[9px] sm:text-[10px] font-bold whitespace-nowrap ${
                    isSelected ? 'bg-amber-400 text-slate-950' : 'bg-slate-950/90 text-white border border-white/15'
                  }`}
                >
                  {player.name}
                </div>
                <span className="px-1.5 py-0.2 rounded-b bg-emerald-600/95 text-white text-[8px] sm:text-[9px] font-extrabold">
                  {player.pts}
                </span>
              </button>
            );
          })}
        </div>

        {activePlayer && (
          <div className="px-4 py-2.5 bg-[#08150F] border-t border-emerald-500/20 flex items-center justify-between gap-2 text-xs">
            <div className="flex items-center gap-2.5 min-w-0">
              <span className="px-2 py-0.5 rounded bg-amber-400/15 text-amber-300 border border-amber-400/30 font-bold text-[10px]">
                {activePlayer.pos}
              </span>
              <div className="truncate">
                <span className="font-bold text-white">{activePlayer.name}</span>
                <span className="text-slate-400 ml-1.5 text-[11px]">• {activePlayer.club}</span>
              </div>
            </div>
            <div className="flex items-center gap-3 shrink-0">
              <span className="text-slate-300 font-semibold">{activePlayer.price}</span>
              <span className="text-emerald-400 font-extrabold">{activePlayer.pts}</span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}