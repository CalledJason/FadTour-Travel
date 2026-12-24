// Pusat konfigurasi identitas perusahaan (placeholder — sesuaikan dengan data asli)
export const AGENCY_CONFIG = {
  name: 'FadTour Travel',
  shortName: 'FadTour',
  tagline: 'Lebih dari sekadar perjalanan — pengalaman domestik yang terencana.',
  description:
    'Mitra perjalanan wisata domestik untuk sekolah, perusahaan, dan rombongan keluarga dengan layanan transparan, armada berizin, dan tim pendamping berpengalaman.',
  // Format internasional tanpa '+' atau spasi (tetap aman jika terisi 08..., karena dibersihkan di utils/whatsapp.js)
  whatsappNumber: '6281234567890',
  phoneDisplay: '+62 812-3456-7890',
  email: 'halo@fadtourtravel.id',
  address: 'Jl. Contoh Raya No. 45, Surabaya, Jawa Timur 60111',
  operationalHours: 'Senin – Sabtu, 08.00 – 17.00 WIB',
  socials: {
    instagram: 'https://instagram.com/fadtourtravel',
    tiktok: 'https://tiktok.com/@fadtourtravel',
    facebook: 'https://facebook.com/fadtourtravel',
  },
  stats: [
    { value: '120+', label: 'Sekolah & Instansi' },
    { value: '15.000+', label: 'Peserta Diberangkatkan' },
    { value: '4.9/5', label: 'Rating Kepuasan' },
  ],
};