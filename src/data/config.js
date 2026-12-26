// Pusat konfigurasi identitas perusahaan (placeholder — sesuaikan dengan data asli)
export const AGENCY_CONFIG = {
  name: "FadTour Travel",
  shortName: "FadTour",
  tagline:
    "Lebih dari sekadar perjalanan — pengalaman domestik yang terencana.",
  description:
    "Mitra perjalanan wisata domestik untuk sekolah, perusahaan, dan rombongan keluarga dengan layanan transparan, armada berizin, dan tim pendamping berpengalaman.",
  // Format internasional tanpa '+' atau spasi (tetap aman jika terisi 08..., karena dibersihkan di utils/whatsapp.js)
  whatsappNumber: "0821-3156-8710",
  phoneDisplay: "0821-3156-8710",
  email: "fadtourtravel@gmail.com",
  address: "Jl. Usman Sadar Rusunawa Karangturi Gresik Jawatimur Indonesia",
  operationalHours: "Senin – Sabtu, 08.00 – 17.00 WIB",
  socials: {
    instagram: "https://instagram.com/fadtourtravel",
    tiktok: "https://tiktok.com/@fadtourtravel",
    facebook: "https://facebook.com/fadtourtravel",
  },
  stats: [
    { value: "120+", label: "Sekolah & Instansi" },
    { value: "15.000+", label: "Peserta Diberangkatkan" },
    { value: "4.9/5", label: "Rating Kepuasan" },
  ],
};
