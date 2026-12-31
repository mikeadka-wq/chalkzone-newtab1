import { useState } from 'react';
import { X } from 'lucide-react';
import { CATEGORY_LABELS, LOGO_CATALOG, type LogoCategory, type LogoEntry } from '../data/logos';
import { LogoArtwork } from './LogoArtwork';

interface LogoGalleryModalProps {
  open: boolean;
  onClose: () => void;
  onSelectLogo: (logo: LogoEntry) => void;
}

const CATEGORIES: Array<LogoCategory | 'all'> = ['all', 'sosmed', 'streaming', 'developer', 'game'];

export function LogoGalleryModal({ open, onClose, onSelectLogo }: LogoGalleryModalProps) {
  const [filter, setFilter] = useState<LogoCategory | 'all'>('all');

  if (!open) return null;

  const filtered =
    filter === 'all' ? LOGO_CATALOG : LOGO_CATALOG.filter((item) => item.category === filter);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/70 backdrop-blur-xs"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Galeri logo kapur ajaib"
    >
      <div
        className="w-full max-w-3xl max-h-[82vh] flex flex-col rounded-2xl chalkboard-surface chalk-frame bg-[#141918] overflow-hidden shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between gap-4 px-6 py-4 border-b border-[#f5f2ea]/15">
          <div>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#f5f2ea] leading-none">
              Galeri Logo Kapur
            </h2>
            <p className="text-sm text-[#c7c3b8] mt-1">
              Pilih atau ketik kode singkatnya langsung di papan tulis hitam.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="w-10 h-10 flex items-center justify-center rounded-lg text-[#c7c3b8] hover:text-[#f5f2ea] hover:bg-[#f5f2ea]/10 transition-colors shrink-0 cursor-pointer"
            aria-label="Tutup galeri"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Category Filter Tabs */}
        <div className="flex items-center gap-1.5 overflow-x-auto px-6 py-3 border-b border-[#f5f2ea]/10">
          {CATEGORIES.map((cat) => {
            const active = filter === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setFilter(cat)}
                className={`px-3.5 py-1.5 text-sm rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  active
                    ? 'bg-[#38bdf8] text-[#0c1418] font-bold'
                    : 'text-[#c7c3b8] hover:text-[#f5f2ea] hover:bg-[#f5f2ea]/10'
                }`}
              >
                {cat === 'all' ? 'Semua Logo' : CATEGORY_LABELS[cat]}
              </button>
            );
          })}
        </div>

        {/* Grid of logos */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3 p-6 overflow-y-auto chalk-scroll">
          {filtered.map((logo) => (
            <button
              key={logo.id}
              type="button"
              onClick={() => {
                onSelectLogo(logo);
                onClose();
              }}
              className="group flex flex-col items-center gap-2 p-4 rounded-xl bg-[#0f1413]/70 hover:bg-[#1c2624] border border-[#f5f2ea]/12 hover:border-[#38bdf8]/70 transition-all cursor-pointer text-center"
            >
              <div className="transition-transform duration-200 group-hover:scale-110">
                <LogoArtwork logoId={logo.id} className="w-12 h-12" />
              </div>
              <div className="min-w-0 w-full">
                <div className="font-display text-lg text-[#f5f2ea] leading-tight truncate">
                  {logo.name}
                </div>
                <div className="text-xs text-[#7dd3fc] mt-0.5">Ketik: {logo.shortcut}</div>
              </div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
