import {
  ArrowUpRight,
  Clock,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
} from 'lucide-react';
import { AGENCY_CONFIG } from '../../data/config.js';
import { SERVICES } from '../../data/company.js';
import { buildQuickInquiryUrl } from '../../utils/whatsapp.js';

const FOOTER_LINKS = [
  { label: 'Beranda', href: '#home' },
  { label: 'Tentang Kami', href: '#about' },
  { label: 'Paket Wisata', href: '#tours' },
  { label: 'Layanan', href: '#services' },
  { label: 'Galeri & Testimoni', href: '#gallery' },
  { label: 'Kontak & Inquiry', href: '#contact' },
];

function InstagramIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-4.5 w-4.5" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
      <rect x="2" y="2" width="20" height="20" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}

function TikTokIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-4.5 w-4.5" fill="currentColor" aria-hidden="true">
      <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64c.29 0 .58.04.86.12V9.4a6.33 6.33 0 0 0-.86-.06A6.34 6.34 0 0 0 3.14 15.7a6.34 6.34 0 0 0 10.82 4.48 6.27 6.27 0 0 0 1.86-4.48V8.74a8.24 8.24 0 0 0 4.81 1.54V6.84a4.85 4.85 0 0 1-1.04-.15Z" />
    </svg>
  );
}

function FacebookIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-4.5 w-4.5" fill="currentColor" aria-hidden="true">
      <path d="M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14c-.326-.043-1.557-.14-2.857-.14C11.928 2 10 3.657 10 6.7v2.8H7v4h3V22h4v-8.5Z" />
    </svg>
  );
}

export default function Footer() {
  const currentYear = new Date().getFullYear();
  const waUrl = buildQuickInquiryUrl(
    AGENCY_CONFIG.whatsappNumber,
    'informasi paket wisata domestik',
    AGENCY_CONFIG.name
  );

  const socialItems = [
    { label: 'Instagram', href: AGENCY_CONFIG.socials.instagram, icon: InstagramIcon },
    { label: 'TikTok', href: AGENCY_CONFIG.socials.tiktok, icon: TikTokIcon },
    { label: 'Facebook', href: AGENCY_CONFIG.socials.facebook, icon: FacebookIcon },
  ];

  return (
    <footer className="bg-navy-deep text-slate-300">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 sm:grid-cols-2 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <a href="#home" className="inline-flex items-center gap-2.5">
              <svg viewBox="0 0 36 36" className="h-9 w-9 shrink-0" aria-hidden="true">
                <rect width="36" height="36" rx="10" className="fill-navy-soft" />
                <path
                  d="M7 23c4-7 7.5-7 11-2s6.5 4 11-5"
                  fill="none"
                  stroke="white"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                />
                <circle cx="26.5" cy="11.5" r="3" className="fill-crimson" />
              </svg>
              <span className="font-display text-xl font-extrabold tracking-tight text-white">
                {AGENCY_CONFIG.shortName}
                <span className="ml-1 text-crimson">Travel</span>
              </span>
            </a>

            <p className="mt-4 max-w-sm text-sm leading-relaxed text-slate-400">
              {AGENCY_CONFIG.description}
            </p>

            <div className="mt-6 flex items-center gap-3">
              {socialItems.map(({ label, href, icon: Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/5 text-slate-200 transition hover:border-crimson hover:bg-crimson hover:text-white"
                >
                  <Icon />
                </a>
              ))}
            </div>
          </div>

          <div className="lg:col-span-2">
            <h3 className="font-display text-sm font-bold tracking-wider text-white uppercase">
              Navigasi
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {FOOTER_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-slate-400 transition hover:text-white"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-2">
            <h3 className="font-display text-sm font-bold tracking-wider text-white uppercase">
              Layanan
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {SERVICES.map((service) => (
                <li key={service.id}>
                  <a
                    href="#services"
                    className="text-slate-400 transition hover:text-white"
                  >
                    {service.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-4">
            <h3 className="font-display text-sm font-bold tracking-wider text-white uppercase">
              Kontak Kami
            </h3>
            <ul className="mt-4 space-y-3.5 text-sm text-slate-400">
              <li className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-crimson" />
                <span>{AGENCY_CONFIG.address}</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="h-4 w-4 shrink-0 text-crimson" />
                <a
                  href={waUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition hover:text-white"
                >
                  {AGENCY_CONFIG.phoneDisplay}
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="h-4 w-4 shrink-0 text-crimson" />
                <a
                  href={`mailto:${AGENCY_CONFIG.email}`}
                  className="transition hover:text-white"
                >
                  {AGENCY_CONFIG.email}
                </a>
              </li>
              <li className="flex items-start gap-3">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-crimson" />
                <span>{AGENCY_CONFIG.operationalHours}</span>
              </li>
            </ul>

            <a
              href={waUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex items-center gap-2 rounded-full bg-crimson px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-crimson-hover"
            >
              <MessageCircle className="h-4 w-4" />
              <span>Chat WhatsApp Sekarang</span>
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-8 text-xs text-slate-400 sm:flex-row">
          <p>
            &copy; {currentYear} {AGENCY_CONFIG.name}. Hak cipta dilindungi.
          </p>
          <p>Platform informasi &amp; katalog paket wisata domestik.</p>
        </div>
      </div>
    </footer>
  );
}