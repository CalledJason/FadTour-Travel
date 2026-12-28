import { useMemo, useState } from 'react';
import { Expand, MapPin } from 'lucide-react';
import { GALLERY_ITEMS } from '../../data/socialProof.js';
import HandwrittenNote from '../ui/HandwrittenNote.jsx';
import Reveal from '../ui/Reveal.jsx';
import TiltCard from '../ui/TiltCard.jsx';

const GALLERY_FILTERS = ['Semua', 'Study Tour', 'Corporate', 'Domestik'];

export default function GallerySection({ onOpenLightbox }) {
  const [activeFilter, setActiveFilter] = useState('Semua');

  const visibleItems = useMemo(() => {
    const withIndex = GALLERY_ITEMS.map((item, originalIndex) => ({
      ...item,
      originalIndex,
    }));

    if (activeFilter === 'Semua') return withIndex;
    return withIndex.filter((item) => item.category === activeFilter);
  }, [activeFilter]);

  return (
    <section id="gallery" className="bg-surface py-20 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal variant="up" className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-bold tracking-[0.2em] text-crimson uppercase">
              Galeri Perjalanan
            </p>
            <h2 className="mt-3 font-display text-3xl leading-tight font-extrabold tracking-tight text-navy sm:text-4xl">
              Dokumentasi destinasi &amp; momen kebersamaan.
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
              Klik salah satu foto untuk melihat tampilan penuh beserta lokasi
              dan catatan perjalanan.
            </p>
          </div>

          <div
            role="group"
            aria-label="Filter galeri dokumentasi"
            className="flex flex-wrap gap-2"
          >
            {GALLERY_FILTERS.map((filter) => {
              const isActive = filter === activeFilter;
              return (
                <button
                  key={filter}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => setActiveFilter(filter)}
                  className={`cursor-pointer rounded-full px-4 py-2 text-xs font-semibold transition sm:text-sm ${
                    isActive
                      ? 'bg-navy text-white shadow-sm'
                      : 'border border-slate-200 bg-white text-slate-600 hover:border-navy hover:text-navy'
                  }`}
                >
                  {filter}
                </button>
              );
            })}
          </div>
        </Reveal>

        <Reveal variant="up" delay={100}>
          <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {visibleItems.map((item, idx) => (
            <TiltCard
              key={item.id}
              maxTilt={6}
              scale={1.015}
              className={`rounded-3xl ${
                activeFilter === 'Semua' && idx === 0
                  ? 'sm:col-span-2 lg:col-span-2 aspect-[16/9] lg:aspect-[16/7]'
                  : 'aspect-[4/3]'
              }`}
            >
              <button
                type="button"
                onClick={() => onOpenLightbox?.(item.originalIndex)}
                aria-label={`Perbesar foto ${item.title}`}
                className="group relative h-full w-full cursor-pointer overflow-hidden rounded-3xl bg-navy text-left shadow-sm transition-shadow duration-300 hover:shadow-xl focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-crimson"
              >
              <img
                src={item.src}
                alt={item.title}
                loading="lazy"
                className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
              />
              <div
                className="absolute inset-0 bg-gradient-to-t from-navy-deep/90 via-navy/20 to-transparent transition group-hover:from-navy-deep/95"
                aria-hidden="true"
              />

              <div className="absolute top-4 right-4 left-4 flex items-center justify-between gap-2">
                <span className="rounded-full bg-white/90 px-3 py-1 text-[11px] font-semibold text-navy backdrop-blur-sm">
                  {item.category}
                </span>
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-navy/70 text-white opacity-90 backdrop-blur-sm transition group-hover:bg-crimson group-hover:opacity-100">
                  <Expand className="h-4 w-4" />
                </span>
              </div>

              <div className="absolute right-0 bottom-0 left-0 p-5">
                <div className="flex items-center gap-1.5 text-xs font-medium text-slate-200">
                  <MapPin className="h-3.5 w-3.5 text-crimson-soft" />
                  <span>{item.location}</span>
                </div>
                <h3 className="mt-1 font-display text-lg font-bold text-white">
                  {item.title}
                </h3>
                <p className="mt-1 line-clamp-1 text-xs text-slate-300">
                  {item.caption}
                </p>
              </div>
              </button>
            </TiltCard>
          ))}
          </div>
        </Reveal>

        <div className="mt-6 flex justify-center sm:justify-start sm:pl-4">
          <HandwrittenNote
            text="Jejak cerita di Nusantara"
            color="crimson"
            rotate="-rotate-2"
          />
        </div>
      </div>
    </section>
  );
}