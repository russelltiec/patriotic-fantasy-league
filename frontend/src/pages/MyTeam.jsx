import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import PitchBoard from '../components/PitchBoard';
import { Users, CheckCircle2, ArrowLeft } from 'lucide-react';

const ZPSL_POOL = [
  { id: 'p1', name: 'Khama Billiat', club: 'Yadah Stars', pos: 'MID', price: 9.0, pts: 104 },
  { id: 'p2', name: 'Walter Musona', club: 'Simba Bhora', pos: 'MID', price: 9.5, pts: 118 },
  { id: 'p3', name: 'Lynoth Chikuhwa', club: 'Highlanders FC', pos: 'FWD', price: 8.5, pts: 112 },
  { id: 'p4', name: 'William Manondo', club: 'CAPS United', pos: 'FWD', price: 8.0, pts: 97 },
  { id: 'p5', name: 'Donovan Bernard', club: 'Chicken Inn FC', pos: 'GKP', price: 5.5, pts: 54 },
  { id: 'p6', name: 'Peter Muduhwa', club: 'Highlanders FC', pos: 'DEF', price: 6.0, pts: 68 },
];

export default function MyTeam({ authenticatedUser, onSignOut }) {
  const navigate = useNavigate();
  const [selectedIds, setSelectedIds] = useState(['p1', 'p2', 'p3', 'p5', 'p6']);
  const [savedNotice, setSavedNotice] = useState(false);

  const totalCost = selectedIds.reduce((sum, id) => {
    const player = ZPSL_POOL.find((p) => p.id === id);
    return sum + (player ? player.price : 0);
  }, 0);

  const remainingBudget = (100 - totalCost).toFixed(1);

  const togglePlayer = (id) => {
    setSavedNotice(false);
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  return (
    <div className="min-h-screen bg-[#060E0A] text-white">
      <Navbar manager={authenticatedUser} onSignOut={onSignOut} />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-emerald-900/60 pb-5">
          <div>
            <button
              type="button"
              onClick={() => navigate('/')}
              className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-400 hover:underline mb-2"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Back to Landing</span>
            </button>
            <h1 className="text-2xl sm:text-3xl font-black tracking-tight">
              {authenticatedUser?.team || 'My ZPSL Squad'} — GW 18
            </h1>
            <p className="text-xs sm:text-sm text-slate-400">
              Select ZPSL players within your <strong className="text-amber-400">$100.0M</strong> budget.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <div className="px-4 py-2 rounded-xl bg-[#0A1811] border border-emerald-500/30 text-right">
              <div className="text-[10px] uppercase font-bold text-slate-400">Remaining Budget</div>
              <div className="text-lg font-black text-amber-400">${remainingBudget}M</div>
            </div>
            <button
              type="button"
              onClick={() => setSavedNotice(true)}
              className="px-4 py-3 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black text-xs sm:text-sm flex items-center gap-2 transition"
            >
              <CheckCircle2 className="w-4 h-4" />
              <span>Save Squad</span>
            </button>
          </div>
        </div>

        {savedNotice && (
          <div className="p-3.5 rounded-xl bg-emerald-500/15 border border-emerald-400/40 text-xs sm:text-sm text-emerald-200 font-semibold">
            Squad selection saved for Gameweek 18!
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-6">
            <PitchBoard bank={`$${remainingBudget}M`} />
          </div>

          <div className="lg:col-span-6 rounded-2xl bg-[#0A1811] border border-emerald-900/70 p-5 space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Users className="w-4 h-4 text-emerald-400" />
                <h2 className="text-sm font-black uppercase tracking-wider">ZPSL Player Market</h2>
              </div>
              <span className="text-xs text-slate-400">{selectedIds.length} selected</span>
            </div>

            <div className="divide-y divide-emerald-900/50">
              {ZPSL_POOL.map((player) => {
                const picked = selectedIds.includes(player.id);
                return (
                  <div key={player.id} className="py-3 flex items-center justify-between gap-3">
                    <div>
                      <div className="text-sm font-bold text-white">{player.name}</div>
                      <div className="text-xs text-slate-400">
                        {player.club} • <span className="text-emerald-400 font-semibold">{player.pos}</span> • {player.pts} pts
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="text-sm font-black text-amber-400">${player.price.toFixed(1)}M</span>
                      <button
                        type="button"
                        onClick={() => togglePlayer(player.id)}
                        className={`px-3 py-1.5 rounded-lg text-xs font-bold transition ${
                          picked
                            ? 'bg-emerald-500 text-slate-950'
                            : 'bg-white/5 hover:bg-white/10 text-white border border-white/10'
                        }`}
                      >
                        {picked ? 'In Squad' : '+ Pick'}
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}