import { useEffect, useState } from 'react';
import { ExternalLink } from 'lucide-react';
import type { CharacterMood, CustomDoodleInfo, LogoEntry } from '../data/logos';
import { CustomDoodleIcon, LogoArtwork } from './LogoArtwork';
import { chalkAudio } from '../utils/chalkAudio';

interface ChalkCharacterProps {
  matchedLogo: LogoEntry | null;
  customDoodle: CustomDoodleInfo;
  summonKey: number;
  onJumpBurst: (x: number, y: number, color: string) => void;
  minimal?: boolean;
  isWalking?: boolean;
}

export function ChalkCharacter({
  matchedLogo,
  customDoodle,
  summonKey,
  onJumpBurst,
  minimal = false,
  isWalking = false,
}: ChalkCharacterProps) {
  const [jumping, setJumping] = useState(false);

  const accentColor = matchedLogo ? matchedLogo.accentColor : customDoodle.color;
  const glowColor = matchedLogo ? matchedLogo.glowColor : customDoodle.glow;
  const displayTitle = matchedLogo ? matchedLogo.name : customDoodle.label;
  const displayTagline = matchedLogo ? matchedLogo.tagline : customDoodle.tagline;
  const mood: CharacterMood = matchedLogo ? matchedLogo.mood : customDoodle.mood;

  useEffect(() => {
    setJumping(false);
  }, [summonKey]);

  const handleCharacterClick = (e: React.MouseEvent<HTMLDivElement>) => {
    e.stopPropagation();
    setJumping(false);
    // Retrigger animation on next tick
    window.requestAnimationFrame(() => {
      setJumping(true);
    });
    chalkAudio.playCharacterBoing();
    const rect = e.currentTarget.getBoundingClientRect();
    onJumpBurst(rect.left + rect.width * 0.5, rect.top + rect.height * 0.36, accentColor);
    window.setTimeout(() => setJumping(false), 680);
  };

  const targetUrl =
    matchedLogo?.url ||
    (/^https?:\/\//i.test(displayTitle)
      ? displayTitle
      : /^[a-z0-9-]+(\.[a-z0-9-]+)+([/?#].*)?$/i.test(displayTitle.trim())
        ? `https://${displayTitle.trim()}`
        : `https://www.google.com/search?q=${encodeURIComponent(displayTitle)}`);

  // Dynamic font size so longer unlimited text fits cleanly inside the signboard
  const boardText = displayTitle;

  return (
    <div className="relative flex flex-col items-center justify-center w-full max-w-[460px] mx-auto select-none">
      {/* Swirling Portal Backdrop directly behind the character */}
      <div
        className="relative flex items-end justify-center w-full aspect-[1/1.08] max-w-[400px] cursor-pointer group focus:outline-none focus-visible:ring-2 focus-visible:ring-[#38bdf8] rounded-full"
        onClick={handleCharacterClick}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            const rect = e.currentTarget.getBoundingClientRect();
            setJumping(true);
            chalkAudio.playCharacterBoing();
            onJumpBurst(rect.left + rect.width * 0.5, rect.top + rect.height * 0.36, accentColor);
            window.setTimeout(() => setJumping(false), 680);
          }
        }}
        aria-label={`Karakter ChalkZone memegang ${displayTitle}. Klik karakter untuk melompat atau klik logo untuk membuka.`}
      >
        {/* Dynamic glow aura tinted by the active logo */}
        <div
          className="absolute inset-[10%] rounded-full animate-portal-aura transition-colors duration-500 pointer-events-none"
          style={{
            background: `radial-gradient(circle, ${glowColor} 0%, rgba(56,189,248,0.12) 45%, transparent 72%)`,
            filter: 'blur(12px)',
          }}
        />

        {/* ChalkZone Spinning Ring Portal */}
        <svg
          viewBox="0 0 360 360"
          className="absolute inset-[4%] w-[92%] h-[92%] pointer-events-none chalk-stroke-filter"
          aria-hidden="true"
        >
          <g className="animate-portal-spin" style={{ transformOrigin: '180px 180px' }}>
            <circle
              cx="180"
              cy="180"
              r="146"
              fill="none"
              stroke={accentColor}
              strokeWidth="4"
              strokeDasharray="34 18 12 22 46 16"
              strokeLinecap="round"
              opacity="0.72"
            />
          </g>
          <g className="animate-portal-spin-reverse" style={{ transformOrigin: '180px 180px' }}>
            <circle
              cx="180"
              cy="180"
              r="160"
              fill="none"
              stroke="#f5f2ea"
              strokeWidth="2.2"
              strokeDasharray="16 20 8 28"
              strokeLinecap="round"
              opacity="0.45"
            />
          </g>
          {/* Floating doodle sparkles */}
          <path d="M52 98l4 10 10 4-10 4-4 10-4-10-10-4 10-4z" fill="#fde047" opacity="0.88" />
          <path d="M308 112l3.5 8 8 3.5-8 3.5-3.5 8-3.5-8-8-3.5 8-3.5z" fill={accentColor} opacity="0.92" />
          <path d="M300 264l3 7 7 3-7 3-3 7-3-7-7-3 7-3z" fill="#f5f2ea" opacity="0.78" />
        </svg>

        {/* Animated Character + Signboard held high */}
        <div
          key={summonKey}
          className={`relative z-10 w-full h-full flex items-end justify-center animate-character-enter ${
            jumping
              ? 'animate-character-jump'
              : isWalking
                ? 'animate-walk-bob'
                : 'animate-character-float'
          }`}
        >
          {/* Clickable Logo Signboard positioned cleanly in the character's raised hands */}
          <div className="absolute top-[1%] left-1/2 -translate-x-1/2 z-20 animate-placard-sway w-[56%] max-w-[168px]">
            <a
              href={targetUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) => {
                e.stopPropagation();
                chalkAudio.playPortalChime();
                const rect = e.currentTarget.getBoundingClientRect();
                onJumpBurst(rect.left + rect.width * 0.5, rect.top + rect.height * 0.5, accentColor);
              }}
              aria-label={matchedLogo ? `Buka ${matchedLogo.name}` : `Cari ${displayTitle} di Google`}
              title={matchedLogo ? `Klik untuk membuka ${matchedLogo.name}` : `Klik untuk mencari "${displayTitle}" di Google`}
              className="relative flex flex-col items-center justify-center w-full aspect-[1.22/1] px-2.5 py-2 rounded-2xl bg-[#111817]/95 transition-transform duration-200 hover:scale-[1.07] active:scale-[0.97] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#f5f2ea] cursor-pointer overflow-hidden"
              style={{
                border: `3px solid ${matchedLogo ? accentColor : '#7dd3fc'}`,
                boxShadow: `0 0 24px ${glowColor}, 0 10px 20px rgba(0, 0, 0, 0.52), inset 0 0 14px rgba(255,255,255,0.06)`,
              }}
            >
              <span className="absolute top-1.5 left-1.5 w-1.5 h-1.5 rounded-full bg-[#f5f2ea]/55" />
              <span className="absolute top-1.5 right-1.5 w-1.5 h-1.5 rounded-full bg-[#f5f2ea]/55" />

              {matchedLogo ? (
                <>
                  <div className="mb-0.5 drop-shadow-[0_3px_10px_rgba(0,0,0,0.45)]">
                    <LogoArtwork logoId={matchedLogo.id} className="w-[46px] h-[46px] sm:w-[52px] sm:h-[52px]" />
                  </div>
                  <span
                    className="font-display text-sm sm:text-base leading-none font-bold tracking-wide text-[#f5f2ea] whitespace-nowrap truncate max-w-full"
                    style={{ textShadow: `0 0 10px ${glowColor}` }}
                  >
                    {matchedLogo.name}
                  </span>
                </>
              ) : (
                <>
                  <div className="mb-0.5 shrink-0">
                    <CustomDoodleIcon icon={customDoodle.icon} color={customDoodle.color} className="w-8 h-8 sm:w-9 sm:h-9" />
                  </div>
                  <span
                    className={`font-display ${
                      boardText.length > 26
                        ? 'text-xs leading-tight'
                        : 'text-sm sm:text-base leading-tight'
                    } font-bold text-[#f5f2ea] text-center break-words line-clamp-2 max-w-full`}
                    style={{ textShadow: `0 0 8px ${customDoodle.glow}` }}
                  >
                    {boardText}
                  </span>
                </>
              )}
            </a>
          </div>

          {/* Hand-drawn ChalkZone Character SVG reaching up to hold the signboard */}
          <svg
            viewBox="0 0 360 390"
            className="w-full h-full chalk-stroke-filter overflow-visible"
            aria-hidden="true"
          >
            {/* Floor chalk shadow ellipse */}
            <ellipse cx="180" cy="370" rx="68" ry="11" fill="rgba(0,0,0,0.48)" />
            <ellipse
              cx="180"
              cy="370"
              rx="86"
              ry="14"
              fill="none"
              stroke={accentColor}
              strokeWidth="2.5"
              strokeDasharray="10 10"
              opacity="0.65"
            />

            {/* Scarf / Cape fluttering behind neck */}
            <path
              d="M168 242c-26 10-48 4-62-12 6 22 26 36 58 28z"
              fill={accentColor}
              stroke="#f5f2ea"
              strokeWidth="2.8"
              strokeLinejoin="round"
              opacity="0.88"
              className="animate-scarf"
              style={{ transformOrigin: '168px 242px' }}
            />

            {/* Left leg (animated step when walking) */}
            <g className={isWalking ? 'animate-walk-leg-left' : ''}>
              <path d="M162 318l-14 42" stroke="#f5f2ea" strokeWidth="8" strokeLinecap="round" />
              <path d="M148 360c-10 0-20 4-22 9 10 3 22 2 28-3z" fill="#f5f2ea" stroke="#f5f2ea" strokeWidth="2" />
            </g>

            {/* Right leg (animated step when walking) */}
            <g className={isWalking ? 'animate-walk-leg-right' : ''}>
              <path d="M198 318l16 42" stroke="#f5f2ea" strokeWidth="8" strokeLinecap="round" />
              <path d="M214 360c10 0 20 4 22 9-10 3-22 2-28-3z" fill="#f5f2ea" stroke="#f5f2ea" strokeWidth="2" />
            </g>

            {/* Body (stylish chalk tunic) */}
            <path
              d="M146 246h68l10 74h-88z"
              fill="#192830"
              stroke="#f5f2ea"
              strokeWidth="4.2"
              strokeLinejoin="round"
            />
            <path d="M150 248c14 14 46 14 60 0" fill="none" stroke={accentColor} strokeWidth="5" strokeLinecap="round" />
            <path d="M190 278l3 7 7 1-5 5 1 7-6-4-6 4 1-7-5-5 7-1z" fill="#fde047" />

            {/* Left arm reaching up firmly to hold the bottom-left edge of the placard */}
            <path
              d="M148 256C106 244 88 202 100 144"
              fill="none"
              stroke="#f5f2ea"
              strokeWidth="8.5"
              strokeLinecap="round"
            />
            <circle cx="101" cy="144" r="10.5" fill="#f5f2ea" stroke="#121716" strokeWidth="2.5" />
            <path d="M95 141h12M96 146h10" stroke="#121716" strokeWidth="2" strokeLinecap="round" />

            {/* Right arm reaching up firmly to hold the bottom-right edge of the placard */}
            <path
              d="M212 256C254 244 272 202 260 144"
              fill="none"
              stroke="#f5f2ea"
              strokeWidth="8.5"
              strokeLinecap="round"
            />
            <circle cx="259" cy="144" r="10.5" fill="#f5f2ea" stroke="#121716" strokeWidth="2.5" />
            <path d="M253 141h12M254 146h10" stroke="#121716" strokeWidth="2" strokeLinecap="round" />

            {/* Character head positioned clearly below the held placard */}
            <circle cx="180" cy="214" r="34" fill="#131b1a" stroke="#f5f2ea" strokeWidth="4.6" />

            {/* Playful spiky chalk hair tuft */}
            <path
              d="M150 198c-6-10-1-18 10-14-1-11 10-18 19-9 8-12 22-8 23 5 10-2 16 7 10 17"
              fill="#131b1a"
              stroke="#38bdf8"
              strokeWidth="3.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            />

            {/* Rosy chalk cheeks */}
            <ellipse cx="158" cy="220" rx="6.5" ry="4" fill="#fb7185" opacity="0.58" />
            <ellipse cx="202" cy="220" rx="6.5" ry="4" fill="#fb7185" opacity="0.58" />

            {/* Expressive eyes depending on mood */}
            <g className="animate-blink" style={{ transformOrigin: '180px 210px' }}>
              {mood === 'excited' || mood === 'cheer' ? (
                <>
                  <path d="M162 211c3-6 10-6 13 0" fill="none" stroke="#f5f2ea" strokeWidth="3.8" strokeLinecap="round" />
                  <path d="M185 211c3-6 10-6 13 0" fill="none" stroke="#f5f2ea" strokeWidth="3.8" strokeLinecap="round" />
                </>
              ) : mood === 'cool' ? (
                <>
                  <rect x="157" y="203" width="20" height="12" rx="4" fill={accentColor} stroke="#f5f2ea" strokeWidth="2.5" />
                  <rect x="183" y="203" width="20" height="12" rx="4" fill={accentColor} stroke="#f5f2ea" strokeWidth="2.5" />
                  <line x1="177" y1="209" x2="183" y2="209" stroke="#f5f2ea" strokeWidth="2.5" />
                </>
              ) : (
                <>
                  <circle cx="168" cy="210" r="4.8" fill="#f5f2ea" />
                  <circle cx="192" cy="210" r="4.8" fill="#f5f2ea" />
                  <circle cx="169.5" cy="208.5" r="1.8" fill="#121716" />
                  <circle cx="193.5" cy="208.5" r="1.8" fill="#121716" />
                </>
              )}
            </g>

            {/* Big joyful mouth */}
            {mood === 'excited' || mood === 'cheer' ? (
              <path
                d="M167 223h26c-1 11-7 16-13 16s-12-5-13-16z"
                fill="#f5f2ea"
                stroke="#f5f2ea"
                strokeWidth="2"
                strokeLinejoin="round"
              />
            ) : (
              <path
                d="M167 224c5 9 21 9 26 0"
                fill="none"
                stroke="#f5f2ea"
                strokeWidth="3.6"
                strokeLinecap="round"
              />
            )}

            {/* Magic tiny sparkles beside hands */}
            <path d="M74 130l3 7 7 3-7 3-3 7-3-7-7-3 7-3z" fill="#fde047" />
            <path d="M284 130l3 7 7 3-7 3-3 7-3-7-7-3 7-3z" fill="#7dd3fc" />
          </svg>
        </div>
      </div>

      {/* Caption directly beneath the character (hidden in minimal Google New Tab mode) */}
      {!minimal && (
        <div className="mt-2 text-center px-4">
          <p className="text-lg sm:text-xl text-[#f5f2ea] leading-snug">{displayTagline}</p>
          <div className="mt-2 flex flex-wrap items-center justify-center gap-3 text-sm text-[#c7c3b8]/80">
            <span>Klik logo untuk membuka langsung</span>
            <span aria-hidden="true">·</span>
            <a
              href={targetUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-[#7dd3fc] hover:text-[#f5f2ea] underline underline-offset-4 transition-colors"
            >
              <span>{matchedLogo ? `Buka ${matchedLogo.name}` : 'Buka / Cari di Google'}</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      )}
    </div>
  );
}
