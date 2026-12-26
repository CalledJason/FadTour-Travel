import { useState } from 'react';
import {
  CheckCircle2,
  Compass,
  HeartHandshake,
  ShieldCheck,
  Users,
} from 'lucide-react';
import { ABOUT_TABS, VALUE_PILLARS } from '../../data/company.js';
import { TOUR_PACKAGES } from '../../data/tours.js';
import HandwrittenNote from '../ui/HandwrittenNote.jsx';
import Reveal from '../ui/Reveal.jsx';

const PILLAR_ICONS = {
  ShieldCheck,
  Compass,
  Users,
  HeartHandshake,
};

export default function AboutSection() {
  const [activeTabId, setActiveTabId] = useState(ABOUT_TABS[0]?.id || 'visi');
  const activeTab =
    ABOUT_TABS.find((tab) => tab.id === activeTabId) || ABOUT_TABS[0];

  const collageItems = TOUR_PACKAGES.slice(0, 3);

  return (
    <section id="about" className="bg-white py-20 sm:py-24 lg:py-28">
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:gap-16 lg:px-8">
        {/* Kolom Kiri: Bento Photo Collage */}
        <Reveal variant="up" className="relative lg:col-span-6">
          <div className="grid grid-cols-12 gap-4">
            {collageItems[0] && (
              <div className="col-span-7 overflow-hidden rounded-3xl bg-surface shadow-sm">
                <img
                  src={collageItems[0].image}
                  alt={collageItems[0].destination}
                  loading="lazy"
                  className="h-52 w-full object-cover transition duration-500 hover:scale-105 sm:h-60"
                />
              </div>
            )}

            {collageItems[1] && (
              <div className="col-span-5 overflow-hidden rounded-3xl bg-surface shadow-sm">
                <img
                  src={collageItems[1].image}
                  alt={collageItems[1].destination}
                  loading="lazy"
                  className="h-52 w-full object-cover transition duration-500 hover:scale-105 sm:h-60"
                />
              </div>
            )}

            {collageItems[2] && (
              <div className="relative col-span-12 overflow-hidden rounded-3xl bg-surface shadow-sm">
                <img
                  src={collageItems[2].image}
                  alt={collageItems[2].destination}
                  loading="lazy"
                  className="h-56 w-full object-cover transition duration-500 hover:scale-105 sm:h-64"
                />
                <div
                  className="absolute inset-0 bg-gradient-to-t from-navy-deep/70 via-transparent to-transparent"
                  aria-hidden="true"
                />
                <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between gap-4">
                  <div className="rounded-2xl bg-white/95 px-4 py-2.5 shadow-md backdrop-blur-sm">
                    <p className="text-[11px] font-semibold tracking-wider text-crimson uppercase">
                      Komitmen Kami
                    </p>
                    <p className="font-display text-sm font-bold text-navy">
                      Rute domestik terkurasi &amp; transparan
                    </p>
                  </div>
                </div>
              </div>
            )}
          </div>

          <div className="mt-3 hidden justify-end pr-4 sm:flex">
            <HandwrittenNote
              text="Perjalanan bermakna"
              color="crimson"
              rotate="rotate-2"
            />
          </div>
        </Reveal>

        {/* Kolom Kanan: Profil Perusahaan + Tabs Visi/Misi/Nilai */}
        <Reveal variant="up" delay={120} className="lg:col-span-6">
          <p className="text-xs font-bold tracking-[0.2em] text-crimson uppercase">
            Tentang Kami
          </p>

          <h2 className="mt-3 font-display text-3xl leading-tight font-extrabold tracking-tight text-navy sm:text-4xl">
            Mitra perjalanan yang mengutamakan kenyamanan dan kejelasan.
          </h2>

          {/* Tabs Navigasi */}
          <div
            role="tablist"
            aria-label="Profil perusahaan"
            className="mt-7 inline-flex rounded-full bg-surface p-1.5"
          >
            {ABOUT_TABS.map((tab) => {
              const isActive = tab.id === activeTabId;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveTabId(tab.id)}
                  className={`cursor-pointer rounded-full px-5 py-2 text-sm font-semibold transition ${
                    isActive
                      ? 'bg-navy text-white shadow-sm'
                      : 'text-slate-600 hover:text-navy'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          {/* Konten Tab Aktif */}
          {activeTab && (
            <div role="tabpanel" className="mt-6">
              <h3 className="font-display text-xl font-bold text-navy">
                {activeTab.heading}
              </h3>

              <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
                {activeTab.description}
              </p>

              <ul className="mt-5 space-y-3">
                {activeTab.points.map((point) => (
                  <li
                    key={point}
                    className="flex items-start gap-3 text-sm text-slate-700"
                  >
                    <CheckCircle2 className="mt-0.5 h-4.5 w-4.5 shrink-0 text-crimson" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* 4 Value Pillars */}
          <div className="mt-9 grid grid-cols-2 gap-4 border-t border-slate-200 pt-8 sm:grid-cols-4">
            {VALUE_PILLARS.map((pillar) => {
              const Icon = PILLAR_ICONS[pillar.iconName] || ShieldCheck;
              return (
                <div key={pillar.id} className="flex flex-col items-start">
                  <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-crimson-soft text-crimson">
                    <Icon className="h-5 w-5" />
                  </div>
                  <p className="mt-3 font-display text-sm font-bold text-navy">
                    {pillar.title}
                  </p>
                  <p className="mt-1 text-xs leading-snug text-slate-500">
                    {pillar.subtitle}
                  </p>
                </div>
              );
            })}
          </div>
        </Reveal>
      </div>
    </section>
  );
}