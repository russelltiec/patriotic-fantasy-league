import React, { useState, useEffect, useRef } from 'react';
import {
  Shield,
  Trophy,
  Users,
  Zap,
  Clock,
  ChevronRight,
  Mail,
  Lock,
  Eye,
  EyeOff,
  Phone,
  MessageCircle,
  CheckCircle2,
  X,
  Sparkles,
  Award,
  TrendingUp,
  Calendar,
  MapPin,
  ArrowRight,
  Smartphone,
  LayoutTemplate,
  AlertCircle,
  Check,
  RefreshCw,
  LogOut,
  Star,
  Tv
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import PitchBoard from '../components/PitchBoard';

/**
 * PFL (Premier Fantasy League - Zimbabwe Premier Soccer League Fantasy Football)
 * Landing (/) & Auth (/login) Experience
 *
 * Implements:
 * - Responsive Navigation Bar (Desktop 1440px & Mobile 375px wireframes)
 * - Hero Section with custom SVG ZPSL Stadium Pitch Artwork & Tactical Lineup Preview
 * - Hero Presenting Sponsor Badge ("Play Free, Win Weekly — Sponsored by Castle Lager")
 * - Live Gameweek 18 Countdown Timer & ZPSL Fixture Ticker
 * - 3-Step "How It Works" Strip
 * - Branded Prize Showcase (Weekly, Monthly, End-of-Season Sponsor Cards)
 * - Responsive Ad & Sponsorship Slots (Mobile 320x50 Top Banner, Mobile 300x250 MPU,
 *   Desktop 728x90 Footer Leaderboard, Mobile 320x50 Sticky Anchor)
 * - Interactive Wireframe / Ad Spec Overlay Toggle for stakeholder/developer verification
 * - Full Tabbed Auth Modal (/login state) supporting Email/Password, Google OAuth,
 *   and Zimbabwe (+263) Phone / WhatsApp OTP verification.
 */

// --- Custom SVG Components ---

const PFLLogo = ({ compact = false }) => (
  <div className="flex items-center gap-2.5 select-none group cursor-pointer">
    <div className="relative w-9 h-9 sm:w-10 sm:h-10 flex items-center justify-center">
      <svg
        viewBox="0 0 48 48"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-full drop-shadow-[0_0_12px_rgba(16,185,129,0.45)] transition-transform duration-300 group-hover:scale-105"
      >
        <defs>
          <linearGradient id="shieldGrad" x1="6" y1="4" x2="42" y2="44" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#10B981" />
            <stop offset="55%" stopColor="#059669" />
            <stop offset="100%" stopColor="#064E3B" />
          </linearGradient>
          <linearGradient id="goldRim" x1="8" y1="4" x2="40" y2="44" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FBBF24" />
            <stop offset="50%" stopColor="#F59E0B" />
            <stop offset="100%" stopColor="#B45309" />
          </linearGradient>
        </defs>
        {/* Outer Shield */}
        <path
          d="M24 3L41 9.5V23.5C41 34.2 33.7 41.8 24 45C14.3 41.8 7 34.2 7 23.5V9.5L24 3Z"
          fill="url(#shieldGrad)"
          stroke="url(#goldRim)"
          strokeWidth="2.2"
        />
        {/* Inner Pitch Lines */}
        <path
          d="M24 7.5L36.5 12.3V23.2C36.5 31.3 31.1 37.3 24 40C16.9 37.3 11.5 31.3 11.5 23.2V12.3L24 7.5Z"
          stroke="rgba(255,255,255,0.22)"
          strokeWidth="1"
        />
        <line x1="12" y1="23" x2="36" y2="23" stroke="rgba(255,255,255,0.28)" strokeWidth="1" />
        <circle cx="24" cy="23" r="4.5" stroke="rgba(255,255,255,0.35)" strokeWidth="1" />
        {/* Stylized PFL Monogram Star */}
        <path
          d="M24 11L25.6 15.2H30L26.5 17.8L27.8 22L24 19.4L20.2 22L21.5 17.8L18 15.2H22.4L24 11Z"
          fill="#FBBF24"
        />
        <text
          x="24"
          y="33.5"
          textAnchor="middle"
          fill="#FFFFFF"
          fontSize="9.5"
          fontWeight="900"
          fontFamily="system-ui, sans-serif"
          letterSpacing="0.8"
        >
          PFL
        </text>
      </svg>
    </div>
    <div className="flex flex-col">
      <div className="flex items-center gap-1.5">
        <span className="font-black tracking-tight text-white text-lg sm:text-xl leading-none">
          PFL
        </span>
        <span className="text-[10px] font-bold uppercase tracking-wider px-1.5 py-0.5 rounded bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
          2026
        </span>
      </div>
      {!compact && (
        <span className="text-[10px] sm:text-[11px] font-semibold tracking-[0.16em] text-amber-400/90 uppercase mt-0.5">
          Zimbabwe Fantasy
        </span>
      )}
    </div>
  </div>
);

const GoogleIcon = () => (
  <svg className="w-5 h-5" viewBox="0 0 24 24">
    <path
      fill="#4285F4"
      d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17Z"
    />
    <path
      fill="#34A853"
      d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.11-6.72-4.96H1.29v3.14C3.26 21.3 7.31 24 12 24Z"
    />
    <path
      fill="#FBBC05"
      d="M5.28 14.24c-.24-.72-.38-1.49-.38-2.24s.14-1.52.38-2.24V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.99-3.14Z"
    />
    <path
      fill="#EA4335"
      d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.99 3.14c.95-2.85 3.6-4.96 6.72-4.96Z"
    />
  </svg>
);

/**
 * High-Craft ZPSL Stadium Pitch Artwork with interactive tactical ZPSL Fantasy XI preview
 */
const ZPSLStadiumPitchArtwork = ({ onSelectPlayer }) => {
  const [selectedNode, setSelectedNode] = useState('fwd1');

  const pitchPlayers = [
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

  const activePlayer = pitchPlayers.find((p) => p.id === selectedNode) || pitchPlayers[8];

  return (
    <div className="relative w-full max-w-[540px] mx-auto select-none">
      {/* Stadium Floodlight Atmospheric Glow */}
      <div className="absolute -inset-3 bg-gradient-to-tr from-emerald-500/20 via-amber-400/10 to-emerald-400/20 rounded-3xl blur-2xl pointer-events-none" />

      {/* Main Stadium Card Frame */}
      <div className="relative rounded-2xl bg-[#0A1912] border border-emerald-500/30 shadow-[0_24px_60px_rgba(0,0,0,0.75)] overflow-hidden">
        {/* Top Stadium Roof / Floodlight Header Bar */}
        <div className="flex items-center justify-between px-4 py-2.5 bg-gradient-to-r from-[#0D2318] via-[#123122] to-[#0D2318] border-b border-emerald-500/20">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <span className="text-[11px] font-bold uppercase tracking-wider text-emerald-300">
              ZPSL Matchday XI Preview
            </span>
          </div>
          <div className="flex items-center gap-3 text-[11px] font-semibold">
            <span className="text-slate-400">
              Bank: <strong className="text-amber-400">$2.5M</strong>
            </span>
            <span className="px-2 py-0.5 rounded bg-emerald-500/15 text-emerald-300 border border-emerald-500/30">
              3-4-3
            </span>
          </div>
        </div>

        {/* SVG Perspective Stadium Pitch */}
        <div className="relative aspect-[4/3.35] w-full bg-[#0B2216] overflow-hidden">
          <svg
            viewBox="0 0 400 335"
            className="w-full h-full object-cover"
            xmlns="http://www.w3.org/2000/svg"
          >
            <defs>
              {/* Alternating Mowed Grass Stripes */}
              <linearGradient id="pitchBase" x1="0" y1="0" x2="0" y2="335" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#0B291A" />
                <stop offset="50%" stopColor="#103824" />
                <stop offset="100%" stopColor="#092215" />
              </linearGradient>
              <radialGradient id="floodlightGlow" cx="50%" cy="15%" r="75%">
                <stop offset="0%" stopColor="#34D399" stopOpacity="0.22" />
                <stop offset="65%" stopColor="#10B981" stopOpacity="0.04" />
                <stop offset="100%" stopColor="#06120C" stopOpacity="0" />
              </radialGradient>
            </defs>

            {/* Base Turf */}
            <rect width="400" height="335" fill="url(#pitchBase)" />

            {/* Perspective Turf Stripes */}
            <polygon points="48,18 352,18 358,48 42,48" fill="rgba(255,255,255,0.03)" />
            <polygon points="36,78 364,78 370,110 30,110" fill="rgba(255,255,255,0.03)" />
            <polygon points="24,144 376,144 382,178 18,178" fill="rgba(255,255,255,0.03)" />
            <polygon points="12,212 388,212 394,248 6,248" fill="rgba(255,255,255,0.03)" />
            <polygon points="2,282 398,282 400,318 0,318" fill="rgba(255,255,255,0.03)" />

            {/* Floodlight Wash */}
            <rect width="400" height="335" fill="url(#floodlightGlow)" />

            {/* Stadium Perimeter Advertising Boards */}
            <path d="M46 12 H354 L392 318 H8 Z" fill="none" stroke="rgba(16,185,129,0.22)" strokeWidth="6" />

            {/* Crisp White Pitch Markings (Perspective Trapezoid) */}
            <g stroke="rgba(255,255,255,0.42)" strokeWidth="1.6" fill="none">
              {/* Outer Touchlines & Goal Lines */}
              <polygon points="52,18 348,18 386,315 14,315" />

              {/* Halfway Line */}
              <line x1="34" y1="158" x2="366" y2="158" />

              {/* Center Circle */}
              <ellipse cx="200" cy="158" rx="44" ry="26" />
              <circle cx="200" cy="158" r="2.5" fill="rgba(255,255,255,0.6)" />

              {/* Top Penalty Area */}
              <polygon points="124,18 276,18 286,66 114,66" />
              <polygon points="160,18 240,18 244,38 156,38" />
              <path d="M168 66 Q200 82 232 66" />

              {/* Bottom Penalty Area */}
              <polygon points="104,255 296,255 310,315 90,315" />
              <polygon points="152,290 248,290 254,315 146,315" />
              <path d="M162 255 Q200 236 238 255" />

              {/* Corner Arcs */}
              <path d="M52 24 A8 8 0 0 0 60 18" />
              <path d="M340 18 A8 8 0 0 0 348 24" />
              <path d="M14 307 A10 10 0 0 1 24 315" />
              <path d="M376 315 A10 10 0 0 1 386 307" />
            </g>
          </svg>

          {/* Interactive Tactical Player Nodes */}
          {pitchPlayers.map((player) => {
            const isSelected = player.id === selectedNode;
            return (
              <button
                key={player.id}
                type="button"
                onClick={() => {
                  setSelectedNode(player.id);
                  if (onSelectPlayer) onSelectPlayer(player);
                }}
                style={{ left: `${player.x}%`, top: `${player.y}%` }}
                className={`absolute -translate-x-1/2 -translate-y-1/2 flex flex-col items-center group transition-transform duration-200 focus:outline-none ${
                  isSelected ? 'scale-110 z-20' : 'hover:scale-105 z-10'
                }`}
              >
                {/* Jersey Badge */}
                <div
                  className={`relative w-8 h-8 sm:w-9 sm:h-9 rounded-full flex items-center justify-center shadow-lg border-2 transition-all ${
                    isSelected
                      ? 'border-amber-400 ring-4 ring-amber-400/30'
                      : 'border-white/80 group-hover:border-amber-300'
                  }`}
                  style={{ backgroundColor: player.color, color: player.text }}
                >
                  {/* Mini Jersey SVG */}
                  <svg viewBox="0 0 24 24" className="w-5 h-5 fill-current">
                    <path d="M16.5 3L21 6.5L18.8 9.5L17 8.2V20H7V8.2L5.2 9.5L3 6.5L7.5 3C8.5 4.3 10.1 5 12 5C13.9 5 15.5 4.3 16.5 3Z" />
                  </svg>
                  {player.captain && (
                    <span className="absolute -top-1.5 -right-1.5 w-4 h-4 rounded-full bg-amber-400 text-black text-[9px] font-black flex items-center justify-center shadow">
                      C
                    </span>
                  )}
                </div>

                {/* Player Name Pill */}
                <div
                  className={`mt-1 px-1.5 py-0.5 rounded text-[9px] sm:text-[10px] font-bold leading-tight whitespace-nowrap shadow-md transition-colors ${
                    isSelected
                      ? 'bg-amber-400 text-slate-950'
                      : 'bg-slate-950/90 text-white border border-white/15'
                  }`}
                >
                  {player.name}
                </div>
                <span className="px-1.5 py-0.2 rounded-b bg-emerald-600/95 text-white text-[8px] sm:text-[9px] font-extrabold tracking-tight">
                  {player.pts}
                </span>
              </button>
            );
          })}
        </div>

        {/* Interactive Player Inspector Footer Bar */}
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
      </div>
    </div>
  );
};

// --- Ad & Sponsorship Slot Components ---

/**
 * Mobile Top Banner Ad Slot (320x50) - Rendered below mobile navbar (< 768px)
 */
const MobileTopBannerAd = ({ showWireframeSpec }) => (
  <div className="md:hidden w-full bg-[#050C09] border-b border-emerald-900/50 py-2 px-3 flex flex-col items-center justify-center">
    <div
      className={`relative w-[320px] max-w-full h-[50px] rounded-lg overflow-hidden flex items-center justify-between px-3 shadow-md transition-all ${
        showWireframeSpec
          ? 'bg-amber-500/15 border-2 border-dashed border-amber-400'
          : 'bg-gradient-to-r from-[#0F2B1D] via-[#153B28] to-[#0B2216] border border-emerald-500/30'
      }`}
    >
      {showWireframeSpec ? (
        <div className="w-full flex items-center justify-between text-[11px] font-mono font-bold text-amber-300">
          <span>[AD: 320x50 TOP BANNER]</span>
          <span>MOBILE HEADER</span>
        </div>
      ) : (
        <>
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-md bg-blue-600 flex items-center justify-center font-black text-white text-xs tracking-tighter shadow">
              EC
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <span className="text-xs font-extrabold text-white tracking-tight">
                  EcoCash Matchday Boost
                </span>
                <span className="text-[9px] font-bold uppercase px-1 rounded bg-white/10 text-slate-300">
                  AD
                </span>
              </div>
              <p className="text-[10px] text-emerald-300 leading-tight">
                Zero-rated ZPSL Fantasy data on Econet!
              </p>
            </div>
          </div>
          <span className="px-2 py-1 rounded bg-amber-400 text-slate-950 text-[10px] font-black uppercase tracking-wide shrink-0">
            Claim
          </span>
        </>
      )}
    </div>
  </div>
);

/**
 * Mobile Mid-Content MPU Ad Slot (300x250) - Positioned in Mobile Prize Showcase
 */
const MobileMPUAdSlot = ({ showWireframeSpec }) => (
  <div className="md:hidden my-4 flex flex-col items-center justify-center">
    <div
      className={`relative w-[300px] h-[250px] rounded-2xl overflow-hidden flex flex-col justify-between p-5 shadow-xl transition-all ${
        showWireframeSpec
          ? 'bg-amber-500/15 border-2 border-dashed border-amber-400'
          : 'bg-gradient-to-br from-[#0F291E] via-[#0B1E16] to-[#1A1608] border border-amber-400/30'
      }`}
    >
      {showWireframeSpec ? (
        <div className="w-full h-full flex flex-col items-center justify-center text-center font-mono text-amber-300">
          <span className="text-sm font-black">[AD: 300x250 MPU]</span>
          <span className="text-xs mt-1 text-amber-200/80">MID-CONTENT SPONSOR UNIT</span>
          <span className="text-[10px] mt-3 px-2 py-0.5 rounded bg-amber-400/20">
            Mobile Viewport (375px)
          </span>
        </div>
      ) : (
        <>
          <div className="flex items-center justify-between">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-amber-400/15 border border-amber-400/30 text-amber-300 text-[10px] font-bold uppercase tracking-wider">
              <Sparkles className="w-3 h-3" /> Official Partner
            </span>
            <span className="text-[10px] font-bold uppercase px-1.5 py-0.5 rounded bg-white/10 text-slate-400">
              Sponsored • AD
            </span>
          </div>

          <div className="my-auto py-2">
            <div className="text-xs font-bold uppercase tracking-widest text-emerald-400 mb-1">
              NetOne OneFusion x PFL
            </div>
            <h4 className="text-xl font-black text-white leading-snug">
              Stream Live ZPSL Scores Without Data Worries
            </h4>
            <p className="text-xs text-slate-300 mt-1.5 leading-relaxed">
              Get 5GB Bonus Night Data every time you set your PFL Gameweek squad before kickoff.
            </p>
          </div>

          <button
            type="button"
            className="w-full py-2.5 rounded-xl bg-gradient-to-r from-amber-400 to-amber-500 text-slate-950 font-black text-xs uppercase tracking-wider shadow-lg hover:brightness-105 transition"
          >
            Activate ZPSL Fan Bundle
          </button>
        </>
      )}
    </div>
  </div>
);

/**
 * Desktop Footer Leaderboard Ad Slot (728x90) - Visible on Desktop (>= 768px)
 */
const DesktopLeaderboardAd = ({ showWireframeSpec }) => (
  <div className="hidden md:flex w-full py-8 px-4 flex-col items-center justify-center bg-[#060F0B] border-t border-emerald-900/40">
    <div
      className={`relative w-[728px] max-w-full h-[90px] rounded-xl overflow-hidden flex items-center justify-between px-6 shadow-xl transition-all ${
        showWireframeSpec
          ? 'bg-amber-500/15 border-2 border-dashed border-amber-400'
          : 'bg-gradient-to-r from-[#0D261A] via-[#133524] to-[#1D1A0B] border border-emerald-500/30'
      }`}
    >
      {showWireframeSpec ? (
        <div className="w-full flex items-center justify-between font-mono font-bold text-amber-300">
          <span className="text-sm">[AD: 728x90 FOOTER LEADERBOARD]</span>
          <span className="text-xs">DESKTOP VIEWPORT (1440px)</span>
        </div>
      ) : (
        <>
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-amber-400 to-amber-600 flex items-center justify-center text-slate-950 font-black text-lg shadow-md">
              CL
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-sm font-black text-white tracking-tight">
                  CASTLE LAGER PREMIER MATCHDAY EXPERIENCE
                </span>
                <span className="text-[10px] font-bold uppercase px-1.5 py-0.5 rounded bg-white/10 text-slate-300">
                  AD
                </span>
              </div>
              <p className="text-xs text-slate-300 mt-0.5">
                Win VIP Box Tickets to the Harare Derby at Rufaro Stadium when your PFL XI tops Gameweek 18!
              </p>
            </div>
          </div>
          <button
            type="button"
            className="px-4 py-2.5 rounded-lg bg-amber-400 hover:bg-amber-300 text-slate-950 font-black text-xs uppercase tracking-wider transition shrink-0 shadow"
          >
            Enter Draw
          </button>
        </>
      )}
    </div>
  </div>
);

/**
 * Mobile Sticky Anchor Ad Banner (320x50) - Fixed bottom bar on mobile screens
 */
const MobileStickyAnchorAd = ({ showWireframeSpec, dismissed, onDismiss }) => {
  if (dismissed) return null;

  return (
    <div className="md:hidden fixed bottom-0 inset-x-0 z-40 bg-[#050C09]/95 backdrop-blur-md border-t border-emerald-500/30 py-1.5 px-2 flex items-center justify-center shadow-[0_-8px_25px_rgba(0,0,0,0.8)]">
      <div
        className={`relative w-[320px] max-w-full h-[50px] rounded-lg flex items-center justify-between px-3 ${
          showWireframeSpec
            ? 'bg-amber-500/20 border-2 border-dashed border-amber-400'
            : 'bg-gradient-to-r from-[#0E281C] to-[#172212] border border-amber-400/30'
        }`}
      >
        {showWireframeSpec ? (
          <div className="w-full flex items-center justify-between pr-5 font-mono text-[10px] font-bold text-amber-300">
            <span>[320x50 STICKY ANCHOR]</span>
            <span>FIXED BOTTOM</span>
          </div>
        ) : (
          <div className="flex items-center gap-2.5 pr-5">
            <span className="px-1.5 py-0.5 rounded bg-amber-400 text-slate-950 font-black text-[9px] uppercase">
              WIN
            </span>
            <div className="truncate">
              <div className="text-[11px] font-extrabold text-white truncate">
                Castle Lager Weekly League
              </div>
              <div className="text-[9px] text-emerald-300 truncate">
                Free entry • $250 EcoCash every Monday
              </div>
            </div>
          </div>
        )}

        <button
          type="button"
          onClick={onDismiss}
          aria-label="Close sticky banner"
          className="absolute right-1.5 top-1/2 -translate-y-1/2 w-6 h-6 rounded-full bg-black/50 text-slate-300 hover:text-white flex items-center justify-center"
        >
          <X className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
};

// --- Interactive Auth Modal (/login) ---

const AuthModal = ({ isOpen, initialTab = 'register', onClose, onAuthSuccess }) => {
  const [activeTab, setActiveTab] = useState(initialTab); // 'login' | 'register'
  const [authMethod, setAuthMethod] = useState('email'); // 'email' | 'phone'
  const [showPassword, setShowPassword] = useState(false);
  const [showGooglePicker, setShowGooglePicker] = useState(false);

  // Email/Password & Club Registration state
  const [fullName, setFullName] = useState('');
  const [teamName, setTeamName] = useState('');
  const [favoriteClub, setFavoriteClub] = useState('Dynamos FC');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  // Phone / WhatsApp OTP state
  const [phoneNumber, setPhoneNumber] = useState('');
  const [otpChannel, setOtpChannel] = useState('whatsapp'); // 'whatsapp' | 'sms'
  const [otpSent, setOtpSent] = useState(false);
  const [otpDigits, setOtpDigits] = useState(['', '', '', '', '', '']);
  const [resendSeconds, setResendSeconds] = useState(30);

  // Feedback state
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const otpRefs = useRef([]);

  const zpslClubs = [
    'Dynamos FC',
    'Highlanders FC',
    'CAPS United',
    'FC Platinum',
    'Ngezi Platinum Stars',
    'Simba Bhora',
    'Chicken Inn FC',
    'Yadah Stars',
    'Manica Diamonds',
    'Herentals College',
  ];

  const googleDemoAccounts = [
    {
      name: 'Tendai Moyo',
      email: 'tendai.moyo@gmail.com',
      team: 'Mbare Royals XI',
      club: 'Dynamos FC',
    },
    {
      name: 'Chiedza Ndlovu',
      email: 'chiedza.ndlovu@gmail.com',
      team: 'Bosso Amazulu FC',
      club: 'Highlanders FC',
    },
  ];

  useEffect(() => {
    setActiveTab(initialTab);
    setErrorMsg('');
    setOtpSent(false);
    setShowGooglePicker(false);
    setOtpDigits(['', '', '', '', '', '']);
  }, [initialTab, isOpen]);

  useEffect(() => {
    if (!otpSent || resendSeconds <= 0) return;
    const timer = setInterval(() => {
      setResendSeconds((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(timer);
  }, [otpSent, resendSeconds]);

  if (!isOpen) return null;

  const handleEmailSubmit = (e) => {
    e.preventDefault();
    setErrorMsg('');
    if (!email.trim() || !password.trim()) {
      setErrorMsg('Please enter both your email address and password.');
      return;
    }
    if (activeTab === 'register' && !fullName.trim()) {
      setErrorMsg('Please enter your manager name to create your PFL club.');
      return;
    }
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      onAuthSuccess({
        name: fullName.trim() || email.split('@')[0],
        team: teamName.trim() || `${favoriteClub.split(' ')[0]} Dream XI`,
        favoriteClub,
        method: 'Email',
      });
    }, 650);
  };

  const handleGoogleAccountSelect = (account) => {
    setErrorMsg('');
    setShowGooglePicker(false);
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      onAuthSuccess({
        name: account.name,
        team: account.team,
        favoriteClub: account.club,
        method: 'Google OAuth',
      });
    }, 600);
  };

  const handleSendOtp = (e) => {
    e.preventDefault();
    setErrorMsg('');
    const cleaned = phoneNumber.replace(/\s+/g, '');
    if (cleaned.length < 9) {
      setErrorMsg('Enter a valid 9-digit Zimbabwe mobile number (e.g. 772 123 456).');
      return;
    }
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setOtpSent(true);
      setResendSeconds(30);
      setOtpDigits(['', '', '', '', '', '']);
    }, 550);
  };

  const handleAutoFillDemoOtp = () => {
    setOtpDigits(['7', '4', '9', '2', '1', '8']);
    setErrorMsg('');
  };

  const handleOtpChange = (index, val) => {
    if (!/^\d*$/.test(val)) return;
    const next = [...otpDigits];
    next[index] = val.slice(-1);
    setOtpDigits(next);
    if (val && index < 5 && otpRefs.current[index + 1]) {
      otpRefs.current[index + 1].focus();
    }
  };

  const handleOtpKeyDown = (index, e) => {
    if (e.key === 'Backspace' && !otpDigits[index] && index > 0 && otpRefs.current[index - 1]) {
      otpRefs.current[index - 1].focus();
    }
  };

  const handleVerifyOtp = (e) => {
    e.preventDefault();
    const code = otpDigits.join('');
    if (code.length < 6) {
      setErrorMsg('Please enter the complete 6-digit verification code.');
      return;
    }
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      onAuthSuccess({
        name: fullName.trim() || `+263 ${phoneNumber}`,
        team: teamName.trim() || `${favoriteClub.split(' ')[0]} Legends XI`,
        favoriteClub,
        method: otpChannel === 'whatsapp' ? 'WhatsApp OTP' : 'SMS OTP',
      });
    }, 600);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/80 backdrop-blur-md animate-fadeIn">
      <div className="relative w-full max-w-md rounded-2xl bg-[#0A1811] border border-emerald-500/30 shadow-[0_25px_70px_rgba(0,0,0,0.9)] overflow-hidden">
        {/* Top Gold/Emerald Accent Strip */}
        <div className="h-1.5 w-full bg-gradient-to-r from-emerald-500 via-amber-400 to-emerald-500" />

        {/* Route Indicator & Close Button */}
        <div className="flex items-center justify-between px-5 pt-4 pb-2">
          <div className="flex items-center gap-2">
            <span className="px-2 py-0.5 rounded bg-emerald-500/15 border border-emerald-500/30 text-emerald-300 font-mono text-[11px] font-bold">
              /login
            </span>
            <span className="text-xs text-slate-400">PFL Manager Portal</span>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="w-8 h-8 rounded-lg bg-white/5 hover:bg-white/10 text-slate-400 hover:text-white flex items-center justify-center transition"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Auth Header */}
        <div className="px-5 pb-4">
          <h3 className="text-xl sm:text-2xl font-black text-white tracking-tight">
            {activeTab === 'register' ? 'Create Your Free PFL Club' : 'Welcome Back, Gaffer'}
          </h3>
          <p className="text-xs sm:text-sm text-slate-400 mt-1">
            {activeTab === 'register'
              ? 'Draft your 15-man ZPSL squad under $100.0M and win weekly prizes.'
              : 'Sign in to manage transfers, captaincy, and live matchday points.'}
          </p>
        </div>

        {/* Primary Tabs: Create Account vs Sign In */}
        <div className="px-5">
          <div className="grid grid-cols-2 p-1 rounded-xl bg-[#060F0B] border border-emerald-900/60">
            <button
              type="button"
              onClick={() => {
                setActiveTab('register');
                setShowGooglePicker(false);
                setErrorMsg('');
              }}
              className={`py-2 rounded-lg text-xs sm:text-sm font-bold transition-all ${
                activeTab === 'register'
                  ? 'bg-emerald-500 text-slate-950 shadow-md'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              Create Account
            </button>
            <button
              type="button"
              onClick={() => {
                setActiveTab('login');
                setShowGooglePicker(false);
                setErrorMsg('');
              }}
              className={`py-2 rounded-lg text-xs sm:text-sm font-bold transition-all ${
                activeTab === 'login'
                  ? 'bg-emerald-500 text-slate-950 shadow-md'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              Sign In
            </button>
          </div>
        </div>

        <div className="p-5 space-y-4 max-h-[80vh] overflow-y-auto">
          {/* Google OAuth Button + Realistic Account Picker Simulation */}
          {!showGooglePicker ? (
            <button
              type="button"
              onClick={() => setShowGooglePicker(true)}
              disabled={loading}
              className="w-full py-2.5 px-4 rounded-xl bg-white hover:bg-slate-100 text-slate-900 font-bold text-sm flex items-center justify-center gap-3 shadow transition disabled:opacity-60"
            >
              <GoogleIcon />
              <span>
                {activeTab === 'register' ? 'Sign up with Google' : 'Continue with Google'}
              </span>
            </button>
          ) : (
            <div className="p-3 rounded-xl bg-white text-slate-900 shadow-lg space-y-2">
              <div className="flex items-center justify-between border-b border-slate-200 pb-2">
                <div className="flex items-center gap-2">
                  <GoogleIcon />
                  <span className="text-xs font-extrabold text-slate-800">
                    Choose a Google Account for PFL
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => setShowGooglePicker(false)}
                  className="text-xs font-bold text-slate-500 hover:text-slate-800"
                >
                  Cancel
                </button>
              </div>
              <div className="space-y-1.5">
                {googleDemoAccounts.map((acc) => (
                  <button
                    key={acc.email}
                    type="button"
                    onClick={() => handleGoogleAccountSelect(acc)}
                    className="w-full p-2 rounded-lg hover:bg-slate-100 flex items-center justify-between text-left transition"
                  >
                    <div className="flex items-center gap-2.5">
                      <div className="w-8 h-8 rounded-full bg-emerald-600 text-white font-black text-xs flex items-center justify-center">
                        {acc.name
                          .split(' ')
                          .map((n) => n[0])
                          .join('')}
                      </div>
                      <div>
                        <div className="text-xs font-bold text-slate-900">{acc.name}</div>
                        <div className="text-[11px] text-slate-500">{acc.email}</div>
                      </div>
                    </div>
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-emerald-100 text-emerald-800">
                      {acc.club}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Method Switcher: Email/Password vs Phone/WhatsApp OTP */}
          <div className="relative flex items-center py-1">
            <div className="flex-grow border-t border-emerald-900/60" />
            <span className="shrink mx-3 text-[11px] font-semibold uppercase tracking-wider text-slate-500">
              or continue with
            </span>
            <div className="flex-grow border-t border-emerald-900/60" />
          </div>

          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() => {
                setAuthMethod('email');
                setOtpSent(false);
                setErrorMsg('');
              }}
              className={`py-2 px-3 rounded-xl border text-xs font-bold flex items-center justify-center gap-2 transition ${
                authMethod === 'email'
                  ? 'bg-emerald-500/15 border-emerald-400 text-emerald-300'
                  : 'bg-[#07120D] border-emerald-900/60 text-slate-400 hover:text-white'
              }`}
            >
              <Mail className="w-3.5 h-3.5" />
              <span>Email & Password</span>
            </button>

            <button
              type="button"
              onClick={() => {
                setAuthMethod('phone');
                setErrorMsg('');
              }}
              className={`py-2 px-3 rounded-xl border text-xs font-bold flex items-center justify-center gap-2 transition ${
                authMethod === 'phone'
                  ? 'bg-emerald-500/15 border-emerald-400 text-emerald-300'
                  : 'bg-[#07120D] border-emerald-900/60 text-slate-400 hover:text-white'
              }`}
            >
              <MessageCircle className="w-3.5 h-3.5 text-emerald-400" />
              <span>WhatsApp / Phone</span>
            </button>
          </div>

          {/* Error Alert */}
          {errorMsg && (
            <div className="p-3 rounded-xl bg-red-500/15 border border-red-500/40 flex items-start gap-2 text-xs text-red-200">
              <AlertCircle className="w-4 h-4 text-red-400 shrink-0 mt-0.5" />
              <span>{errorMsg}</span>
            </div>
          )}

          {/* FORM 1: Email / Password */}
          {authMethod === 'email' && (
            <form onSubmit={handleEmailSubmit} className="space-y-3">
              {activeTab === 'register' && (
                <>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-1">
                        Manager Name
                      </label>
                      <input
                        type="text"
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        placeholder="e.g. Tatenda Ndlovu"
                        className="w-full px-3 py-2.5 rounded-xl bg-[#060F0B] border border-emerald-900/80 focus:border-emerald-400 text-sm text-white placeholder-slate-600 focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-1">
                        Fantasy Team Name
                      </label>
                      <input
                        type="text"
                        value={teamName}
                        onChange={(e) => setTeamName(e.target.value)}
                        placeholder="e.g. Rufaro Kings"
                        className="w-full px-3 py-2.5 rounded-xl bg-[#060F0B] border border-emerald-900/80 focus:border-emerald-400 text-sm text-white placeholder-slate-600 focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-1">
                      Favorite ZPSL Club
                    </label>
                    <select
                      value={favoriteClub}
                      onChange={(e) => setFavoriteClub(e.target.value)}
                      className="w-full px-3 py-2.5 rounded-xl bg-[#060F0B] border border-emerald-900/80 focus:border-emerald-400 text-sm text-white focus:outline-none"
                    >
                      {zpslClubs.map((club) => (
                        <option key={club} value={club} className="bg-[#0A1811] text-white">
                          {club}
                        </option>
                      ))}
                    </select>
                  </div>
                </>
              )}

              <div>
                <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-1">
                  Email Address
                </label>
                <div className="relative">
                  <Mail className="w-4 h-4 text-slate-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="manager@pflzimbabwe.co.zw"
                    className="w-full pl-10 pr-3 py-2.5 rounded-xl bg-[#060F0B] border border-emerald-900/80 focus:border-emerald-400 text-sm text-white placeholder-slate-600 focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between mb-1">
                  <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-400">
                    Password
                  </label>
                  {activeTab === 'login' && (
                    <button
                      type="button"
                      onClick={() => setErrorMsg('Password reset link sent if account exists.')}
                      className="text-[11px] font-semibold text-emerald-400 hover:underline"
                    >
                      Forgot password?
                    </button>
                  )}
                </div>
                <div className="relative">
                  <Lock className="w-4 h-4 text-slate-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type={showPassword ? 'text' : 'password'}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••"
                    className="w-full pl-10 pr-10 py-2.5 rounded-xl bg-[#060F0B] border border-emerald-900/80 focus:border-emerald-400 text-sm text-white placeholder-slate-600 focus:outline-none"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 hover:text-slate-300"
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full py-3 rounded-xl bg-gradient-to-r from-emerald-500 to-emerald-400 hover:from-emerald-400 hover:to-emerald-300 text-slate-950 font-black text-sm tracking-wide shadow-lg shadow-emerald-500/25 transition flex items-center justify-center gap-2 disabled:opacity-60"
              >
                {loading ? (
                  <RefreshCw className="w-4 h-4 animate-spin" />
                ) : (
                  <>
                    <span>
                      {activeTab === 'register'
                        ? 'Create Account & Pick Squad'
                        : 'Sign In to PFL'}
                    </span>
                    <ArrowRight className="w-4 h-4" />
                  </>
                )}
              </button>
            </form>
          )}

          {/* FORM 2: Phone / WhatsApp OTP */}
          {authMethod === 'phone' && !otpSent && (
            <form onSubmit={handleSendOtp} className="space-y-3.5">
              <div>
                <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-1.5">
                  Delivery Channel
                </label>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => setOtpChannel('whatsapp')}
                    className={`py-2 px-3 rounded-xl border text-xs font-bold flex items-center justify-center gap-2 transition ${
                      otpChannel === 'whatsapp'
                        ? 'bg-[#25D366]/15 border-[#25D366] text-[#4ADE80]'
                        : 'bg-[#060F0B] border-emerald-900/70 text-slate-400'
                    }`}
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>WhatsApp OTP</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setOtpChannel('sms')}
                    className={`py-2 px-3 rounded-xl border text-xs font-bold flex items-center justify-center gap-2 transition ${
                      otpChannel === 'sms'
                        ? 'bg-amber-400/15 border-amber-400 text-amber-300'
                        : 'bg-[#060F0B] border-emerald-900/70 text-slate-400'
                    }`}
                  >
                    <Smartphone className="w-4 h-4" />
                    <span>SMS OTP</span>
                  </button>
                </div>
              </div>

              {activeTab === 'register' && (
                <div>
                  <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-1">
                    Favorite ZPSL Club
                  </label>
                  <select
                    value={favoriteClub}
                    onChange={(e) => setFavoriteClub(e.target.value)}
                    className="w-full px-3 py-2.5 rounded-xl bg-[#060F0B] border border-emerald-900/80 focus:border-emerald-400 text-sm text-white focus:outline-none"
                  >
                    {zpslClubs.map((club) => (
                      <option key={club} value={club} className="bg-[#0A1811] text-white">
                        {club}
                      </option>
                    ))}
                  </select>
                </div>
              )}

              <div>
                <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-1">
                  Zimbabwe Mobile Number
                </label>
                <div className="flex rounded-xl overflow-hidden border border-emerald-900/80 focus-within:border-emerald-400 bg-[#060F0B]">
                  <div className="px-3 py-2.5 bg-emerald-950/60 border-r border-emerald-900/80 flex items-center gap-1.5 text-xs font-bold text-white shrink-0">
                    <span>🇿🇼</span>
                    <span>+263</span>
                  </div>
                  <input
                    type="tel"
                    value={phoneNumber}
                    onChange={(e) => setPhoneNumber(e.target.value)}
                    placeholder="77 212 3456"
                    className="w-full px-3 py-2.5 bg-transparent text-sm text-white placeholder-slate-600 focus:outline-none"
                  />
                </div>
                <p className="text-[11px] text-slate-500 mt-1">
                  Supports Econet (077/078), NetOne (071), and Telecel (073).
                </p>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full py-3 rounded-xl bg-gradient-to-r from-emerald-500 to-emerald-400 hover:from-emerald-400 hover:to-emerald-300 text-slate-950 font-black text-sm tracking-wide shadow-lg shadow-emerald-500/25 transition flex items-center justify-center gap-2"
              >
                {loading ? (
                  <RefreshCw className="w-4 h-4 animate-spin" />
                ) : (
                  <>
                    <span>
                      Send 6-Digit {otpChannel === 'whatsapp' ? 'WhatsApp' : 'SMS'} OTP
                    </span>
                    <ArrowRight className="w-4 h-4" />
                  </>
                )}
              </button>
            </form>
          )}

          {/* FORM 2B: 6-Digit OTP Verification Step */}
          {authMethod === 'phone' && otpSent && (
            <form onSubmit={handleVerifyOtp} className="space-y-4">
              <div className="p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-between">
                <div className="text-xs">
                  <span className="text-slate-300">Code sent via </span>
                  <strong className="text-emerald-300 uppercase">{otpChannel}</strong>
                  <div className="font-mono font-bold text-white mt-0.5">+263 {phoneNumber}</div>
                </div>
                <button
                  type="button"
                  onClick={() => setOtpSent(false)}
                  className="text-xs font-bold text-amber-400 hover:underline"
                >
                  Change
                </button>
              </div>

              <div>
                <div className="flex items-center justify-between mb-2">
                  <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-400">
                    Enter 6-Digit Verification Code
                  </label>
                  <button
                    type="button"
                    onClick={handleAutoFillDemoOtp}
                    className="text-[11px] font-bold text-amber-400 hover:text-amber-300 underline"
                  >
                    Demo Auto-Fill
                  </button>
                </div>
                <div className="grid grid-cols-6 gap-2">
                  {otpDigits.map((digit, idx) => (
                    <input
                      key={idx}
                      ref={(el) => (otpRefs.current[idx] = el)}
                      type="text"
                      inputMode="numeric"
                      maxLength={1}
                      value={digit}
                      onChange={(e) => handleOtpChange(idx, e.target.value)}
                      onKeyDown={(e) => handleOtpKeyDown(idx, e)}
                      className="w-full h-11 text-center text-lg font-black rounded-xl bg-[#060F0B] border border-emerald-800 focus:border-amber-400 text-white focus:outline-none"
                    />
                  ))}
                </div>
                <div className="flex items-center justify-between mt-2 text-[11px] text-slate-400">
                  <span>Tap Demo Auto-Fill or enter 6 digits</span>
                  {resendSeconds > 0 ? (
                    <span>Resend in {resendSeconds}s</span>
                  ) : (
                    <button
                      type="button"
                      onClick={() => setResendSeconds(30)}
                      className="text-emerald-400 font-bold hover:underline"
                    >
                      Resend Code
                    </button>
                  )}
                </div>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full py-3 rounded-xl bg-gradient-to-r from-amber-400 to-amber-500 hover:from-amber-300 hover:to-amber-400 text-slate-950 font-black text-sm tracking-wide shadow-lg transition flex items-center justify-center gap-2"
              >
                {loading ? (
                  <RefreshCw className="w-4 h-4 animate-spin" />
                ) : (
                  <>
                    <CheckCircle2 className="w-4 h-4" />
                    <span>Verify & Enter PFL</span>
                  </>
                )}
              </button>
            </form>
          )}

          {/* Footer Disclaimer */}
          <p className="text-[11px] text-center text-slate-500 leading-relaxed pt-1">
            100% Free to play. By continuing, you agree to the PFL Official Rules & Zimbabwe Fantasy Fair Play Policy.
          </p>
        </div>
      </div>
    </div>
  );
};

