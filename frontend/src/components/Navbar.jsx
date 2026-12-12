import { Link, NavLink } from 'react-router-dom';
import { Shield, LogOut } from 'lucide-react';

export default function Navbar({ manager, onSignOut }) {
  const navClass = ({ isActive }) =>
    `px-3 py-1.5 rounded-lg text-xs sm:text-sm font-bold transition ${
      isActive
        ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40'
        : 'text-slate-300 hover:text-white hover:bg-white/5'
    }`;

  return (
    <header className="sticky top-0 z-30 bg-[#060E0A]/90 backdrop-blur-lg border-b border-emerald-900/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
        <Link to="/" className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-xl bg-emerald-500/20 border border-emerald-400/40 flex items-center justify-center text-emerald-400">
            <Shield className="w-5 h-5" />
          </div>
          <div className="leading-none">
            <span className="font-black text-white text-base sm:text-lg tracking-tight">PFL</span>
            <span className="block text-[10px] font-bold uppercase tracking-widest text-amber-400">
              Patriotic Fantasy
            </span>
          </div>
        </Link>

        <nav className="flex items-center gap-1 sm:gap-2">
          <NavLink to="/" end className={navClass}>
            Home
          </NavLink>
          <NavLink to="/my-team" className={navClass}>
            My Team
          </NavLink>
        </nav>

        <div className="flex items-center gap-3">
          {manager ? (
            <>
              <div className="hidden sm:block text-right">
                <div className="text-xs font-extrabold text-white">{manager.team}</div>
                <div className="text-[10px] text-emerald-400 font-semibold">$100.0M Budget</div>
              </div>
              <button
                type="button"
                onClick={onSignOut}
                className="px-3 py-1.5 rounded-xl bg-white/5 hover:bg-red-500/20 border border-white/10 text-xs font-bold text-slate-200 flex items-center gap-1.5 transition"
              >
                <LogOut className="w-3.5 h-3.5 text-red-400" />
                <span>Sign Out</span>
              </button>
            </>
          ) : (
            <Link
              to="/login"
              className="px-4 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black text-xs sm:text-sm transition"
            >
              Sign In
            </Link>
          )}
        </div>
      </div>
    </header>
  );
}