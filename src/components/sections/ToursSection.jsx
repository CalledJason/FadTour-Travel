import { useMemo, useState } from 'react';
import { ArrowRight, Clock, MapPin, Users } from 'lucide-react';
import { TOUR_CATEGORIES, TOUR_PACKAGES } from '../../data/tours.js';
import { formatRupiah } from '../../utils/format.js';
import Reveal from '../ui/Reveal.jsx';
import TiltCard from '../ui/TiltCard.jsx';

function FeaturedOverlayCard({ tour, isLarge = false, onSelect }) {
  return (
    <TiltCard
      maxTilt={7}
      scale={1.015}
      className={`rounded-3xl ${isLarge ? 'sm:row-span-2' : ''}`}
    >
      <article
        className={`group relative overflow-hidden rounded-3xl bg-navy shadow-md transition-shadow duration-300 ease-out hover:shadow-xl ${
          isLarge ? 'min-h-[380px] sm:min-h-[440px] h-full' : 'min-h-[212px]'
        }`}
      >
      <img
        src={tour.image}
        alt={tour.title}
        loading="lazy"
        className="absolute inset-0 h-full w-full object-cover transition duration-500 group-hover:scale-105"
      />
      <div
        className="absolute inset-0 bg-gradient-to-t from-navy-deep/92 via-navy/35 to-transparent"
        aria-hidden="true"
      />

      <div className="absolute top-4 left-4 right-4 flex items-center justify-between gap-2">
        <span className="rounded-full bg-crimson px-3 py-1 text-[11px] font-semibold text-white shadow-sm">
          {tour.badge}
        </span>
        <span className="rounded-full bg-white/90 px-3 py-1 text-[11px] font-semibold text-navy backdrop-blur-sm">
          {tour.category}
        </span>
      </div>

      <div className="absolute right-0 bottom-0 left-0 p-5 sm:p-6">
        <div className="flex items-center gap-1.5 text-xs font-medium text-slate-200">
          <MapPin className="h-3.5 w-3.5 text-crimson-soft" />
          <span>{tour.destination}</span>
        </div>

        <h3
          className={`mt-1.5 font-display font-bold text-white ${
            isLarge ? 'text-2xl' : 'text-lg leading-snug'
          }`}
        >
          {tour.title}
        </h3>

        <div className="mt-3 flex items-end justify-between gap-3">
          <div>
            <p className="text-[11px] text-slate-300">{tour.duration}</p>
            <p className="font-display text-base font-extrabold text-white">
              {formatRupiah(tour.price)}
              <span className="ml-1 text-xs font-normal text-slate-300">
                /org
              </span>
            </p>
          </div>

          <button
            type="button"
            onClick={() => onSelect?.(tour)}
            aria-label={`Lihat detail paket ${tour.title}`}
            className="flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-full bg-white text-navy shadow-md transition hover:scale-105 hover:bg-crimson hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </div>
      </article>
    </TiltCard>
  );
}

function StandardTourCard({ tour, onSelect }) {
  return (
    <TiltCard maxTilt={7} scale={1.015} className="h-full rounded-3xl">
      <article className="group flex h-full flex-col overflow-hidden rounded-3xl border border-slate-200/80 bg-white shadow-sm transition-shadow duration-300 ease-out hover:shadow-lg">
      <div className="relative aspect-[16/10] overflow-hidden bg-slate-100">
        <img
          src={tour.image}
          alt={tour.title}
          loading="lazy"
          className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
        />
        <span className="absolute top-3 left-3 rounded-full bg-navy/85 px-3 py-1 text-[11px] font-semibold text-white backdrop-blur-sm">
          {tour.category}
        </span>
      </div>

      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-center gap-1.5 text-xs font-medium text-slate-500">
          <MapPin className="h-3.5 w-3.5 text-crimson" />
          <span>{tour.destination}</span>
        </div>

        <h3 className="mt-1.5 font-display text-lg font-bold text-navy">
          {tour.title}
        </h3>

        <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-slate-600">
          {tour.summary}
        </p>

        <div className="mt-4 flex flex-wrap gap-x-4 gap-y-1.5 text-xs text-slate-500">
          <span className="inline-flex items-center gap-1.5">
            <Clock className="h-3.5 w-3.5 text-navy-soft" />
            {tour.duration}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Users className="h-3.5 w-3.5 text-navy-soft" />
            {tour.groupSize}
          </span>
        </div>

        <div className="mt-auto flex items-center justify-between border-t border-slate-100 pt-4">
          <div>
            <p className="text-[11px] font-medium tracking-wide text-slate-400 uppercase">
              Mulai dari
            </p>
            <p className="font-display text-base font-extrabold text-navy">
              {formatRupiah(tour.price)}
              <span className="ml-1 text-xs font-normal text-slate-500">
                /org
              </span>
            </p>
          </div>

          <button
            type="button"
            onClick={() => onSelect?.(tour)}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-surface px-4 py-2 text-xs font-semibold text-navy transition hover:bg-crimson hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-crimson"
          >
            <span>Detail</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
      </article>
    </TiltCard>
  );
}

