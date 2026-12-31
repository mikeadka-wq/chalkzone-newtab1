import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Eraser, Pencil, RotateCcw, Trash2, Volume2, VolumeX } from 'lucide-react';
import { ChalkCanvas, type ChalkCanvasHandle } from './components/ChalkCanvas';
import { ChalkCharacter } from './components/ChalkCharacter';
import { LogoGalleryModal } from './components/LogoGalleryModal';
import { WelcomePortal } from './components/WelcomePortal';
import {
  inferCustomDoodle,
  matchLogoFromText,
  type LogoEntry,
} from './data/logos';
import { chalkAudio } from './utils/chalkAudio';

const CHALK_COLORS = [
  { id: 'white', label: 'Kapur Putih', hex: '#f5f2ea' },
  { id: 'magic', label: 'Biru Ajaib', hex: '#38bdf8' },
  { id: 'yellow', label: 'Kuning Cerah', hex: '#fde047' },
  { id: 'pink', label: 'Merah Muda', hex: '#fb7185' },
  { id: 'mint', label: 'Hijau Mint', hex: '#4ade80' },
];

export default function App() {
  const [showIntro, setShowIntro] = useState(true);
  const [introKey, setIntroKey] = useState(0);
  const [typedText, setTypedText] = useState('gg');
  const [submittedText, setSubmittedText] = useState('gg');
  const [summonKey, setSummonKey] = useState(1);
  const [chalkColor, setChalkColor] = useState('#38bdf8');
  const [drawMode, setDrawMode] = useState<'chalk' | 'eraser'>('chalk');
  const [freehandActive, setFreehandActive] = useState(false);
  const [soundEnabled, setSoundEnabled] = useState(() => {
    try {
      const saved = localStorage.getItem('chalkzone_sound_v1');
      return saved === null ? true : saved === '1';
    } catch {
      return true;
    }
  });
  const [galleryOpen, setGalleryOpen] = useState(false);
  const [isWalking, setIsWalking] = useState(false);

  const canvasRef = useRef<ChalkCanvasHandle | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);
  const caretMarkerRef = useRef<HTMLSpanElement | null>(null);
  const characterWrapRef = useRef<HTMLDivElement | null>(null);
  const idleTimerRef = useRef<number | null>(null);
  const prevMatchIdRef = useRef<string | null>('google');

  useEffect(() => {
    chalkAudio.enabled = soundEnabled;
    try {
      localStorage.setItem('chalkzone_sound_v1', soundEnabled ? '1' : '0');
    } catch {
      // ignore storage errors
    }
  }, [soundEnabled]);

  const liveLogoMatch = useMemo(() => matchLogoFromText(typedText), [typedText]);
  const activeLogoMatch = useMemo(() => matchLogoFromText(submittedText), [submittedText]);
  const customDoodle = useMemo(() => inferCustomDoodle(submittedText), [submittedText]);

  const resetIdleTimer = useCallback(() => {
    setIsWalking(false);
    if (idleTimerRef.current) {
      window.clearTimeout(idleTimerRef.current);
      idleTimerRef.current = null;
    }
    if (showIntro || galleryOpen) return;
    idleTimerRef.current = window.setTimeout(() => {
      setIsWalking(true);
    }, 5000);
  }, [showIntro, galleryOpen]);

  // Start / restart 5-second idle timer when intro finishes or gallery closes
  useEffect(() => {
    if (showIntro || galleryOpen) {
      setIsWalking(false);
      if (idleTimerRef.current) {
        window.clearTimeout(idleTimerRef.current);
        idleTimerRef.current = null;
      }
      return;
    }
    resetIdleTimer();
    return () => {
      if (idleTimerRef.current) window.clearTimeout(idleTimerRef.current);
    };
  }, [showIntro, galleryOpen, resetIdleTimer]);

  // Emit subtle chalk dust footsteps under the character while strolling
  useEffect(() => {
    if (!isWalking) return;
    const stepColor = activeLogoMatch?.accentColor || chalkColor;
    const stepInterval = window.setInterval(() => {
      const el = characterWrapRef.current;
      if (!el || !canvasRef.current) return;
      const rect = el.getBoundingClientRect();
      canvasRef.current.spawnBurst(
        rect.left + rect.width * 0.5,
        rect.bottom - 10,
        stepColor,
        4,
        1.15
      );
    }, 420);
    return () => window.clearInterval(stepInterval);
  }, [isWalking, activeLogoMatch, chalkColor]);

  const spawnAtCaret = useCallback(
    (color?: string, count = 12) => {
      const marker = caretMarkerRef.current;
      if (!marker || !canvasRef.current) return;
      const rect = marker.getBoundingClientRect();
      canvasRef.current.spawnBurst(
        rect.left + rect.width * 0.5,
        rect.top + rect.height * 0.55,
        color || chalkColor,
        count,
        2.6
      );
    },
    [chalkColor]
  );

  const spawnAtCharacter = useCallback((color: string, count = 26) => {
    const el = characterWrapRef.current;
    if (!el || !canvasRef.current) return;
    const rect = el.getBoundingClientRect();
    const cx = rect.left + rect.width * 0.5;
    const cy = rect.top + rect.height * 0.42;
    canvasRef.current.spawnPortalRingBurst(cx, cy, Math.min(rect.width, 320) * 0.36, color);
    canvasRef.current.spawnBurst(cx, cy, color, count, 3.6);
  }, []);

  // Typing anywhere focuses the chalkboard immediately
  useEffect(() => {
    if (showIntro || galleryOpen) return;

    const handleGlobalKey = (e: KeyboardEvent) => {
      const activeTag = document.activeElement?.tagName;
      if (activeTag === 'INPUT' || activeTag === 'TEXTAREA') return;
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      if (e.key.length === 1 || e.key === 'Backspace') {
        inputRef.current?.focus();
      }
    };

    window.addEventListener('keydown', handleGlobalKey);
    return () => window.removeEventListener('keydown', handleGlobalKey);
  }, [showIntro, galleryOpen]);

  // Live reaction when typed text matches a logo shortcut
  useEffect(() => {
    const nextId = liveLogoMatch?.id ?? null;
    if (liveLogoMatch && nextId !== prevMatchIdRef.current) {
      prevMatchIdRef.current = nextId;
      setSubmittedText(typedText);
      setSummonKey((k) => k + 1);
      if (!showIntro) {
        chalkAudio.playPortalChime();
        spawnAtCharacter(liveLogoMatch.accentColor, 26);
      }
    } else if (!typedText.trim()) {
      prevMatchIdRef.current = null;
    }
  }, [liveLogoMatch, typedText, showIntro, spawnAtCharacter]);

  const resolveTargetUrl = useCallback((raw: string): string => {
    const trimmed = raw.trim();
    const matched = matchLogoFromText(trimmed);
    if (matched?.url) return matched.url;
    if (/^https?:\/\//i.test(trimmed)) return trimmed;
    if (/^[a-z0-9-]+(\.[a-z0-9-]+)+([/?#].*)?$/i.test(trimmed)) return `https://${trimmed}`;
    return `https://www.google.com/search?q=${encodeURIComponent(trimmed || 'Google')}`;
  }, []);

  const handleTypingChange = (val: string) => {
    resetIdleTimer();
    const added = val.length >= typedText.length;
    setTypedText(val);
    if (added) {
      chalkAudio.playScratch(1.1);
      window.requestAnimationFrame(() => spawnAtCaret(chalkColor, 10));
    } else {
      chalkAudio.playScratch(0.5);
    }

    if (!matchLogoFromText(val)) {
      setSubmittedText(val);
    }
  };

  const handleClearText = () => {
    resetIdleTimer();
    setTypedText('');
    setSubmittedText('');
    prevMatchIdRef.current = null;
    chalkAudio.playErase();
    spawnAtCaret('#f5f2ea', 20);
    inputRef.current?.focus();
  };

  const handleOpenByEnter = () => {
    const target = typedText.trim();
    const effective = target || 'Google';
    const url = resolveTargetUrl(effective);

    setSubmittedText(effective);
    setSummonKey((k) => k + 1);
    const matched = matchLogoFromText(effective);
    prevMatchIdRef.current = matched?.id ?? null;
    const burstColor = matched ? matched.accentColor : inferCustomDoodle(effective).color;

    chalkAudio.playPortalChime();
    spawnAtCharacter(burstColor, 34);
    spawnAtCaret(burstColor, 18);

    const link = document.createElement('a');
    link.href = url;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleSelectGalleryLogo = (logo: LogoEntry) => {
    resetIdleTimer();
    setFreehandActive(false);
    setTypedText(logo.shortcut);
    setSubmittedText(logo.shortcut);
    prevMatchIdRef.current = logo.id;
    setSummonKey((k) => k + 1);
    chalkAudio.playPortalChime();
    window.requestAnimationFrame(() => {
      spawnAtCaret(logo.accentColor, 14);
      spawnAtCharacter(logo.accentColor, 30);
      inputRef.current?.focus();
    });
  };

  const handleToggleSound = () => {
    const next = !soundEnabled;
    setSoundEnabled(next);
    chalkAudio.enabled = next;
    if (next) chalkAudio.playScratch(0.8);
  };

  const handleReplayIntro = () => {
    setGalleryOpen(false);
    setIntroKey((k) => k + 1);
    setShowIntro(true);
  };

  const handleIntroComplete = useCallback(() => {
    setShowIntro(false);
    window.setTimeout(() => {
      inputRef.current?.focus();
    }, 120);
  }, []);

  const handlePortalBurst = useCallback((x: number, y: number, radius: number, color?: string) => {
    canvasRef.current?.spawnPortalRingBurst(x, y, radius, color);
  }, []);

  const handleCharacterJumpBurst = useCallback(
    (x: number, y: number, color: string) => {
      resetIdleTimer();
      canvasRef.current?.spawnBurst(x, y, color, 26, 3.8);
    },
    [resetIdleTimer]
  );

  const activeBoardColor = activeLogoMatch ? activeLogoMatch.accentColor : chalkColor;

  return (
    <div className="relative h-dvh w-full flex flex-col chalkboard-surface text-[#f5f2ea] overflow-hidden">
      {/* Rough chalk edge SVG displacement filter */}
      <svg className="absolute w-0 h-0 pointer-events-none" aria-hidden="true">
        <defs>
          <filter id="chalk-rough" x="-12%" y="-12%" width="124%" height="124%">
            <feTurbulence
              type="fractalNoise"
              baseFrequency="0.065"
              numOctaves="2"
              seed="4"
              result="noise"
            />
            <feDisplacementMap
              in="SourceGraphic"
              in2="noise"
              scale="2.1"
              xChannelSelector="R"
              yChannelSelector="G"
            />
          </filter>
        </defs>
      </svg>

      {/* Chalk grain texture */}
      <div className="chalk-grain fixed inset-0 pointer-events-none z-0" aria-hidden="true" />

      {/* Full-viewport HTML5 Canvas for magic chalk particles & freehand sketching */}
      <ChalkCanvas
        ref={canvasRef}
        chalkColor={chalkColor}
        drawMode={drawMode}
        interactiveDraw={freehandActive}
      />

      {/* Welcome Portal Entrance Animation */}
      {showIntro && (
        <WelcomePortal
          key={introKey}
          onComplete={handleIntroComplete}
          onPortalBurst={handlePortalBurst}
        />
      )}

      {/* Subtle corner utility actions (whisper-quiet so only logo & typing box dominate) */}
      <div className="fixed top-4 right-5 z-40 flex items-center gap-2">
        <button
          type="button"
          onClick={() => setGalleryOpen(true)}
          className="px-2.5 py-1.5 text-sm text-[#c7c3b8]/75 hover:text-[#f5f2ea] transition-colors whitespace-nowrap cursor-pointer"
        >
          Logo
        </button>
        <button
          type="button"
          onClick={handleReplayIntro}
          className="p-2 rounded-lg text-[#c7c3b8]/70 hover:text-[#f5f2ea] hover:bg-[#f5f2ea]/10 transition-colors cursor-pointer"
          aria-label="Ulangi intro portal"
          title="Ulangi intro"
        >
          <RotateCcw className="w-4 h-4" />
        </button>
        <button
          type="button"
          onClick={handleToggleSound}
          className="p-2 rounded-lg text-[#c7c3b8]/70 hover:text-[#f5f2ea] hover:bg-[#f5f2ea]/10 transition-colors cursor-pointer"
          aria-label={soundEnabled ? 'Matikan suara kapur' : 'Nyalakan suara kapur'}
          title={soundEnabled ? 'Suara aktif' : 'Bisu'}
        >
          {soundEnabled ? <Volume2 className="w-4 h-4 text-[#7dd3fc]" /> : <VolumeX className="w-4 h-4" />}
        </button>
      </div>

      {/* Pure Minimal Google New Tab Center: ONLY Logo Above + Chalk Typing Box Below */}
      <main
        className={`relative z-20 flex-1 w-full max-w-2xl mx-auto px-5 sm:px-8 flex flex-col items-center justify-center gap-4 sm:gap-6 ${
          freehandActive ? 'pointer-events-none' : 'pointer-events-auto'
        } ${showIntro ? 'opacity-0' : 'animate-stage-enter'}`}
      >
        {/* TOP: Compact Animated Character Holding Clickable Logo (strolls after 5s idle) */}
        <section className="relative w-full flex flex-col items-center justify-center pointer-events-none">
          <div
            ref={characterWrapRef}
            className={`w-full max-w-[186px] sm:max-w-[216px] flex items-center justify-center pointer-events-auto transition-transform duration-500 ${
              isWalking ? 'animate-character-stroll' : ''
            }`}
          >
            <ChalkCharacter
              matchedLogo={activeLogoMatch}
              customDoodle={customDoodle}
              summonKey={summonKey}
              onJumpBurst={handleCharacterJumpBurst}
              minimal
              isWalking={isWalking}
            />
          </div>
          {/* Subtle dashed chalk path line visible while walking */}
          <div
            className={`h-0.5 w-64 sm:w-80 border-t border-dashed border-[#7dd3fc]/45 transition-opacity duration-500 ${
              isWalking ? 'opacity-100 animate-walk-track' : 'opacity-0'
            }`}
            aria-hidden="true"
          />
        </section>

        {/* BOTTOM: Magic Chalk Typing Box */}
        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleOpenByEnter();
          }}
          className="w-full pointer-events-auto"
        >
          <div
            onClick={() => {
              setFreehandActive(false);
              inputRef.current?.focus();
            }}
            className="relative w-full min-h-[96px] sm:min-h-[112px] px-6 sm:px-8 py-5 rounded-2xl bg-[#0d1211]/72 chalk-frame cursor-text flex flex-col justify-center items-center transition-colors hover:border-[#7dd3fc]/55 focus-within:border-[#38bdf8]"
          >
            {/* Subtle horizontal chalk baseline */}
            <div
              className="absolute inset-x-7 bottom-[24%] border-t border-[#f5f2ea]/20 pointer-events-none"
              aria-hidden="true"
            />

            {/* Hidden accessible native input syncing keyboard typing (unlimited length) */}
            <input
              ref={inputRef}
              type="text"
              value={typedText}
              onChange={(e) => handleTypingChange(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Escape' || ((e.ctrlKey || e.metaKey) && e.key === 'Backspace')) {
                  e.preventDefault();
                  handleClearText();
                }
              }}
              autoComplete="off"
              spellCheck={false}
              aria-label="Ketik logo, alamat web, atau pencarian Google"
              className="absolute inset-0 w-full h-full opacity-0 cursor-text z-10"
            />

            {/* Visual chalk-rendered text + floating magic chalk stick at tip */}
            <div className="relative z-0 flex flex-wrap items-baseline justify-center gap-x-0.5 max-h-[132px] overflow-y-auto break-all pointer-events-none w-full">
              {typedText.length === 0 ? (
                <span className="font-display text-2xl sm:text-4xl text-[#c7c3b8]/40">
                  Ketik di sini...
                </span>
              ) : (
                typedText.split('').map((ch, idx) => (
                  <span
                    key={`${idx}-${ch}`}
                    className={`inline-block font-display font-bold leading-tight animate-letter-pop ${
                      typedText.length > 42
                        ? 'text-2xl sm:text-3xl'
                        : typedText.length > 20
                          ? 'text-3xl sm:text-4xl'
                          : 'text-4xl sm:text-5xl leading-none'
                    }`}
                    style={{
                      color: idx % 2 === 0 ? '#f5f2ea' : activeBoardColor,
                      textShadow: `0 0 12px ${activeBoardColor}66, 1px 1px 0 rgba(0,0,0,0.4)`,
                    }}
                  >
                    {ch === ' ' ? '\u00A0' : ch}
                  </span>
                ))
              )}

              {/* Active caret + floating physical chalk stick */}
              <span
                ref={caretMarkerRef}
                className="relative inline-flex items-center ml-1 align-baseline"
                aria-hidden="true"
              >
                <span className="inline-block w-[3px] h-9 sm:h-11 bg-[#7dd3fc] rounded-full animate-caret-blink shadow-[0_0_10px_#38bdf8]" />
                <svg
                  viewBox="0 0 36 52"
                  className="absolute left-1.5 -bottom-2 w-6 h-9 animate-chalk-tip drop-shadow-[0_4px_10px_rgba(0,0,0,0.65)]"
                >
                  <rect
                    x="10"
                    y="6"
                    width="12"
                    height="38"
                    rx="3"
                    fill={chalkColor}
                    stroke="#f5f2ea"
                    strokeWidth="1.5"
                  />
                  <rect x="10" y="18" width="12" height="16" fill="#121716" opacity="0.28" />
                  <polygon points="10,44 22,44 16,51" fill="#ffffff" />
                </svg>
              </span>
            </div>
          </div>
        </form>
      </main>

      {/* Slim Wooden Chalk Tray */}
      <footer className="relative z-40 wood-ledge w-full px-4 sm:px-8 py-2 border-t border-[#8a6042]/40">
        <div className="max-w-3xl mx-auto flex items-center justify-between gap-3">
          <div className="flex items-center gap-2" role="group" aria-label="Pilih warna kapur">
            {CHALK_COLORS.map((c) => {
              const selected = chalkColor === c.hex && drawMode === 'chalk' && freehandActive;
              return (
                <button
                  key={c.id}
                  type="button"
                  onClick={() => {
                    setChalkColor(c.hex);
                    setDrawMode('chalk');
                    setFreehandActive(true);
                    chalkAudio.playScratch(0.5);
                  }}
                  title={c.label}
                  aria-label={`Pilih ${c.label}`}
                  className={`h-3.5 w-8 sm:w-11 rounded-sm chalk-stick transition-transform cursor-pointer ${
                    selected ? '-translate-y-1 ring-2 ring-[#f5f2ea]' : 'hover:-translate-y-0.5'
                  }`}
                  style={{ backgroundColor: c.hex }}
                />
              );
            })}
          </div>

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => {
                setDrawMode('chalk');
                setFreehandActive((prev) => !prev || drawMode !== 'chalk');
              }}
              className={`p-1.5 rounded-md transition-colors cursor-pointer ${
                freehandActive && drawMode === 'chalk'
                  ? 'bg-[#38bdf8] text-[#0c1418]'
                  : 'text-[#f5f2ea]/80 hover:bg-black/30'
              }`}
              aria-label="Mode coret bebas"
              title="Coret bebas"
            >
              <Pencil className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => {
                setDrawMode('eraser');
                setFreehandActive(true);
              }}
              className={`p-1.5 rounded-md transition-colors cursor-pointer ${
                freehandActive && drawMode === 'eraser'
                  ? 'bg-[#f5f2ea] text-[#121716]'
                  : 'text-[#f5f2ea]/80 hover:bg-black/30'
              }`}
              aria-label="Penghapus coretan"
              title="Penghapus"
            >
              <Eraser className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => canvasRef.current?.clearDrawings()}
              className="p-1.5 rounded-md text-[#f5f2ea]/80 hover:bg-black/30 transition-colors cursor-pointer"
              aria-label="Bersihkan semua coretan"
              title="Bersihkan coretan"
            >
              <Trash2 className="w-4 h-4" />
            </button>
          </div>
        </div>
      </footer>

      {/* Optional Logo Gallery Modal triggered from corner Logo button */}
      <LogoGalleryModal
        open={galleryOpen}
        onClose={() => setGalleryOpen(false)}
        onSelectLogo={handleSelectGalleryLogo}
      />
    </div>
  );
}
