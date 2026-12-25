import {
  ArrowDown,
  CheckCircle2,
  Clock,
  MapPin,
  MessageCircle,
  Users,
} from 'lucide-react';
import { AGENCY_CONFIG } from '../../data/config.js';
import { formatRupiah } from '../../utils/format.js';
import { buildQuickInquiryUrl } from '../../utils/whatsapp.js';
import Modal from '../ui/Modal.jsx';

export default function TourDetailModal({ tour, onClose, onInquireTour }) {
  const waUrl = tour
    ? buildQuickInquiryUrl(AGENCY_CONFIG.whatsappNumber, tour.title, AGENCY_CONFIG.name)
    : '#';

  return (
    <Modal
      isOpen={Boolean(tour)}
      onClose={onClose}
      title={tour?.title || 'Detail paket wisata'}
      maxWidth="max-w-3xl"
    >
      {tour && (
        <div>
          {/* Banner Foto Paket */}
          <div className="relative aspect-[16/9] overflow-hidden bg-navy sm:aspect-[21/10]">
            <img
              src={tour.image}
              alt={tour.title}
              className="h-full w-full object-cover"
            />
            <div
              className="absolute inset-0 bg-gradient-to-t from-navy-deep/92 via-navy/35 to-navy-deep/15"
              aria-hidden="true"
            />

            <div className="absolute top-4 left-4 flex flex-wrap items-center gap-2 pr-14">
              {tour.badge && (
                <span className="rounded-full bg-crimson px-3 py-1 text-xs font-semibold text-white shadow-sm">
                  {tour.badge}
                </span>
              )}
              <span className="rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-navy backdrop-blur-sm">
                {tour.category}
              </span>
            </div>

            <div className="absolute right-0 bottom-0 left-0 p-5 sm:p-7">
              <div className="flex items-center gap-1.5 text-xs font-medium text-slate-200">
                <MapPin className="h-3.5 w-3.5 text-crimson-soft" />
                <span>{tour.destination}</span>
              </div>
              <h2 className="mt-1.5 font-display text-2xl leading-tight font-extrabold text-white sm:text-3xl">
                {tour.title}
              </h2>
            </div>
          </div>

          {/* Isi Detail Paket */}
          <div className="p-5 sm:p-7">
            {/* Ringkasan Metadata */}
            <div className="grid grid-cols-1 gap-3 rounded-2xl border border-slate-200/80 bg-surface p-4 sm:grid-cols-3">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-navy shadow-xs">
                  <Clock className="h-4.5 w-4.5" />
                </div>
                <div>
                  <p className="text-[11px] font-medium text-slate-400 uppercase">
                    Durasi
                  </p>
                  <p className="text-sm font-bold text-navy">{tour.duration}</p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-navy shadow-xs">
                  <Users className="h-4.5 w-4.5" />
                </div>
                <div>
                  <p className="text-[11px] font-medium text-slate-400 uppercase">
                    Kapasitas
                  </p>
                  <p className="text-sm font-bold text-navy">{tour.groupSize}</p>
                </div>
              </div>

              <div className="flex flex-col justify-center sm:items-end">
                <p className="text-[11px] font-medium text-slate-400 uppercase">
                  Mulai dari
                </p>
                <p className="font-display text-xl font-extrabold text-crimson">
                  {formatRupiah(tour.price)}
                  <span className="ml-1 text-xs font-medium text-slate-500">
                    /org
                  </span>
                </p>
              </div>
            </div>

            {/* Deskripsi Singkat */}
            <p className="mt-5 text-sm leading-relaxed text-slate-600 sm:text-base">
              {tour.summary}
            </p>

            {/* Fasilitas Termasuk */}
            {tour.facilities?.length > 0 && (
              <div className="mt-7">
                <h3 className="font-display text-lg font-bold text-navy">
                  Fasilitas Termasuk
                </h3>
                <ul className="mt-3.5 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                  {tour.facilities.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 rounded-xl bg-surface px-3.5 py-2.5 text-sm text-slate-700"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-crimson" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Itinerary Harian */}
            {tour.itinerary?.length > 0 && (
              <div className="mt-7">
                <h3 className="font-display text-lg font-bold text-navy">
                  Rencana Perjalanan (Itinerary)
                </h3>
                <ol className="mt-4 space-y-4">
                  {tour.itinerary.map((step) => (
                    <li key={step.day} className="flex gap-4">
                      <span className="flex h-9 w-16 shrink-0 items-center justify-center rounded-full bg-navy text-xs font-bold text-white">
                        Hari {step.day}
                      </span>
                      <div className="border-b border-slate-100 pb-4 last:border-b-0">
                        <p className="font-display text-sm font-bold text-navy sm:text-base">
                          {step.title}
                        </p>
                        <p className="mt-1 text-sm leading-relaxed text-slate-600">
                          {step.desc}
                        </p>
                      </div>
                    </li>
                  ))}
                </ol>
              </div>
            )}

            {/* Footer Aksi */}
            <div className="mt-7 flex flex-col gap-3 border-t border-slate-200 pt-5 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-xs text-slate-500">
                Harga &amp; jadwal dapat disesuaikan jumlah peserta dan tanggal keberangkatan.
              </p>

              <div className="flex flex-col gap-2.5 sm:flex-row sm:shrink-0">
                <a
                  href={waUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-navy/25 bg-white px-5 py-2.5 text-sm font-semibold text-navy transition hover:border-navy hover:bg-surface"
                >
                  <MessageCircle className="h-4 w-4" />
                  <span>Chat WA</span>
                </a>

                <button
                  type="button"
                  onClick={() => onInquireTour?.(tour.title)}
                  className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-full bg-crimson px-6 py-2.5 text-sm font-semibold text-white shadow-md transition hover:bg-crimson-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-crimson"
                >
                  <span>Tanya Paket Ini</span>
                  <ArrowDown className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </Modal>
  );
}