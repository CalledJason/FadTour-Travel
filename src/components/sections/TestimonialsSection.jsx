import { Quote, Star } from 'lucide-react';
import { TESTIMONIALS } from '../../data/socialProof.js';
import Reveal from '../ui/Reveal.jsx';
import TiltCard from '../ui/TiltCard.jsx';

export default function TestimonialsSection() {
  return (
    <section id="testimonials" className="bg-white py-20 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal variant="up" className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-bold tracking-[0.2em] text-crimson uppercase">
              Testimoni Pelanggan
            </p>
            <h2 className="mt-3 font-display text-3xl leading-tight font-extrabold tracking-tight text-navy sm:text-4xl">
              Pengalaman rombongan yang telah berangkat.
            </h2>
          </div>

          <p className="text-sm text-slate-500">
            Ulasan dari perwakilan sekolah, perusahaan, dan keluarga.
          </p>
        </Reveal>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
          {TESTIMONIALS.map((item, idx) => {
            const avatarColor =
              idx % 2 === 0 ? 'bg-navy text-white' : 'bg-crimson text-white';

            return (
              <Reveal key={item.id} variant="up" delay={idx * 90} className="h-full">
                <TiltCard maxTilt={6} scale={1.015} className="h-full rounded-3xl">
                  <figure className="flex h-full flex-col justify-between rounded-3xl border border-slate-200/80 bg-surface p-6 shadow-sm transition-shadow duration-300 ease-out hover:shadow-md sm:p-7">
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <div
                      className="flex items-center gap-0.5"
                      aria-label={`Rating ${item.rating} dari 5 bintang`}
                    >
                      {Array.from({ length: item.rating }).map((_, starIdx) => (
                        <Star
                          key={starIdx}
                          className="h-4 w-4 fill-amber-400 text-amber-400"
                        />
                      ))}
                    </div>
                    <Quote
                      className="h-6 w-6 text-navy/15"
                      aria-hidden="true"
                    />
                  </div>

                  <blockquote className="mt-5 text-sm leading-relaxed text-slate-700 sm:text-[15px]">
                    &ldquo;{item.quote}&rdquo;
                  </blockquote>
                </div>

                <figcaption className="mt-6 flex items-center gap-3.5 border-t border-slate-200/70 pt-5">
                  <div
                    className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-full font-display text-sm font-bold ${avatarColor}`}
                    aria-hidden="true"
                  >
                    {item.initials}
                  </div>
                  <div className="min-w-0">
                    <p className="truncate font-display text-sm font-bold text-navy">
                      {item.name}
                    </p>
                    <p className="truncate text-xs text-slate-500">
                      {item.role}
                    </p>
                    <p className="mt-0.5 truncate text-[11px] font-semibold text-crimson">
                      {item.trip}
                    </p>
                  </div>
                </figcaption>
                  </figure>
                </TiltCard>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}