// --- Landing & Auth Page ---

export default function LandingAuth({
  initialAuthOpen = false,
  authenticatedUser: propAuthenticatedUser,
  onAuthenticated,
}) {
  const navigate = useNavigate();

  // Route & Auth Modal state
  const [currentRoute, setCurrentRoute] = useState('/');
  const [authModalOpen, setAuthModalOpen] = useState(initialAuthOpen);
  const [authInitialTab, setAuthInitialTab] = useState('register');
  const [localUser, setLocalUser] = useState(null);

  const authenticatedUser = propAuthenticatedUser ?? localUser;

  useEffect(() => {
    setAuthModalOpen(initialAuthOpen);
    if (initialAuthOpen) {
      setCurrentRoute('/login');
    }
  }, [initialAuthOpen]);

  // Wireframe / Ad Spec Overlay Toggle
  const [showWireframeSpec, setShowWireframeSpec] = useState(false);
  const [stickyBannerDismissed, setStickyBannerDismissed] = useState(false);

  // Prize Showcase Filter ('all' | 'weekly' | 'monthly' | 'season')
  const [prizeFilter, setPrizeFilter] = useState('all');

  // Live Gameweek 18 Countdown Timer State
  const [timeLeft, setTimeLeft] = useState({
    days: 2,
    hours: 14,
    minutes: 38,
    seconds: 45,
  });

  useEffect(() => {
    const interval = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev.seconds > 0) return { ...prev, seconds: prev.seconds - 1 };
        if (prev.minutes > 0) return { ...prev, minutes: prev.minutes - 1, seconds: 59 };
        if (prev.hours > 0) return { ...prev, hours: prev.hours - 1, minutes: 59, seconds: 59 };
        if (prev.days > 0) return { ...prev, days: prev.days - 1, hours: 23, minutes: 59, seconds: 59 };
        return prev;
      });
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  const openAuth = (tab = 'register') => {
    setAuthInitialTab(tab);
    setAuthModalOpen(true);
    setCurrentRoute('/login');
  };

  const closeAuth = () => {
    setAuthModalOpen(false);
    setCurrentRoute('/');
  };

  const handleAuthSuccess = (user) => {
    setLocalUser(user);
    if (onAuthenticated) onAuthenticated(user);
    setAuthModalOpen(false);
    setCurrentRoute('/my-team');
    navigate('/my-team');
  };

  const handleSignOut = () => {
    setLocalUser(null);
    if (onAuthenticated) onAuthenticated(null);
    setCurrentRoute('/');
  };

  const zpslFixtures = [
    { home: 'DYNAMOS FC', away: 'CAPS UNITED', venue: 'Rufaro Stadium', time: 'SUN 15:00' },
    { home: 'HIGHLANDERS', away: 'FC PLATINUM', venue: 'Barbourfields', time: 'SAT 15:00' },
    { home: 'SIMBA BHORA', away: 'NGEZI PLATINUM', venue: 'Wadzanai Stadium', time: 'SAT 15:00' },
    { home: 'CHICKEN INN', away: 'MANICA DIAMONDS', venue: 'Luveve Stadium', time: 'SUN 15:00' },
  ];

  const howItWorksSteps = [
    {
      step: '01',
      title: 'Pick 15-Man Squad',
      desc: 'Build your ZPSL dream team with a $100.0M budget. Select 11 starters & 4 bench subs (max 3 per club).',
      icon: Users,
      accent: 'text-emerald-400',
      badge: '$100M BUDGET',
    },
    {
      step: '02',
      title: 'Score Live ZPSL Points',
      desc: 'Earn real-time points from every ZPSL matchday for goals, assists, clean sheets, saves & bonus ratings.',
      icon: Zap,
      accent: 'text-amber-400',
      badge: 'LIVE MATCHDAY',
    },
    {
      step: '03',
      title: 'Win Weekly & Season Prizes',
      desc: 'Climb Gameweek, Monthly & Overall leaderboards to win EcoCash payouts, data bundles & VIP match tickets.',
      icon: Trophy,
      accent: 'text-emerald-400',
      badge: 'FREE ENTRY',
    },
  ];

  const prizeTiers = [
    {
      id: 'weekly',
      tierLabel: 'WEEKLY GAMEWEEK WINNER',
      cadence: 'Every Monday',
      sponsorName: 'EcoCash & Econet',
      sponsorTag: 'ECOCASH',
      sponsorColor: 'from-blue-600 to-sky-500',
      borderAccent: 'border-sky-500/40',
      headlinePrize: '$500 EcoCash + 50GB Data',
      subPrize: 'Top 10 managers each Gameweek win instant EcoCash cash & YoMix bundles',
      perks: [
        '1st Place: $500 Instant EcoCash Cash Transfer',
        '2nd–5th Place: $100 EcoCash + 20GB Data',
        '6th–10th Place: 10GB ZPSL Matchday Bundle',
      ],
      icon: Zap,
    },
    {
      id: 'monthly',
      tierLabel: 'MANAGER OF THE MONTH',
      cadence: 'Monthly Leaderboard',
      sponsorName: 'Castle Lager',
      sponsorTag: 'CASTLE LAGER',
      sponsorColor: 'from-amber-500 to-yellow-400',
      borderAccent: 'border-amber-400/50',
      featured: true,
      headlinePrize: 'VIP Hospitality + Official ZPSL Kit',
      subPrize: 'All-expenses VIP stadium hospitality + official ZPSL club jersey & Castle case',
      perks: [
        '2x VIP Hospitality Tickets to ZPSL Marquee Clash',
        'Official 2026 ZPSL Club Jersey & Castle Lager Case',
        'Monthly Manager Trophy Plaque Presentation',
      ],
      icon: Award,
    },
    {
      id: 'season',
      tierLabel: 'END-OF-SEASON CHAMPION',
      cadence: '2026 Grand Finale',
      sponsorName: 'FBC Bank & ZPSL Official',
      sponsorTag: 'FBC BANK',
      sponsorColor: 'from-emerald-500 to-teal-400',
      borderAccent: 'border-emerald-400/45',
      headlinePrize: '$5,000 Grand Purse + Trophy',
      subPrize: 'Crowned Zimbabwe’s #1 Fantasy Football Tactician at the ZPSL Awards Gala',
      perks: [
        '$5,000 Grand Champion Purse via FBC Bank',
        'Engraved PFL Gold Champions Trophy',
        'VIP Invitation to ZPSL Soccer Stars Banquet',
      ],
      icon: Trophy,
    },
  ];

  const filteredPrizes =
    prizeFilter === 'all' ? prizeTiers : prizeTiers.filter((item) => item.id === prizeFilter);

  return (
    <div
      data-route={currentRoute}
      className="min-h-screen bg-[#060E0A] text-white font-sans selection:bg-emerald-500 selection:text-slate-950 pb-16 md:pb-0"
    >
      {/* =====================================================================
          1. NAVIGATION BAR (Desktop 1440px & Mobile 375px Wireframe Compliant)
         ===================================================================== */}
      <header className="sticky top-0 z-30 bg-[#060E0A]/90 backdrop-blur-lg border-b border-emerald-900/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-3">
          {/* Left: PFL Logo */}
          <div onClick={() => setCurrentRoute('/')}>
            <PFLLogo />
          </div>

          {/* Center Navigation Links (Desktop) */}
          <nav className="hidden lg:flex items-center gap-7 text-sm font-semibold text-slate-300">
            <a href="#how-it-works" className="hover:text-emerald-400 transition">
              How It Works
            </a>
            <a href="#prizes" className="hover:text-emerald-400 transition">
              Prizes & Sponsors
            </a>
            <a href="#fixtures" className="hover:text-emerald-400 transition">
              GW 18 Fixtures
            </a>
            <button
              type="button"
              onClick={() => setShowWireframeSpec(!showWireframeSpec)}
              className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-bold border transition ${
                showWireframeSpec
                  ? 'bg-amber-400 text-slate-950 border-amber-300'
                  : 'bg-white/5 text-slate-300 border-white/10 hover:border-amber-400/50'
              }`}
            >
              <LayoutTemplate className="w-3.5 h-3.5" />
              <span>{showWireframeSpec ? 'Wireframe Specs: ON' : 'Ad / Wireframe Specs'}</span>
            </button>
          </nav>

          {/* Right: Auth State or [Sign In] [Play Free] Buttons */}
          {authenticatedUser ? (
            <div className="flex items-center gap-2.5">
              <div className="hidden sm:flex flex-col items-end">
                <div className="flex items-center gap-1.5">
                  <span className="px-1.5 py-0.5 rounded bg-amber-400/15 border border-amber-400/30 text-amber-300 text-[10px] font-black">
                    $100.0M
                  </span>
                  <span className="text-xs font-extrabold text-white">{authenticatedUser.team}</span>
                </div>
                <span className="text-[10px] text-emerald-400 font-semibold">
                  {authenticatedUser.name} • {authenticatedUser.favoriteClub || 'ZPSL'} ({authenticatedUser.method})
                </span>
              </div>
              <button
                type="button"
                onClick={handleSignOut}
                className="px-3 py-2 rounded-xl bg-white/5 hover:bg-red-500/20 border border-white/10 hover:border-red-500/40 text-xs font-bold text-slate-200 flex items-center gap-1.5 transition"
              >
                <LogOut className="w-3.5 h-3.5 text-red-400" />
                <span>Sign Out</span>
              </button>
            </div>
          ) : (
            <div className="flex items-center gap-2 sm:gap-3">
              {/* Mobile Wireframe Spec Quick Toggle */}
              <button
                type="button"
                onClick={() => setShowWireframeSpec(!showWireframeSpec)}
                title="Toggle Wireframe & Ad Dimensions"
                className={`lg:hidden p-2 rounded-lg border transition ${
                  showWireframeSpec
                    ? 'bg-amber-400 text-slate-950 border-amber-300'
                    : 'bg-white/5 text-slate-400 border-white/10'
                }`}
              >
                <LayoutTemplate className="w-4 h-4" />
              </button>

              {/* Sign In Button (Visible on both Mobile & Desktop per wireframe) */}
              <button
                type="button"
                onClick={() => openAuth('login')}
                className="px-3.5 sm:px-4 py-2 rounded-xl bg-white/5 hover:bg-white/10 border border-emerald-500/30 text-xs sm:text-sm font-bold text-white transition"
              >
                Sign In
              </button>

              {/* Primary Play Free CTA (Desktop navbar; Hero has 'Play Free Now' on mobile) */}
              <button
                type="button"
                onClick={() => openAuth('register')}
                className="hidden sm:inline-flex items-center gap-1.5 px-4 sm:px-5 py-2 rounded-xl bg-gradient-to-r from-emerald-500 to-emerald-400 hover:from-emerald-400 hover:to-emerald-300 text-slate-950 font-black text-xs sm:text-sm shadow-lg shadow-emerald-500/25 transition"
              >
                <span>Play Free</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          )}
        </div>
      </header>

      {/* Authenticated Manager Squad Dashboard Entry Banner */}
      {authenticatedUser && (
        <div className="bg-gradient-to-r from-[#0E2B1D] via-[#153D29] to-[#1D240E] border-b border-emerald-400/40 px-4 py-3">
          <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3">
            <div className="flex items-center gap-3 text-center sm:text-left">
              <div className="w-9 h-9 rounded-xl bg-emerald-500 text-slate-950 font-black flex items-center justify-center shrink-0 shadow">
                <Shield className="w-5 h-5" />
              </div>
              <div>
                <div className="text-xs sm:text-sm font-black text-white flex flex-wrap items-center justify-center sm:justify-start gap-2">
                  <span>Manager Club Ready: {authenticatedUser.team}</span>
                  <span className="px-2 py-0.5 rounded-full bg-amber-400 text-slate-950 text-[10px] font-black">
                    {authenticatedUser.favoriteClub || 'ZPSL Fan'}
                  </span>
                </div>
                <p className="text-[11px] text-emerald-200">
                  Your <strong>$100.0M</strong> transfer budget is unlocked for Gameweek 18. Draft 15 ZPSL stars before Sat 13:30 CAT!
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => navigate('/my-team')}
              className="px-4 py-2 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-black text-xs uppercase tracking-wider shadow transition shrink-0 flex items-center gap-1.5"
            >
              <span>Enter $100M Squad Builder</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* Mobile Top Banner Ad Slot (320x50) directly under Mobile Navbar */}
      <MobileTopBannerAd showWireframeSpec={showWireframeSpec} />

      {/* =====================================================================
          2. HERO SECTION (ZPSL Pitch Visual, Presenting Sponsor, Value Prop,
             Primary CTAs & Live Gameweek Countdown)
         ===================================================================== */}
      <section className="relative overflow-hidden border-b border-emerald-900/50">
        {/* Stadium Radial Spotlights & Turf Texture Background */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_rgba(16,185,129,0.18),_transparent_65%)] pointer-events-none" />
        <div className="absolute -top-24 right-1/4 w-96 h-96 bg-amber-400/10 rounded-full blur-3xl pointer-events-none" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-10 sm:pt-10 sm:pb-14 lg:pt-14 lg:pb-16">
          {/* HERO PRESENTING SPONSOR BADGE */}
          <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
            <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-gradient-to-r from-[#132C1E] via-[#1C2A12] to-[#132C1E] border border-amber-400/40 shadow-[0_0_25px_rgba(251,191,36,0.12)]">
              <span className="flex items-center justify-center w-5 h-5 rounded-full bg-amber-400 text-slate-950 font-black text-[10px]">
                ★
              </span>
              <span className="text-[11px] sm:text-xs font-bold tracking-wide text-slate-100">
                Play Free, Win Weekly — Sponsored by{' '}
                <strong className="text-amber-400 uppercase tracking-wider">Castle Lager</strong>
              </span>
            </div>

            <div className="hidden sm:flex items-center gap-2 text-xs text-slate-400">
              <span className="inline-block w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
              <span>
                <strong className="text-white">48,290+</strong> Zimbabwean Managers Active
              </span>
            </div>
          </div>

          {/* Main 2-Column Hero Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            {/* Left Column: Value Proposition, CTAs & GW Deadline Timer */}
            <div className="lg:col-span-6 space-y-6">
              <div className="space-y-3.5">
                <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-md bg-emerald-500/10 border border-emerald-500/25 text-emerald-300 text-[11px] font-extrabold uppercase tracking-widest">
                  <Tv className="w-3.5 h-3.5" />
                  <span>Official Zimbabwe Premier Soccer League Fantasy</span>
                </div>

                <h1 className="text-3xl sm:text-5xl lg:text-[54px] font-black tracking-tight text-white leading-[1.06]">
                  Rule the ZPSL.{' '}
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 via-emerald-300 to-amber-300">
                    Win Every Matchday.
                  </span>
                </h1>

                <p className="text-sm sm:text-base lg:text-lg text-slate-300 max-w-xl leading-relaxed">
                  Draft your 15-man squad from Dynamos, Highlanders, CAPS United, FC Platinum & all 18 ZPSL clubs. Score live matchday points from Rufaro to Barbourfields and win weekly EcoCash & VIP prizes—100% free.
                </p>
              </div>

              {/* Primary & Secondary CTAs */}
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                <button
                  type="button"
                  onClick={() => openAuth('register')}
                  className="px-6 py-4 rounded-xl bg-gradient-to-r from-emerald-500 via-emerald-400 to-amber-400 hover:brightness-105 text-slate-950 font-black text-sm sm:text-base tracking-wide shadow-[0_12px_30px_rgba(16,185,129,0.35)] transition transform hover:-translate-y-0.5 flex items-center justify-center gap-2"
                >
                  <span className="sm:hidden">Play Free Now</span>
                  <span className="hidden sm:inline">Start Picking Your Squad</span>
                  <ArrowRight className="w-5 h-5" />
                </button>

                <button
                  type="button"
                  onClick={() => openAuth('login')}
                  className="px-5 py-4 rounded-xl bg-[#0D1F16] hover:bg-[#132B1F] border border-emerald-500/30 text-white font-bold text-sm flex items-center justify-center gap-2 transition"
                >
                  <span>Already have a club?</span>
                  <span className="text-emerald-400 underline">Sign In</span>
                </button>
              </div>

              {/* LIVE GAMEWEEK COUNTDOWN TIMER CARD */}
              <div className="p-4 sm:p-5 rounded-2xl bg-[#0A1811]/95 border border-emerald-500/30 shadow-xl">
                <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                  <div className="flex items-center gap-2">
                    <span className="flex h-2.5 w-2.5 relative">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75" />
                      <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-amber-400" />
                    </span>
                    <span className="text-xs font-black uppercase tracking-wider text-amber-400">
                      GW 18 Transfer Deadline
                    </span>
                  </div>
                  <span className="text-[11px] font-semibold text-slate-400 flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5 text-emerald-400" />
                    Sat, 13:30 CAT (90m before kickoff)
                  </span>
                </div>

                {/* Countdown Boxes */}
                <div className="grid grid-cols-4 gap-2 sm:gap-3">
                  {[
                    { label: 'DAYS', value: String(timeLeft.days).padStart(2, '0') },
                    { label: 'HRS', value: String(timeLeft.hours).padStart(2, '0') },
                    { label: 'MIN', value: String(timeLeft.minutes).padStart(2, '0') },
                    { label: 'SEC', value: String(timeLeft.seconds).padStart(2, '0'), highlight: true },
                  ].map((unit) => (
                    <div
                      key={unit.label}
                      className={`py-2.5 px-2 rounded-xl border text-center ${
                        unit.highlight
                          ? 'bg-amber-400/10 border-amber-400/40'
                          : 'bg-[#060F0B] border-emerald-900/70'
                      }`}
                    >
                      <div
                        className={`text-xl sm:text-2xl font-black font-mono tracking-tight ${
                          unit.highlight ? 'text-amber-400' : 'text-white'
                        }`}
                      >
                        {unit.value}
                      </div>
                      <div className="text-[9px] sm:text-[10px] font-bold tracking-widest text-slate-400 mt-0.5">
                        {unit.label}
                      </div>
                    </div>
                  ))}
                </div>

                {/* Marquee Fixture Strip inside Countdown Card */}
                <div
                  id="fixtures"
                  className="mt-3.5 pt-3 border-t border-emerald-900/60 flex items-center justify-between gap-2 text-[11px]"
                >
                  <span className="px-2 py-0.5 rounded bg-emerald-500/15 text-emerald-300 font-bold shrink-0">
                    HARARE DERBY
                  </span>
                  <span className="text-slate-200 font-bold truncate">
                    Dynamos FC vs CAPS United • Rufaro Stadium
                  </span>
                  <span className="text-amber-400 font-mono font-bold shrink-0">2x CAPTAIN</span>
                </div>
              </div>
            </div>

            {/* Right Column: ZPSL Stadium Pitch Artwork */}
            <div className="lg:col-span-6">
              <PitchBoard />
            </div>
          </div>

          {/* =====================================================================
              3. HOW IT WORKS STRIP (1. Squad | 2. Live Pts | 3. Win)
             ===================================================================== */}
          <div
            id="how-it-works"
            className="mt-10 sm:mt-14 pt-8 border-t border-emerald-900/60"
          >
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-5">
              <div className="flex items-center gap-2">
                <span className="w-1.5 h-5 rounded-full bg-amber-400" />
                <h2 className="text-sm sm:text-base font-black uppercase tracking-wider text-white">
                  How PFL Works
                </h2>
              </div>
              <p className="text-xs text-slate-400">
                Three simple steps to ZPSL Fantasy glory — zero entry fees
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {howItWorksSteps.map((item) => {
                const IconComponent = item.icon;
                return (
                  <div
                    key={item.step}
                    className="group relative p-5 rounded-2xl bg-[#0A1811] hover:bg-[#0D1F16] border border-emerald-900/70 hover:border-emerald-500/40 transition-all"
                  >
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center gap-2.5">
                        <span className="w-8 h-8 rounded-lg bg-emerald-500/15 border border-emerald-500/30 flex items-center justify-center font-black text-xs text-emerald-300">
                          {item.step}
                        </span>
                        <span className="text-[10px] font-extrabold uppercase tracking-widest px-2 py-0.5 rounded bg-white/5 text-slate-300">
                          {item.badge}
                        </span>
                      </div>
                      <IconComponent className={`w-5 h-5 ${item.accent}`} />
                    </div>
                    <h3 className="text-base sm:text-lg font-black text-white group-hover:text-emerald-300 transition-colors">
                      {item.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-400 mt-1.5 leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          4. PRIZE SHOWCASE & SPONSOR CARDS
             (Desktop: 3-column grid; Mobile: Card 1 -> 300x250 MPU Ad -> Cards 2-3)
         ===================================================================== */}
      <section id="prizes" className="py-12 sm:py-16 bg-[#07110C]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Section Header + Tier Filter Pills */}
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
            <div>
              <div className="inline-flex items-center gap-1.5 text-amber-400 text-xs font-black uppercase tracking-widest mb-1.5">
                <Trophy className="w-4 h-4" />
                <span>Official ZPSL Fantasy Rewards</span>
              </div>
              <h2 className="text-2xl sm:text-4xl font-black text-white tracking-tight">
                Weekly, Monthly & Season Prizes
              </h2>
              <p className="text-xs sm:text-sm text-slate-400 mt-1 max-w-2xl">
                Backed by Zimbabwe’s leading brands. Every Gameweek gives you a fresh shot at instant EcoCash, data bundles, and VIP matchday experiences.
              </p>
            </div>

            {/* Interactive Reward Cadence Tabs */}
            <div className="inline-flex p-1 rounded-xl bg-[#0B1912] border border-emerald-900/70 self-start">
              {[
                { id: 'all', label: 'All Tiers' },
                { id: 'weekly', label: 'Weekly' },
                { id: 'monthly', label: 'Monthly' },
                { id: 'season', label: 'Season' },
              ].map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setPrizeFilter(tab.id)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold transition ${
                    prizeFilter === tab.id
                      ? 'bg-amber-400 text-slate-950 shadow'
                      : 'text-slate-400 hover:text-white'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          {/* Prize Cards Grid (with Mobile 300x250 MPU injected after Card 1 per wireframe) */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {filteredPrizes.map((card, index) => {
              const CardIcon = card.icon;
              return (
                <React.Fragment key={card.id}>
                  <div
                    className={`relative flex flex-col justify-between rounded-2xl bg-[#0B1912] border ${card.borderAccent} p-6 shadow-xl transition-transform duration-300 hover:-translate-y-1 ${
                      card.featured ? 'ring-2 ring-amber-400/30' : ''
                    }`}
                  >
                    {/* Top Gradient Accent Bar */}
                    <div
                      className={`absolute top-0 inset-x-0 h-1.5 rounded-t-2xl bg-gradient-to-r ${card.sponsorColor}`}
                    />

                    <div>
                      {/* Sponsor Header Pill */}
                      <div className="flex items-center justify-between gap-2 mb-4 pt-1">
                        <span className="text-[10px] font-black uppercase tracking-wider px-2.5 py-1 rounded-md bg-white/5 text-slate-300 border border-white/10">
                          {card.tierLabel}
                        </span>
                        <span
                          className={`text-[10px] font-black uppercase tracking-wider px-2.5 py-1 rounded-full bg-gradient-to-r ${card.sponsorColor} text-slate-950 shadow`}
                        >
                          {card.sponsorTag}
                        </span>
                      </div>

                      {/* Prize Headline */}
                      <div className="flex items-start gap-3 mb-3">
                        <div className="w-11 h-11 rounded-xl bg-emerald-500/10 border border-emerald-500/25 flex items-center justify-center shrink-0">
                          <CardIcon className="w-6 h-6 text-amber-400" />
                        </div>
                        <div>
                          <div className="text-[11px] font-bold text-emerald-400 uppercase tracking-wide">
                            {card.cadence} • Sponsored by {card.sponsorName}
                          </div>
                          <h3 className="text-xl font-black text-white leading-tight mt-0.5">
                            {card.headlinePrize}
                          </h3>
                        </div>
                      </div>

                      <p className="text-xs text-slate-300 leading-relaxed mb-4">
                        {card.subPrize}
                      </p>

                      {/* Breakdown List */}
                      <ul className="space-y-2 border-t border-emerald-900/60 pt-4 mb-6">
                        {card.perks.map((perk, idx) => (
                          <li key={idx} className="flex items-start gap-2 text-xs text-slate-300">
                            <Check className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                            <span>{perk}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <button
                      type="button"
                      onClick={() => openAuth('register')}
                      className="w-full py-2.5 px-4 rounded-xl bg-white/5 hover:bg-emerald-500 hover:text-slate-950 border border-emerald-500/30 text-xs font-extrabold text-white transition flex items-center justify-center gap-1.5"
                    >
                      <span>Join {card.sponsorTag} League</span>
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>

                  {/* Mobile Wireframe Placement: [AD: 300x250 MPU] directly after Sponsor Card 1 */}
                  {index === 0 && <MobileMPUAdSlot showWireframeSpec={showWireframeSpec} />}
                </React.Fragment>
              );
            })}
          </div>

          {/* Upcoming GW 18 Fixtures Mini Strip */}
          <div className="mt-10 p-4 sm:p-5 rounded-2xl bg-[#0A1710] border border-emerald-900/60">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2">
                <Calendar className="w-4 h-4 text-emerald-400" />
                <span className="text-xs font-black uppercase tracking-wider text-white">
                  Gameweek 18 Key ZPSL Fixtures
                </span>
              </div>
              <span className="text-[11px] text-slate-400">All times CAT</span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
              {zpslFixtures.map((fix, i) => (
                <div
                  key={i}
                  className="p-3 rounded-xl bg-[#060E0A] border border-emerald-900/50 flex flex-col justify-between"
                >
                  <div className="flex items-center justify-between text-[10px] font-bold text-amber-400 mb-1.5">
                    <span>{fix.time}</span>
                    <span className="text-slate-400 flex items-center gap-1">
                      <MapPin className="w-3 h-3" />
                      {fix.venue}
                    </span>
                  </div>
                  <div className="text-xs font-extrabold text-white flex items-center justify-between">
                    <span>{fix.home}</span>
                    <span className="text-slate-500 text-[10px] px-1.5">VS</span>
                    <span>{fix.away}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          5. DESKTOP FOOTER LEADERBOARD AD (728x90) & SITE FOOTER
         ===================================================================== */}
      <DesktopLeaderboardAd showWireframeSpec={showWireframeSpec} />

      <footer className="bg-[#050B08] border-t border-emerald-900/50 py-8 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <PFLLogo compact />
            <span className="text-xs text-slate-500">
              © 2026 Premier Fantasy League Zimbabwe. Not affiliated with FIFA.
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-4 text-xs text-slate-400">
            <button
              type="button"
              onClick={() => openAuth('login')}
              className="hover:text-emerald-400 transition"
            >
              Manager Sign In (/login)
            </button>
            <button
              type="button"
              onClick={() => openAuth('register')}
              className="hover:text-emerald-400 transition"
            >
              Create Account
            </button>
            <button
              type="button"
              onClick={() => setShowWireframeSpec(!showWireframeSpec)}
              className="text-amber-400/90 hover:text-amber-300 font-semibold transition"
            >
              {showWireframeSpec ? 'Hide Wireframe Slots' : 'Show Wireframe Slots'}
            </button>
          </div>
        </div>
      </footer>

      {/* Mobile Sticky Anchor Ad Banner (320x50) */}
      <MobileStickyAnchorAd
        showWireframeSpec={showWireframeSpec}
        dismissed={stickyBannerDismissed}
        onDismiss={() => setStickyBannerDismissed(true)}
      />

      {/* Interactive Tabbed Auth Modal (/login) */}
      <AuthModal
        isOpen={authModalOpen}
        initialTab={authInitialTab}
        onClose={closeAuth}
        onAuthSuccess={handleAuthSuccess}
      />
    </div>
  );
}
