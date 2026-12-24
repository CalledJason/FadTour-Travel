import {
  ArrowRight,
  Calendar,
  MapPin,
  MessageCircle,
  Users,
} from 'lucide-react';
import { AGENCY_CONFIG } from '../../data/config.js';
import { TOUR_PACKAGES } from '../../data/tours.js';
import { formatRupiah } from '../../utils/format.js';
import { buildQuickInquiryUrl } from '../../utils/whatsapp.js';
import HandwrittenNote from '../ui/HandwrittenNote.jsx';

export default function HeroSection({ onSelectTour }) {
  const featuredTour =
    TOUR_PACKAGES.find((item) => item.featured) || TOUR_PACKAGES[0];

  if (!featuredTour) return null;

  const waUrl = buildQuickInquiryUrl(
    AGENCY_CONFIG.whatsappNumber,
    'konsultasi rencana perjalanan wisata domestik',
    AGENCY_CONFIG.name
  );

  return (
    <section
      id="home"
      className="relative overflow-hidden bg-navy pt-28 pb-20 sm:pt-32 lg:pt-36 lg:pb-24"
    >
      {/* Background Foto Destinasi Unggulan + Scrim Biru Gelap */}
      <div className="absolute inset-0">
        <img
          src={featuredTour.image}
          alt={featuredTour.destination}
          className="h-full w-full object-cover object-center opacity-55"
        />
        <div
          className="absolute inset-0 bg-gradient-to-r from-navy-deep/95 via-navy/82 to-navy/35"
          aria-hidden="true"
        />
        <div
          className="absolute inset-0 bg-gradient-to-t from-navy via-transparent to-navy-deep/50"
          aria-hidden="true"
        />
      </div>

      {/* Konten Utama 2 Kolom */}
      <div className="relative z-10 mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:gap-10 lg:px-8">
        {/* Kolom Kiri: Headline, CTA & Statistik */}
        <div className="lg:col-span-7">
          <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-1.5 text-xs font-semibold tracking-wider text-white uppercase backdrop-blur-sm">
            <span className="h-2 w-2 rounded-full bg-crimson" aria-hidden="true" />
            <span>Agen Perjalanan Wisata Domestik</span>
          </div>

          <h1 className="mt-6 font-display text-4xl leading-[1.08] font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl">
            Lebih dari sekadar perjalanan —{' '}
            <span className="underline decoration-crimson decoration-4 underline-offset-8">
              pengalaman
            </span>{' '}
            yang terencana.
          </h1>

          <p className="mt-6 max-w-xl text-base leading-relaxed text-slate-200 sm:text-lg">
            {AGENCY_CONFIG.description}
          </p>

          {/* CTA Ganda */}
          <div className="mt-8 flex flex-col gap-3.5 sm:flex-row sm:items-center">
            <a
              href="#tours"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-crimson px-7 py-3.5 text-sm font-semibold text-white shadow-lg transition hover:bg-crimson-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-crimson"
            >
              <span>Jelajahi Paket</span>
              <ArrowRight className="h-4 w-4" />
            </a>

            <a
              href={waUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-white/25 bg-white/10 px-7 py-3.5 text-sm font-semibold text-white backdrop-blur-sm transition hover:bg-white/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              <MessageCircle className="h-4 w-4" />
              <span>Konsultasi via WA</span>
            </a>
          </div>

          {/* Ringkasan Kepercayaan (Social Proof) */}
          <div className="mt-10 flex flex-wrap items-center gap-6 border-t border-white/15 pt-7">
            <div className="flex -space-x-2.5" aria-hidden="true">
              <span className="flex h-10 w-10 items-center justify-center rounded-full border-2 border-navy bg-crimson text-xs font-bold text-white">
                ST
              </span>
              <span className="flex h-10 w-10 items-center justify-center rounded-full border-2 border-navy bg-navy-soft text-xs font-bold text-white">
                CT
              </span>
              <span className="flex h-10 w-10 items-center justify-center rounded-full border-2 border-navy bg-white text-xs font-bold text-navy">
                GT
              </span>
            </div>

            <div className="flex flex-wrap gap-x-8 gap-y-3">
              {AGENCY_CONFIG.stats.map((stat) => (
                <div key={stat.label}>
                  <p className="font-display text-xl font-extrabold text-white">
                    {stat.value}
                  </p>
                  <p className="text-xs text-slate-300">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Kolom Kanan: Floating Preview Card Paket Unggulan */}
        <div className="relative lg:col-span-5">
          <div className="hidden justify-end pr-6 pb-2 lg:flex">
            <HandwrittenNote
              text="Pilihan unggulan"
              color="light"
              arrow="down-left"
              rotate="-rotate-6"
            />
          </div>

          <article className="mx-auto max-w-md overflow-hidden rounded-3xl bg-white p-3.5 shadow-2xl lg:ml-auto lg:mr-0">
            <div className="relative aspect-[16/10] overflow-hidden rounded-2xl bg-slate-100">
              <img
                src={featuredTour.image}
                alt={featuredTour.title}
                className="h-full w-full object-cover transition duration-500 hover:scale-105"
              />
              <span className="absolute top-3 left-3 rounded-full bg-crimson px-3 py-1 text-xs font-semibold text-white shadow-sm">
                {featuredTour.badge}
              </span>
              <span className="absolute bottom-3 left-3 inline-flex items-center gap-1.5 rounded-full bg-navy/85 px-3 py-1 text-xs font-medium text-white backdrop-blur-sm">
                <Calendar className="h-3.5 w-3.5" />
                {featuredTour.duration}
              </span>
            </div>

            <div className="px-2 pt-4 pb-2">
              <div className="flex items-center gap-1.5 text-xs font-medium text-slate-500">
                <MapPin className="h-3.5 w-3.5 text-crimson" />
                <span>{featuredTour.destination}</span>
              </div>

              <h2 className="mt-1.5 font-display text-xl font-bold text-navy">
                {featuredTour.title}
              </h2>

              <p className="mt-1.5 line-clamp-2 text-sm leading-relaxed text-slate-600">
                {featuredTour.summary}
              </p>

              <div className="mt-3 flex items-center gap-1.5 text-xs text-slate-500">
                <Users className="h-3.5 w-3.5 text-navy-soft" />
                <span>{featuredTour.groupSize}</span>
              </div>

              <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-4">
                <div>
                  <p className="text-[11px] font-medium tracking-wide text-slate-400 uppercase">
                    Mulai dari
                  </p>
                  <p className="font-display text-lg font-extrabold text-navy">
                    {formatRupiah(featuredTour.price)}
                    <span className="ml-1 text-xs font-medium text-slate-500">
                      /org
                    </span>
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => onSelectTour?.(featuredTour)}
                  className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-navy px-4 py-2.5 text-xs font-semibold text-white transition hover:bg-crimson focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-crimson"
                >
                  <span>Lihat detail</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}