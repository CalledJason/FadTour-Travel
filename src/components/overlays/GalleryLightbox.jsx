import { useEffect } from 'react';
import { ChevronLeft, ChevronRight, MapPin, X } from 'lucide-react';

export default function GalleryLightbox({
  items = [],
  activeIndex,
  onClose,
  onChangeIndex,
}) {
  const total = items.length;
  const isOpen =
    Number.isInteger(activeIndex) && activeIndex >= 0 && activeIndex < total;
  const currentItem = isOpen ? items[activeIndex] : null;

  useEffect(() => {
    if (!isOpen) return undefined;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        onClose?.();
      } else if (event.key === 'ArrowLeft' && total > 1) {
        onChangeIndex?.((activeIndex - 1 + total) % total);
      } else if (event.key === 'ArrowRight' && total > 1) {
        onChangeIndex?.((activeIndex + 1) % total);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, activeIndex, total, onClose, onChangeIndex]);

  if (!isOpen || !currentItem) return null;

  const handlePrev = (event) => {
    event.stopPropagation();
    onChangeIndex?.((activeIndex - 1 + total) % total);
  };

  const handleNext = (event) => {
    event.stopPropagation();
    onChangeIndex?.((activeIndex + 1) % total);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex flex-col justify-between bg-navy-deep/95 p-4 backdrop-blur-md sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-label={`Dokumentasi: ${currentItem.title}`}
      onClick={onClose}
    >
      {/* Bar Atas: Counter, Kategori & Tutup */}
      <div
        className="flex items-center justify-between gap-4"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="flex items-center gap-3">
          <span className="rounded-full bg-white/10 px-3.5 py-1 text-xs font-semibold text-white">
            {activeIndex + 1} / {total}
          </span>
          <span className="rounded-full bg-crimson px-3 py-1 text-xs font-semibold text-white">
            {currentItem.category}
          </span>
        </div>

        <button
          type="button"
          onClick={onClose}
          aria-label="Tutup galeri"
          className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-white/10 text-white transition hover:bg-crimson"
        >
          <X className="h-5 w-5" />
        </button>
      </div>

      {/* Area Gambar Utama */}
      <div className="relative my-4 flex flex-1 items-center justify-center gap-3 sm:gap-6">
        {total > 1 && (
          <button
            type="button"
            onClick={handlePrev}
            aria-label="Foto sebelumnya"
            className="hidden h-12 w-12 shrink-0 cursor-pointer items-center justify-center rounded-full border border-white/15 bg-white/10 text-white transition hover:bg-crimson sm:flex"
          >
            <ChevronLeft className="h-6 w-6" />
          </button>
        )}

        <figure
          className="animate-modal-pop flex max-w-5xl flex-col items-center"
          onClick={(event) => event.stopPropagation()}
        >
          <img
            src={currentItem.src}
            alt={currentItem.title}
            className="max-h-[62vh] w-auto max-w-full rounded-2xl object-contain shadow-2xl sm:max-h-[68vh]"
          />

          <figcaption className="mt-4 text-center">
            <div className="inline-flex items-center gap-1.5 text-xs font-medium text-crimson-soft">
              <MapPin className="h-3.5 w-3.5" />
              <span>{currentItem.location}</span>
            </div>
            <p className="mt-1 font-display text-lg font-bold text-white sm:text-xl">
              {currentItem.title}
            </p>
            <p className="mt-1 max-w-xl text-xs leading-relaxed text-slate-300 sm:text-sm">
              {currentItem.caption}
            </p>
          </figcaption>
        </figure>

        {total > 1 && (
          <button
            type="button"
            onClick={handleNext}
            aria-label="Foto berikutnya"
            className="hidden h-12 w-12 shrink-0 cursor-pointer items-center justify-center rounded-full border border-white/15 bg-white/10 text-white transition hover:bg-crimson sm:flex"
          >
            <ChevronRight className="h-6 w-6" />
          </button>
        )}
      </div>

      {/* Navigasi Bawah Khusus Mobile */}
      {total > 1 ? (
        <div
          className="flex items-center justify-center gap-4 sm:hidden"
          onClick={(event) => event.stopPropagation()}
        >
          <button
            type="button"
            onClick={handlePrev}
            aria-label="Foto sebelumnya"
            className="inline-flex cursor-pointer items-center gap-1 rounded-full border border-white/15 bg-white/10 px-4 py-2 text-xs font-semibold text-white"
          >
            <ChevronLeft className="h-4 w-4" />
            <span>Sebelumnya</span>
          </button>
          <button
            type="button"
            onClick={handleNext}
            aria-label="Foto berikutnya"
            className="inline-flex cursor-pointer items-center gap-1 rounded-full border border-white/15 bg-white/10 px-4 py-2 text-xs font-semibold text-white"
          >
            <span>Berikutnya</span>
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      ) : (
        <div />
      )}
    </div>
  );
}