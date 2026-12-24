import { useEffect, useState } from 'react';
import { Menu, MessageCircle, X } from 'lucide-react';
import { AGENCY_CONFIG } from '../../data/config.js';
import { buildQuickInquiryUrl } from '../../utils/whatsapp.js';

const NAV_LINKS = [
  { label: 'Tentang Kami', href: '#about' },
  { label: 'Paket Wisata', href: '#tours' },
  { label: 'Layanan', href: '#services' },
  { label: 'Galeri', href: '#gallery' },
  { label: 'Kontak', href: '#contact' },
];

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const waUrl = buildQuickInquiryUrl(
    AGENCY_CONFIG.whatsappNumber,
    'rencana perjalanan wisata domestik',
    AGENCY_CONFIG.name
  );

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (!isMenuOpen) return undefined;

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setIsMenuOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isMenuOpen]);

  const useSolidBar = isScrolled || isMenuOpen;

  return (
    <header
      className={`fixed top-0 right-0 left-0 z-40 transition-all duration-300 ${
        useSolidBar
          ? 'border-b border-slate-200/80 bg-white/95 shadow-sm backdrop-blur-md'
          : 'bg-transparent'
      }`}
    >
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <a
          href="#home"
          onClick={() => setIsMenuOpen(false)}
          className="flex items-center gap-2.5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-crimson"
        >
          <svg
            viewBox="0 0 36 36"
            className="h-9 w-9 shrink-0"
            aria-hidden="true"
          >
            <rect
              width="36"
              height="36"
              rx="10"
              className={useSolidBar ? 'fill-navy' : 'fill-white/15'}
            />
            <path
              d="M7 23c4-7 7.5-7 11-2s6.5 4 11-5"
              fill="none"
              stroke="white"
              strokeWidth="2.5"
              strokeLinecap="round"
            />
            <circle cx="26.5" cy="11.5" r="3" className="fill-crimson" />
          </svg>
          <span className="font-display text-xl font-extrabold tracking-tight">
            <span className={useSolidBar ? 'text-navy' : 'text-white'}>
              {AGENCY_CONFIG.shortName}
            </span>
            <span className="ml-1 text-crimson">Travel</span>
          </span>
        </a>

        <nav aria-label="Navigasi utama" className="hidden items-center gap-7 lg:flex">
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className={`text-sm font-medium transition hover:text-crimson ${
                useSolidBar ? 'text-slate-700' : 'text-white/90'
              }`}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="hidden lg:block">
          <a
            href={waUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-crimson px-5 py-2.5 text-sm font-semibold text-white shadow-md transition hover:bg-crimson-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-crimson"
          >
            <MessageCircle className="h-4 w-4" />
            <span>Tanya via WA</span>
          </a>
        </div>

        <button
          type="button"
          onClick={() => setIsMenuOpen((prev) => !prev)}
          aria-label={isMenuOpen ? 'Tutup menu navigasi' : 'Buka menu navigasi'}
          aria-expanded={isMenuOpen}
          className={`flex h-10 w-10 cursor-pointer items-center justify-center rounded-xl transition lg:hidden ${
            useSolidBar
              ? 'text-navy hover:bg-slate-100'
              : 'bg-white/10 text-white hover:bg-white/20'
          }`}
        >
          {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {isMenuOpen && (
        <div className="border-t border-slate-200 bg-white px-4 pt-3 pb-6 shadow-lg lg:hidden">
          <nav aria-label="Navigasi mobile" className="flex flex-col gap-1">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setIsMenuOpen(false)}
                className="rounded-xl px-3 py-2.5 text-sm font-medium text-navy transition hover:bg-surface hover:text-crimson"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <a
            href={waUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setIsMenuOpen(false)}
            className="mt-4 flex w-full items-center justify-center gap-2 rounded-full bg-crimson px-5 py-3 text-sm font-semibold text-white transition hover:bg-crimson-hover"
          >
            <MessageCircle className="h-4 w-4" />
            <span>Konsultasi via WhatsApp</span>
          </a>
        </div>
      )}
    </header>
  );
}