export default function ToursSection({ onSelectTour }) {
  const [activeCategory, setActiveCategory] = useState(TOUR_CATEGORIES[0]);
  const isAll = activeCategory === 'Semua';

  const { featuredTours, regularTours, filteredTours } = useMemo(() => {
    const featured = TOUR_PACKAGES.filter((item) => item.featured);
    const regular = TOUR_PACKAGES.filter((item) => !item.featured);
    const filtered = isAll
      ? TOUR_PACKAGES
      : TOUR_PACKAGES.filter((item) => item.category === activeCategory);

    return {
      featuredTours: featured,
      regularTours: regular,
      filteredTours: filtered,
    };
  }, [activeCategory, isAll]);

  return (
    <section id="tours" className="bg-surface py-20 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Blok Utama: Sidebar Filter + Asymmetric Featured / Filtered Grid */}
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
          <Reveal variant="up" className="lg:col-span-4 lg:sticky lg:top-28">
            <p className="text-xs font-bold tracking-[0.2em] text-crimson uppercase">
              Katalog Paket
            </p>

            <h2 className="mt-3 font-display text-3xl leading-tight font-extrabold tracking-tight text-navy sm:text-4xl">
              Pilihan paket wisata domestik untuk setiap kebutuhan.
            </h2>

            <p className="mt-4 text-sm leading-relaxed text-slate-600 sm:text-base">
              Pilih kategori perjalanan untuk menyaring opsi destinasi, durasi,
              dan estimasi biaya per peserta.
            </p>

            {/* Filter Pills */}
            <div
              role="group"
              aria-label="Filter kategori paket wisata"
              className="mt-7 flex flex-wrap gap-2"
            >
              {TOUR_CATEGORIES.map((category) => {
                const isActive = category === activeCategory;
                return (
                  <button
                    key={category}
                    type="button"
                    aria-pressed={isActive}
                    onClick={() => setActiveCategory(category)}
                    className={`cursor-pointer rounded-full px-4 py-2 text-xs font-semibold transition sm:text-sm ${
                      isActive
                        ? 'bg-navy text-white shadow-sm'
                        : 'border border-slate-200 bg-white text-slate-600 hover:border-navy hover:text-navy'
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>

            <div className="mt-6 flex items-center justify-between gap-4 text-xs text-slate-500">
              <span>
                Menampilkan <strong className="text-navy">{filteredTours.length}</strong> paket
              </span>
              {!isAll && (
                <button
                  type="button"
                  onClick={() => setActiveCategory('Semua')}
                  className="cursor-pointer font-semibold text-crimson hover:underline"
                >
                  Tampilkan semua
                </button>
              )}
            </div>
          </Reveal>

          <Reveal variant="up" delay={100} className="lg:col-span-8">
            {isAll ? (
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                {featuredTours.slice(0, 3).map((tour, index) => (
                  <FeaturedOverlayCard
                    key={tour.id}
                    tour={tour}
                    isLarge={index === 0}
                    onSelect={onSelectTour}
                  />
                ))}
              </div>
            ) : (
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                {filteredTours.map((tour) => (
                  <StandardTourCard
                    key={tour.id}
                    tour={tour}
                    onSelect={onSelectTour}
                  />
                ))}
              </div>
            )}
          </Reveal>
        </div>

        {/* Paket Lainnya (muncul saat mode "Semua" agar seluruh 6 paket terlihat tanpa duplikasi) */}
        {isAll && regularTours.length > 0 && (
          <div className="mt-12 border-t border-slate-200/80 pt-10">
            <Reveal variant="up" className="mb-6 flex items-end justify-between gap-4">
              <div>
                <p className="text-xs font-bold tracking-[0.18em] text-slate-400 uppercase">
                  Rute Lainnya
                </p>
                <h3 className="mt-1 font-display text-2xl font-bold text-navy">
                  Opsi destinasi populer lain
                </h3>
              </div>
            </Reveal>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              {regularTours.map((tour, idx) => (
                <Reveal key={tour.id} variant="up" delay={idx * 80} className="h-full">
                  <StandardTourCard
                    tour={tour}
                    onSelect={onSelectTour}
                  />
                </Reveal>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}