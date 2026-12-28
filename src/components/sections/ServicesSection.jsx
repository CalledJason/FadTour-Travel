import {
  ArrowRight,
  Briefcase,
  GraduationCap,
  Sparkles,
  TreePalm,
} from 'lucide-react';
import { SERVICES } from '../../data/company.js';
import HandwrittenNote from '../ui/HandwrittenNote.jsx';
import Reveal from '../ui/Reveal.jsx';
import TiltCard from '../ui/TiltCard.jsx';

const SERVICE_ICONS = {
  GraduationCap,
  Briefcase,
  Palmtree: TreePalm,
  TreePalm,
  Sparkles,
};

export default function ServicesSection({ onSelectService }) {
  return (
    <section id="services" className="bg-white py-20 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal variant="up" className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-bold tracking-[0.2em] text-crimson uppercase">
              Layanan Kami
            </p>
            <h2 className="mt-3 font-display text-3xl leading-tight font-extrabold tracking-tight text-navy sm:text-4xl">
              Pendampingan perjalanan sesuai karakter rombongan.
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
              Mulai dari study tour sekolah, outing perusahaan, hingga private
              trip keluarga — susunan acara disesuaikan tujuan dan anggaran.
            </p>
          </div>

          <a
            href="#contact"
            className="inline-flex shrink-0 items-center gap-1.5 text-sm font-semibold text-navy transition hover:text-crimson"
          >
            <span>Konsultasi kebutuhan</span>
            <ArrowRight className="h-4 w-4" />
          </a>
        </Reveal>

        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {SERVICES.map((service, idx) => {
            const Icon = SERVICE_ICONS[service.iconName] || Sparkles;

            return (
              <Reveal key={service.id} variant="up" delay={idx * 80}>
                <TiltCard maxTilt={8} scale={1.02} className="rounded-3xl">
                  <article
                    onClick={() => onSelectService?.(service)}
                    className="group relative flex min-h-[340px] cursor-pointer flex-col justify-between overflow-hidden rounded-3xl bg-navy p-5 shadow-md transition-shadow duration-300 ease-out hover:shadow-xl sm:min-h-[370px]"
                  >
                <img
                  src={service.image}
                  alt={service.title}
                  loading="lazy"
                  className="absolute inset-0 h-full w-full object-cover transition duration-500 group-hover:scale-105"
                />
                <div
                  className="absolute inset-0 bg-gradient-to-t from-navy-deep/95 via-navy/45 to-navy-deep/20"
                  aria-hidden="true"
                />

                <div className="relative z-10 flex h-12 w-12 items-center justify-center rounded-2xl bg-white text-navy shadow-md transition group-hover:bg-crimson group-hover:text-white">
                  <Icon className="h-5 w-5" />
                </div>

                <div className="relative z-10">
                  <h3 className="font-display text-xl leading-snug font-bold text-white">
                    {service.title}
                  </h3>
                  <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-slate-200 sm:text-sm">
                    {service.shortDesc}
                  </p>

                  <div className="mt-4 flex items-center justify-between gap-3">
                    <span className="text-xs font-semibold text-white/90">
                      Lihat rincian
                    </span>
                    <button
                      type="button"
                      onClick={(event) => {
                        event.stopPropagation();
                        onSelectService?.(service);
                      }}
                      aria-label={`Lihat rincian layanan ${service.title}`}
                      className="flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-full bg-white text-navy shadow-sm transition group-hover:bg-crimson group-hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                    >
                      <ArrowRight className="h-4 w-4" />
                    </button>
                  </div>
                </div>
                  </article>
                </TiltCard>
              </Reveal>
            );
          })}
        </div>

        <div className="mt-6 hidden justify-end pr-6 sm:flex">
          <HandwrittenNote
            text="Rute fleksibel, hati tenang"
            color="navy"
            rotate="-rotate-2"
          />
        </div>
      </div>
    </section>
  );
}