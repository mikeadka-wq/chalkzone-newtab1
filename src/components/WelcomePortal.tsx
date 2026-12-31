import { useEffect, useState } from 'react';
import { chalkAudio } from '../utils/chalkAudio';

interface WelcomePortalProps {
  onComplete: () => void;
  onPortalBurst: (x: number, y: number, radius: number, color?: string) => void;
}

export function WelcomePortal({ onComplete, onPortalBurst }: WelcomePortalProps) {
  const [phase, setPhase] = useState<'drawing' | 'welcome' | 'exiting'>('drawing');

  useEffect(() => {
    const prefersReduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      const quick = window.setTimeout(onComplete, 450);
      return () => window.clearTimeout(quick);
    }

    const cx = window.innerWidth * 0.5;
    const cy = window.innerHeight * 0.5;

    const tBurst1 = window.setTimeout(() => {
      onPortalBurst(cx, cy, Math.min(window.innerWidth, window.innerHeight) * 0.27, '#38bdf8');
      chalkAudio.playPortalChime();
    }, 320);

    const tWelcome = window.setTimeout(() => {
      setPhase('welcome');
      onPortalBurst(cx, cy, Math.min(window.innerWidth, window.innerHeight) * 0.22, '#f5f2ea');
    }, 1150);

    const tExit = window.setTimeout(() => {
      setPhase('exiting');
      onPortalBurst(cx, cy, Math.min(window.innerWidth, window.innerHeight) * 0.34, '#38bdf8');
    }, 2850);

    const tDone = window.setTimeout(() => {
      onComplete();
    }, 3620);

    return () => {
      window.clearTimeout(tBurst1);
      window.clearTimeout(tWelcome);
      window.clearTimeout(tExit);
      window.clearTimeout(tDone);
    };
  }, [onComplete, onPortalBurst]);

  const handleSkip = () => {
    if (phase === 'exiting') return;
    setPhase('exiting');
    onPortalBurst(
      window.innerWidth * 0.5,
      window.innerHeight * 0.5,
      Math.min(window.innerWidth, window.innerHeight) * 0.3,
      '#38bdf8'
    );
    window.setTimeout(onComplete, 520);
  };

  return (
    <div
      onClick={handleSkip}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') handleSkip();
      }}
      aria-label="Klik untuk langsung masuk ke papan tulis ChalkZone"
      className={`fixed inset-0 z-50 flex items-center justify-center chalkboard-surface cursor-pointer select-none overflow-hidden transition-opacity duration-500 ${
        phase === 'exiting' ? 'pointer-events-none' : 'opacity-100'
      }`}
    >
      <div className="chalk-grain fixed inset-0 pointer-events-none" />

      {/* Expanding Magic Chalk Portal */}
      <div
        className={`relative flex items-center justify-center w-[min(86vw,560px)] h-[min(86vw,560px)] ${
          phase === 'exiting' ? 'animate-portal-exit' : ''
        }`}
      >
        {/* Outer rotating chalk aura */}
        <div
          className="absolute inset-0 rounded-full animate-portal-aura"
          style={{
            background:
              'radial-gradient(circle, rgba(56,189,248,0.22) 0%, rgba(56,189,248,0.08) 44%, transparent 70%)',
          }}
        />

        {/* Hand-drawn SVG Magic Ring */}
        <svg viewBox="0 0 420 420" className="absolute inset-0 w-full h-full chalk-stroke-filter">
          <defs>
            <radialGradient id="portalInnerVoid" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#0a1f2e" stopOpacity="0.95" />
              <stop offset="68%" stopColor="#0c1519" stopOpacity="0.88" />
              <stop offset="100%" stopColor="#121716" stopOpacity="0.2" />
            </radialGradient>
          </defs>

          <circle cx="210" cy="210" r="168" fill="url(#portalInnerVoid)" />

          {/* Main glowing blue chalk ring being drawn */}
          <circle
            cx="210"
            cy="210"
            r="176"
            fill="none"
            stroke="#38bdf8"
            strokeWidth="8"
            strokeLinecap="round"
            className="animate-portal-draw"
          />

          {/* Secondary sketchy chalk rings */}
          <g className="animate-portal-spin" style={{ transformOrigin: '210px 210px' }}>
            <circle
              cx="210"
              cy="210"
              r="186"
              fill="none"
              stroke="#7dd3fc"
              strokeWidth="2.8"
              strokeDasharray="18 14 42 16 8 18"
              strokeLinecap="round"
              opacity="0.72"
            />
          </g>
          <g className="animate-portal-spin-reverse" style={{ transformOrigin: '210px 210px' }}>
            <circle
              cx="210"
              cy="210"
              r="160"
              fill="none"
              stroke="#f5f2ea"
              strokeWidth="2.6"
              strokeDasharray="36 22 10 24"
              strokeLinecap="round"
              opacity="0.65"
            />
          </g>

          {/* Little chalk stars around ring */}
          <path d="M58 122l5 12 12 5-12 5-5 12-5-12-12-5 12-5z" fill="#fde047" opacity="0.9" />
          <path d="M358 292l4 10 10 4-10 4-4 10-4-10-10-4 10-4z" fill="#7dd3fc" opacity="0.9" />
          <path d="M342 102l3 8 8 3-8 3-3 8-3-8-8-3 8-3z" fill="#f5f2ea" opacity="0.85" />
          <path d="M74 304l3 7 7 3-7 3-3 7-3-7-7-3 7-3z" fill="#fb7185" opacity="0.8" />
        </svg>

        {/* Center Welcome Typography & Waving Chalk Figure */}
        <div className="relative z-10 flex flex-col items-center text-center px-6">
          {/* Playful mini chalk character silhouette waving */}
          <svg
            viewBox="0 0 120 96"
            className="w-24 h-20 mb-2 chalk-stroke-filter animate-character-float"
            aria-hidden="true"
          >
            {/* Waving hand */}
            <path
              d="M36 62C22 50 18 38 14 26"
              fill="none"
              stroke="#f5f2ea"
              strokeWidth="5"
              strokeLinecap="round"
              className="animate-wave-arm"
              style={{ transformOrigin: '36px 62px' }}
            />
            <circle cx="14" cy="24" r="5" fill="#f5f2ea" />
            {/* Magic chalk held in right hand */}
            <path d="M84 62l16-18" stroke="#f5f2ea" strokeWidth="5" strokeLinecap="round" />
            <rect
              x="95"
              y="26"
              width="8"
              height="24"
              rx="2.5"
              transform="rotate(32 99 38)"
              fill="#38bdf8"
              stroke="#f5f2ea"
              strokeWidth="2"
            />
            {/* Body */}
            <path d="M38 60h44l-4 30H42z" fill="#182730" stroke="#38bdf8" strokeWidth="3.5" strokeLinejoin="round" />
            {/* Head */}
            <circle cx="60" cy="36" r="21" fill="#121716" stroke="#f5f2ea" strokeWidth="4" />
            <path d="M46 19c4-9 11-11 16-4 5-6 12-4 13 6" fill="none" stroke="#38bdf8" strokeWidth="3.5" strokeLinecap="round" />
            {/* Happy eyes & grin */}
            <circle cx="52" cy="34" r="3" fill="#f5f2ea" />
            <circle cx="68" cy="34" r="3" fill="#f5f2ea" />
            <path d="M51 44c4 6 14 6 18 0" fill="none" stroke="#f5f2ea" strokeWidth="3" strokeLinecap="round" />
            <circle cx="46" cy="40" r="3.2" fill="#fb7185" opacity="0.55" />
            <circle cx="74" cy="40" r="3.2" fill="#fb7185" opacity="0.55" />
          </svg>

          <p
            className={`font-chalk text-lg sm:text-xl tracking-wide text-[#c7c3b8] transition-all duration-500 ${
              phase === 'drawing' ? 'opacity-0 translate-y-2' : 'opacity-100 translate-y-0'
            }`}
          >
            Selamat datang di
          </p>

          <h1
            className="font-display text-5xl sm:text-6xl font-bold leading-none tracking-tight text-[#f5f2ea] chalk-text-magic mt-1"
            style={{ textWrap: 'balance' }}
          >
            {'Chalk Zone'.split('').map((ch, i) => (
              <span
                key={`${ch}-${i}`}
                className="inline-block animate-letter-pop"
                style={{
                  animationDelay: `${0.38 + i * 0.06}s`,
                  color: i >= 5 ? '#7dd3fc' : '#f5f2ea',
                }}
              >
                {ch === ' ' ? '\u00A0' : ch}
              </span>
            ))}
          </h1>

          <p
            className={`mt-4 text-sm sm:text-base text-[#c7c3b8]/90 max-w-xs transition-all duration-500 ${
              phase === 'welcome' ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-2'
            }`}
          >
            Ketik nama logo seperti yt, fb, ig, atau kata bebas untuk menggambar dengan kapur ajaib.
          </p>
        </div>
      </div>

      {/* Subtle click-to-skip hint at bottom */}
      <span className="fixed bottom-6 text-sm text-[#c7c3b8]/65 tracking-wide">
        Klik di mana saja untuk langsung menulis
      </span>
    </div>
  );
}
