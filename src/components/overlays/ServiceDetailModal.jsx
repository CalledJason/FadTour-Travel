import {
  ArrowDown,
  Briefcase,
  CheckCircle2,
  GraduationCap,
  MessageCircle,
  Sparkles,
  TreePalm,
  Users,
} from 'lucide-react';
import { AGENCY_CONFIG } from '../../data/config.js';
import { buildQuickInquiryUrl } from '../../utils/whatsapp.js';
import Modal from '../ui/Modal.jsx';

const SERVICE_ICONS = {
  GraduationCap,
  Briefcase,
  Palmtree: TreePalm,
  TreePalm,
  Sparkles,
};

export default function ServiceDetailModal({
  service,
  onClose,
  onInquireService,
}) {
  const Icon = (service && SERVICE_ICONS[service.iconName]) || Sparkles;
  const waUrl = service
    ? buildQuickInquiryUrl(
        AGENCY_CONFIG.whatsappNumber,
        `layanan ${service.title}`,
        AGENCY_CONFIG.name
      )
    : '#';

  return (
    <Modal
      isOpen={Boolean(service)}
      onClose={onClose}
      title={service?.title || 'Detail layanan'}
      maxWidth="max-w-2xl"
    >
      {service && (
        <div>
          {/* Header Visual Layanan */}
          <div className="relative aspect-[16/9] overflow-hidden bg-navy sm:aspect-[21/10]">
            <img
              src={service.image}
              alt={service.title}
              className="h-full w-full object-cover"
            />
            <div
              className="absolute inset-0 bg-gradient-to-t from-navy-deep/92 via-navy/45 to-navy-deep/15"
              aria-hidden="true"
            />

            <div className="absolute right-0 bottom-0 left-0 flex items-end gap-4 p-5 sm:p-7">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-white text-navy shadow-md">
                <Icon className="h-6 w-6" />
              </div>
              <div>
                <p className="text-[11px] font-bold tracking-[0.18em] text-crimson-soft uppercase">
                  Layanan Perjalanan
                </p>
                <h2 className="mt-1 font-display text-2xl leading-tight font-extrabold text-white">
                  {service.title}
                </h2>
              </div>
            </div>
          </div>

          {/* Konten */}
          <div className="p-5 sm:p-7">
            <div className="inline-flex items-center gap-2 rounded-full bg-surface px-4 py-1.5 text-xs font-semibold text-navy">
              <Users className="h-3.5 w-3.5 text-crimson" />
              <span>{service.audience}</span>
            </div>

            <p className="mt-4 text-sm leading-relaxed text-slate-600 sm:text-base">
              {service.overview}
            </p>

            {service.highlights?.length > 0 && (
              <div className="mt-6">
                <h3 className="font-display text-base font-bold text-navy">
                  Keunggulan Layanan
                </h3>
                <ul className="mt-3 space-y-2.5">
                  {service.highlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm text-slate-700"
                    >
                      <CheckCircle2 className="mt-0.5 h-4.5 w-4.5 shrink-0 text-crimson" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <div className="mt-7 flex flex-col gap-2.5 border-t border-slate-200 pt-5 sm:flex-row sm:justify-end">
              <button
                type="button"
                onClick={() => onInquireService?.(service)}
                className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-full border border-navy/25 bg-white px-5 py-2.5 text-sm font-semibold text-navy transition hover:border-navy hover:bg-surface"
              >
                <span>Isi Form Inquiry</span>
                <ArrowDown className="h-4 w-4" />
              </button>

              <a
                href={waUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-crimson px-6 py-2.5 text-sm font-semibold text-white shadow-md transition hover:bg-crimson-hover"
              >
                <MessageCircle className="h-4 w-4" />
                <span>Konsultasi via WhatsApp</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </Modal>
  );
}