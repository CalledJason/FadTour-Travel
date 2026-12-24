import { useEffect, useMemo, useRef, useState } from 'react';
import {
  Check,
  Clock,
  Copy,
  Info,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Send,
} from 'lucide-react';
import { AGENCY_CONFIG } from '../../data/config.js';
import { TOUR_PACKAGES } from '../../data/tours.js';
import {
  buildInquiryMessage,
  buildQuickInquiryUrl,
  buildWhatsAppUrl,
} from '../../utils/whatsapp.js';

const CUSTOM_OPTION = 'Custom Trip / Belum Memilih Paket';

function getTodayLocalISO() {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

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

export default function ContactSection({ preselectedPackage = '' }) {
  const [formData, setFormData] = useState({
    name: '',
    institution: '',
    packageName: preselectedPackage || TOUR_PACKAGES[0]?.title || CUSTOM_OPTION,
    participants: '',
    departureDate: '',
    notes: '',
  });
  const [copied, setCopied] = useState(false);
  const [submittedUrl, setSubmittedUrl] = useState('');
  const copyTimerRef = useRef(null);

  const minDate = useMemo(() => getTodayLocalISO(), []);

  useEffect(() => {
    if (preselectedPackage) {
      setFormData((prev) => ({
        ...prev,
        packageName: preselectedPackage,
      }));
    }
  }, [preselectedPackage]);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
    };
  }, []);

  const previewMessage = useMemo(
    () => buildInquiryMessage(formData, AGENCY_CONFIG.name),
    [formData]
  );

  const directWaUrl = useMemo(
    () =>
      buildQuickInquiryUrl(
        AGENCY_CONFIG.whatsappNumber,
        'rencana perjalanan wisata domestik',
        AGENCY_CONFIG.name
      ),
    []
  );

  const socialItems = [
    { label: 'Instagram', href: AGENCY_CONFIG.socials.instagram, icon: InstagramIcon },
    { label: 'TikTok', href: AGENCY_CONFIG.socials.tiktok, icon: TikTokIcon },
    { label: 'Facebook', href: AGENCY_CONFIG.socials.facebook, icon: FacebookIcon },
  ];

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (submittedUrl) setSubmittedUrl('');
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(previewMessage);
      setCopied(true);
      if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
      copyTimerRef.current = setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const waUrl = buildWhatsAppUrl(AGENCY_CONFIG.whatsappNumber, previewMessage);
    setSubmittedUrl(waUrl);
    window.open(waUrl, '_blank', 'noopener,noreferrer');
  };

  const inputClass =
    'mt-1.5 w-full rounded-xl border border-slate-200 bg-surface px-4 py-2.5 text-sm text-navy placeholder:text-slate-400 transition focus:border-navy focus:bg-white focus:outline-none focus:ring-2 focus:ring-navy/15';

  return (
    <section id="contact" className="bg-navy py-20 sm:py-24 lg:py-28">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:items-start lg:gap-10 lg:px-8">
        <div className="lg:col-span-5">
          <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-1.5 text-xs font-semibold tracking-wider text-white uppercase">
            <span className="h-2 w-2 rounded-full bg-crimson" aria-hidden="true" />
            <span>Hubungi Kami</span>
          </div>

          <h2 className="mt-5 font-display text-3xl leading-tight font-extrabold tracking-tight text-white sm:text-4xl">
            Siap merencanakan perjalanan bersama {AGENCY_CONFIG.shortName}?
          </h2>

          <p className="mt-4 text-sm leading-relaxed text-slate-300 sm:text-base">
            Isi formulir singkat di samping untuk membuat draf pesan WhatsApp
            otomatis, atau hubungi tim kami langsung pada jam operasional.
          </p>

          <ul className="mt-8 space-y-5 text-sm text-slate-200">
            <li className="flex items-start gap-4">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-white/10 text-crimson-soft">
                <MapPin className="h-5 w-5" />
              </div>
              <div>
                <p className="font-display font-bold text-white">Alamat Kantor</p>
                <p className="mt-0.5 leading-relaxed text-slate-300">
                  {AGENCY_CONFIG.address}
                </p>
              </div>
            </li>

            <li className="flex items-start gap-4">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-white/10 text-crimson-soft">
                <Phone className="h-5 w-5" />
              </div>
              <div>
                <p className="font-display font-bold text-white">Telepon &amp; WhatsApp</p>
                <a
                  href={directWaUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-0.5 inline-block text-slate-300 transition hover:text-white"
                >
                  {AGENCY_CONFIG.phoneDisplay}
                </a>
              </div>
            </li>

            <li className="flex items-start gap-4">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-white/10 text-crimson-soft">
                <Mail className="h-5 w-5" />
              </div>
              <div>
                <p className="font-display font-bold text-white">Email</p>
                <a
                  href={`mailto:${AGENCY_CONFIG.email}`}
                  className="mt-0.5 inline-block text-slate-300 transition hover:text-white"
                >
                  {AGENCY_CONFIG.email}
                </a>
              </div>
            </li>

            <li className="flex items-start gap-4">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-white/10 text-crimson-soft">
                <Clock className="h-5 w-5" />
              </div>
              <div>
                <p className="font-display font-bold text-white">Jam Layanan</p>
                <p className="mt-0.5 text-slate-300">
                  {AGENCY_CONFIG.operationalHours}
                </p>
              </div>
            </li>
          </ul>

          <div className="mt-9 flex flex-wrap items-center gap-4 border-t border-white/15 pt-7">
            <a
              href={directWaUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-navy shadow-md transition hover:bg-crimson hover:text-white"
            >
              <MessageCircle className="h-4 w-4" />
              <span>Chat Langsung</span>
            </a>

            <div className="flex items-center gap-2.5">
              {socialItems.map(({ label, href, icon: Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/10 text-white transition hover:border-crimson hover:bg-crimson"
                >
                  <Icon />
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="lg:col-span-7">
          <div className="rounded-3xl bg-white p-6 shadow-2xl sm:p-8">
            <h3 className="font-display text-2xl font-bold text-navy">
              Formulir Inquiry Perjalanan
            </h3>
            <p className="mt-1.5 text-sm text-slate-500">
              Lengkapi kebutuhan rombongan kamu untuk mendapatkan estimasi biaya
              dan ketersediaan jadwal.
            </p>

            <form onSubmit={handleSubmit} className="mt-6 space-y-4">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="inquiry-name"
                    className="block text-xs font-semibold text-navy"
                  >
                    Nama Lengkap <span className="text-crimson">*</span>
                  </label>
                  <input
                    id="inquiry-name"
                    type="text"
                    name="name"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Contoh: Budi Santoso"
                    className={inputClass}
                  />
                </div>

                <div>
                  <label
                    htmlFor="inquiry-institution"
                    className="block text-xs font-semibold text-navy"
                  >
                    Institusi / Organisasi{' '}
                    <span className="font-normal text-slate-400">(opsional)</span>
                  </label>
                  <input
                    id="inquiry-institution"
                    type="text"
                    name="institution"
                    value={formData.institution}
                    onChange={handleChange}
                    placeholder="Contoh: SMAN 1 Gresik"
                    className={inputClass}
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="inquiry-package"
                  className="block text-xs font-semibold text-navy"
                >
                  Paket Wisata yang Diminati <span className="text-crimson">*</span>
                </label>
                <select
                  id="inquiry-package"
                  name="packageName"
                  required
                  value={formData.packageName}
                  onChange={handleChange}
                  className={inputClass}
                >
                  {TOUR_PACKAGES.map((pkg) => (
                    <option key={pkg.id} value={pkg.title}>
                      {pkg.title} ({pkg.duration})
                    </option>
                  ))}
                  <option value={CUSTOM_OPTION}>{CUSTOM_OPTION}</option>
                </select>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="inquiry-participants"
                    className="block text-xs font-semibold text-navy"
                  >
                    Jumlah Peserta <span className="text-crimson">*</span>
                  </label>
                  <input
                    id="inquiry-participants"
                    type="number"
                    name="participants"
                    min="1"
                    required
                    value={formData.participants}
                    onChange={handleChange}
                    placeholder="Contoh: 40"
                    className={inputClass}
                  />
                </div>

                <div>
                  <label
                    htmlFor="inquiry-date"
                    className="block text-xs font-semibold text-navy"
                  >
                    Rencana Tanggal Berangkat <span className="text-crimson">*</span>
                  </label>
                  <input
                    id="inquiry-date"
                    type="date"
                    name="departureDate"
                    min={minDate}
                    required
                    value={formData.departureDate}
                    onChange={handleChange}
                    className={inputClass}
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="inquiry-notes"
                  className="block text-xs font-semibold text-navy"
                >
                  Catatan Tambahan{' '}
                  <span className="font-normal text-slate-400">(opsional)</span>
                </label>
                <textarea
                  id="inquiry-notes"
                  name="notes"
                  rows="3"
                  value={formData.notes}
                  onChange={handleChange}
                  placeholder="Contoh: Request titik jemput di sekolah, tambahan makan malam, atau kunjungan kampus tertentu."
                  className={inputClass}
                />
              </div>

              <div className="rounded-2xl border border-slate-200 bg-surface-alt/65 p-4">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-bold tracking-wide text-navy uppercase">
                    Pratinjau Pesan WhatsApp
                  </span>
                  <button
                    type="button"
                    onClick={handleCopy}
                    className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-slate-200 bg-white px-3 py-1 text-xs font-semibold text-navy transition hover:border-navy"
                  >
                    {copied ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-emerald-600" />
                        <span className="text-emerald-700">Tersalin</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" />
                        <span>Salin Pesan</span>
                      </>
                    )}
                  </button>
                </div>

                <pre className="mt-2.5 max-h-40 overflow-y-auto whitespace-pre-wrap font-body text-xs leading-relaxed text-slate-700">
                  {previewMessage}
                </pre>
              </div>

              <button
                type="submit"
                className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-crimson px-6 py-3.5 text-sm font-semibold text-white shadow-md transition hover:bg-crimson-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-crimson"
              >
                <Send className="h-4 w-4" />
                <span>Kirim Inquiry via WhatsApp</span>
              </button>

              {submittedUrl && (
                <div className="rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-xs text-emerald-800">
                  WhatsApp telah dibuka di tab baru. Jika pop-up terblokir oleh
                  browser,{' '}
                  <a
                    href={submittedUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-bold underline"
                  >
                    klik tautan ini untuk mengirim pesan
                  </a>
                  .
                </div>
              )}

              <p className="flex items-start gap-2 text-xs leading-relaxed text-slate-500">
                <Info className="mt-0.5 h-3.5 w-3.5 shrink-0 text-navy-soft" />
                <span>
                  Formulir ini tidak menyimpan data ke database dan tidak
                  memproses pemesanan otomatis; seluruh pesan dikirim langsung
                  melalui aplikasi WhatsApp kamu.
                </span>
              </p>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}