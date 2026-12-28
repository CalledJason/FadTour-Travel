import { ArrowRight, MapPin, MessageCircle } from 'lucide-react';
import { AGENCY_CONFIG } from '../../data/config.js';
import { TOUR_PACKAGES } from '../../data/tours.js';
import { formatRupiah } from '../../utils/format.js';
import { buildQuickInquiryUrl } from '../../utils/whatsapp.js';
import TiltCard from '../ui/TiltCard.jsx';

// Avatar bulat di social proof (kalau mau pakai foto asli, ganti dengan <img src="/images/..." /> di bawah)
const AVATAR_PLACEHOLDERS = [
  { label: 'SM', className: 'bg-sky-200 text-navy' },
  { label: 'AK', className: 'bg-amber-200 text-navy' },
  { label: 'RP', className: 'bg-rose-200 text-navy' },
  { label: 'DM', className: 'bg-emerald-200 text-navy' },
];

function formatDurationShort(duration = '') {
  const match = duration.match(/(\d+)\s*Hari\s*(\d+)\s*Malam/i);
  return match ? `${match[1]}H${match[2]}M` : duration;
}

export default function HeroSection({ onSelectTour }) {
  // Foto latar & kartu kanan dipisahkan (mengambil dari tours.js)
  const bgTour =
    TOUR_PACKAGES.find((item) => item.id === 'bali-heritage-island') ||
    TOUR_PACKAGES[0];
  const cardTour =
    TOUR_PACKAGES.find((item) => item.id === 'bromo-sunrise-gathering') ||
    TOUR_PACKAGES[1] ||
    TOUR_PACKAGES[0];

  if (!cardTour) return null;

  const waUrl = buildQuickInquiryUrl(
    AGENCY_CONFIG.whatsappNumber,
    'rencana perjalanan wisata domestik',
    AGENCY_CONFIG.name
  );

  const instansiStat = AGENCY_CONFIG.stats[0]?.value || '120+';
  const pesertaStat = AGENCY_CONFIG.stats[1]?.value || '15.000+';
  const ratingStat = AGENCY_CONFIG.stats[2]?.value || '4.9/5';

  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden bg-navy"
    >
      {/* Background Foto Hero (/public/images/bali.jpg) + Gradasi Biru Gelap */}
      <div className="absolute inset-0">
        {bgTour?.image && (
          <img
            src={bgTour.image}
            alt={bgTour.destination}
            className="h-full w-full object-cover object-center opacity-70"
          />
        )}
        <div
          className="absolute inset-0 bg-gradient-to-r from-[#071933]/92 via-[#09203f]/75 to-[#0b274b]/52"
          aria-hidden="true"
        />
        <div
          className="absolute inset-0 bg-gradient-to-t from-[#071933]/55 via-transparent to-[#071933]/25"
          aria-hidden="true"
        />
      </div>

      {/* Konten 2 Kolom */}
      <div className="relative z-10 mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-12 px-4 pt-28 pb-28 sm:px-6 lg:grid-cols-12 lg:gap-10 lg:px-8 lg:pt-32 lg:pb-32">
        {/* Kolom Kiri */}
        <div className="lg:col-span-7">
          <div className="animate-hero-up inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-[#061327]/45 px-4 py-1.5 text-[11px] font-semibold tracking-[0.14em] text-slate-100 uppercase backdrop-blur-sm">
            <span
              className="h-1.5 w-3.5 rounded-full bg-crimson"
              aria-hidden="true"
            />
            <span>Agen Wisata Domestik Terpercaya</span>
          </div>

          <h1
            className="animate-hero-up mt-6 font-display text-4xl leading-[1.08] font-extrabold tracking-tight text-white sm:text-5xl lg:text-[3.6rem]"
            style={{ animationDelay: '90ms' }}
          >
            Lebih dari sekadar liburan — ini{' '}
            <em className="font-serif font-medium italic tracking-normal text-white">
              perspektif baru
            </em>{' '}
            Nusantara.
          </h1>

          <p
            className="animate-hero-up mt-6 max-w-xl text-sm leading-relaxed text-slate-200/95 sm:text-base"
            style={{ animationDelay: '180ms' }}
          >
            Partner perjalanan domestik untuk study tour sekolah, corporate trip
            perusahaan, serta wisata individu dan keluarga ke seluruh destinasi
            terbaik Indonesia.
          </p>

          {/* CTA Ganda */}
          <div
            className="animate-hero-up mt-8 flex flex-wrap items-center gap-3.5"
            style={{ animationDelay: '260ms' }}
          >
            <a
              href="#tours"
              className="inline-flex items-center gap-2 rounded-full bg-crimson px-6 py-3 text-sm font-semibold text-white shadow-lg transition-all duration-300 hover:-translate-y-0.5 hover:bg-crimson-hover hover:shadow-xl active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-crimson"
            >
              <span>Jelajahi Paket Wisata</span>
              <ArrowRight className="h-4 w-4" />
            </a>

            <a
              href={waUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/10 px-6 py-3 text-sm font-semibold text-white backdrop-blur-sm transition-all duration-300 hover:-translate-y-0.5 hover:bg-white/20 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              <MessageCircle className="h-4 w-4" />
              <span>Hubungi WhatsApp</span>
            </a>
          </div>

          {/* Social Proof Ringkas */}
          <div
            className="animate-hero-up mt-9 flex items-center gap-3.5"
            style={{ animationDelay: '340ms' }}
          >
            <div className="flex -space-x-2.5" aria-hidden="true">
              {AVATAR_PLACEHOLDERS.map((avatar) => (
                <span
                  key={avatar.label}
                  className={`flex h-9 w-9 items-center justify-center rounded-full border-2 border-[#0b203f] text-[11px] font-bold shadow-xs ${avatar.className}`}
                >
                  {avatar.label}
                </span>
              ))}
            </div>

            <div className="text-xs leading-snug">
              <p className="font-bold text-white">
                {pesertaStat} peserta &amp; {instansiStat} instansi
              </p>
              <p className="text-slate-300">
                Rating kepuasan rata-rata {ratingStat}
              </p>
            </div>
          </div>
        </div>

        {/* Kolom Kanan: Catatan Tangan + Floating Card Putih */}
        <div
          className="animate-hero-up relative lg:col-span-5"
          style={{ animationDelay: '220ms' }}
        >
          <div className="mx-auto max-w-[390px] lg:mr-0 lg:ml-auto">
            <div
              className="animate-hero-float mb-2.5 flex justify-end pr-4 select-none"
              aria-hidden="true"
            >
              <span className="-rotate-6 font-hand text-2xl font-bold tracking-wide text-white/90 sm:text-[26px]">
                Mulai petualangan! &#8599;
              </span>
            </div>

            {/* Kartu Putih Polaroid */}
            <TiltCard maxTilt={9} scale={1.02} className="rounded-[26px]">
              <article className="overflow-hidden rounded-[26px] bg-white p-3.5 shadow-[0_24px_60px_rgba(6,19,39,0.45)]">
              {/* Foto Kartu Kanan (/public/images/bromo.jpg) */}
              <div className="relative aspect-[4/3] overflow-hidden rounded-[18px] bg-slate-100">
                <img
                  src={cardTour.image}
                  alt={cardTour.title}
                  className="h-full w-full object-cover transition duration-500 hover:scale-105"
                />
                <span className="absolute bottom-3 left-3 inline-flex items-center gap-1.5 rounded-full bg-navy-deep/80 px-3 py-1 text-[11px] font-semibold text-white backdrop-blur-sm">
                  <MapPin className="h-3 w-3 text-crimson-soft" />
                  <span>{cardTour.destination}</span>
                </span>
              </div>

              <div className="px-1.5 pt-4 pb-1.5">
                <h2 className="font-display text-lg font-bold text-navy sm:text-xl">
                  {cardTour.title}
                </h2>
                <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-slate-500 sm:text-[13px]">
                  {cardTour.summary}
                </p>

                <div className="mt-4 flex items-center justify-between gap-3">
                  <div>
                    <p className="text-[11px] font-medium text-slate-400">
                      {formatDurationShort(cardTour.duration)} &middot; Mulai dari
                    </p>
                    <p className="font-display text-lg font-extrabold text-crimson">
                      {formatRupiah(cardTour.price)}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => onSelectTour?.(cardTour)}
                    aria-label={`Lihat detail paket ${cardTour.title}`}
                    className="flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-full bg-navy text-white shadow-sm transition hover:scale-105 hover:bg-crimson focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-crimson"
                  >
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
              </article>
            </TiltCard>
          </div>
        </div>
      </div>

      {/* Wave Putih Berlapis di Dasar Hero */}
      <div
        className="pointer-events-none absolute right-0 -bottom-px left-0 z-10 overflow-hidden leading-none"
        aria-hidden="true"
      >
        <svg
          viewBox="0 0 1440 110"
          preserveAspectRatio="none"
          className="block h-14 w-full sm:h-20 md:h-24"
        >
          <path
            d="M0,58 C340,94 740,92 1080,58 C1260,40 1370,32 1440,28 L1440,110 L0,110 Z"
            fill="#ffffff"
            fillOpacity="0.28"
          />
          <path
            d="M0,74 C360,104 760,98 1100,66 C1260,51 1370,44 1440,42 L1440,110 L0,110 Z"
            fill="#ffffff"
          />
        </svg>
      </div>
    </section>
  );
}