export const ABOUT_TABS = [
  {
    id: 'visi',
    label: 'Visi',
    heading: 'Menjadi mitra perjalanan domestik pilihan yang transparan dan berdampak.',
    description:
      'Kami percaya perjalanan yang baik bukan sekadar berpindah kota, melainkan membangun wawasan baru bagi siswa, kekompakan bagi tim kerja, serta kenangan berharga bagi setiap keluarga.',
    points: [
      'Mengutamakan keselamatan dan kenyamanan peserta di setiap rute.',
      'Menyajikan informasi paket dan estimasi biaya secara terbuka.',
      'Mendorong keterlibatan pemandu serta pelaku usaha lokal di destinasi.',
    ],
  },
  {
    id: 'misi',
    label: 'Misi',
    heading: 'Menghadirkan layanan terstruktur dari tahap perencanaan hingga kepulangan.',
    description:
      'Setiap jadwal perjalanan dirancang menyesuaikan anggaran, jumlah peserta, serta tujuan kegiatan — tanpa paket yang kaku atau biaya tersembunyi.',
    points: [
      'Menyediakan konsultasi itinerary cepat dan responsif melalui WhatsApp.',
      'Bekerja sama dengan armada, akomodasi, dan pemandu berizin resmi.',
      'Memberikan pendampingan tour leader sejak titik kumpul sampai pulang.',
    ],
  },
  {
    id: 'nilai',
    label: 'Nilai',
    heading: 'Empat prinsip kerja yang menjaga kepercayaan rombongan kami.',
    description:
      'Seluruh keputusan operasional — mulai dari pemilihan bus, hotel, hingga jadwal istirahat — berpijak pada standar kualitas yang konsisten.',
    points: [
      'Amanah & tepat waktu sesuai jadwal yang disepakati bersama.',
      'Komunikasi hangat, jelas, dan mudah dijangkau sebelum maupun saat trip.',
      'Fleksibel menyesuaikan kebutuhan khusus sekolah, kantor, dan keluarga.',
    ],
  },
];

export const VALUE_PILLARS = [
  {
    id: 'terpercaya',
    title: 'Aman & Berizin',
    subtitle: 'Armada standar & asuransi perjalanan',
    iconName: 'ShieldCheck',
  },
  {
    id: 'lokal',
    title: 'Pemandu Lokal',
    subtitle: 'Tour leader ramah & hafal rute',
    iconName: 'Compass',
  },
  {
    id: 'fleksibel',
    title: 'Grup Fleksibel',
    subtitle: 'Bisa skala kecil hingga ratusan peserta',
    iconName: 'Users',
  },
  {
    id: 'transparan',
    title: 'Biaya Jelas',
    subtitle: 'Rincian fasilitas lengkap di awal',
    iconName: 'HeartHandshake',
  },
];

// 3 layanan utama brief + 1 kartu Custom/Open Trip agar grid 4 kolom tetap seimbang
export const SERVICES = [
  {
    id: 'educational-trip',
    title: 'Educational Trip / Study Tour',
    shortDesc: 'Perjalanan edukatif sekolah, kunjungan kampus, dan observasi budaya.',
    iconName: 'GraduationCap',
    image: '/images/yogyakarta.jpg',
    audience: 'Sekolah (SMP/SMA/SMK), Universitas & Komunitas Pelajar',
    overview:
      'Dirancang khusus untuk kebutuhan akademik dan rekreatif institusi pendidikan, termasuk pengurusan surat izin kunjungan, pendampingan guru, serta kontrol keamanan siswa.',
    highlights: [
      'Koordinasi jadwal kunjungan kampus, museum, atau industri',
      'Rasio tour leader dan pengawasan peserta yang terjaga',
      'Penyesuaian menu makanan halal dan ramah siswa',
      'Dokumentasi rapi untuk laporan kegiatan sekolah',
    ],
  },
  {
    id: 'corporate-trip',
    title: 'Corporate Trip & Gathering',
    shortDesc: 'Rapat kerja, outing tahunan, dan team building perusahaan.',
    iconName: 'Briefcase',
    image: '/images/bromo.jpg',
    audience: 'Perusahaan, BUMN, Startup & Organisasi',
    overview:
      'Membantu perusahaan menjaga semangat dan kekompakan tim lewat rangkaian outing terencana — mulai dari sewa ruang rapat, outbound, hingga acara makan malam bersama.',
    highlights: [
      'Opsi fasilitator team building & susunan acara custom',
      'Pengaturan kamar hotel serta kebutuhan ruang meeting',
      'Penerbitan penawaran dan laporan biaya yang transparan',
      'Dukungan armada eksekutif untuk kenyamanan perjalanan',
    ],
  },
  {
    id: 'personal-group',
    title: 'Personal & Group Travel',
    shortDesc: 'Liburan keluarga, reuni, dan private trip sesuai jadwalmu.',
    iconName: 'Palmtree',
    image: '/images/labuan-bajo.jpg',
    audience: 'Keluarga, Sahabat, Komunitas & Wisatawan Individu',
    overview:
      'Solusi praktis bagi kamu yang ingin berlibur ke destinasi domestik tanpa repot mengurus penginapan, transportasi lokal, dan urutan destinasi satu per satu.',
    highlights: [
      'Bebas menentukan tanggal berangkat dan ritme perjalanan',
      'Rekomendasi hotel serta kuliner sesuai preferensi grup',
      'Pilihan mobil pribadi, hiace, hingga kapal wisata',
      'Pendampingan konsultasi langsung sebelum hari H',
    ],
  },
  {
    id: 'custom-itinerary',
    title: 'Custom Trip & Event',
    shortDesc: 'Rute multi-kota dan permintaan khusus sesuai anggaran.',
    iconName: 'Sparkles',
    image: '/images/raja-ampat.jpg',
    audience: 'Instansi, Komunitas Hobi & Rombongan Khusus',
    overview:
      'Punya destinasi impian yang belum tercantum di katalog? Tim kami menyusun rancangan rute, hitungan durasi, dan simulasi fasilitas dari nol mengikuti kebutuhanmu.',
    highlights: [
      'Bebas menggabungkan beberapa destinasi dalam satu rute',
      'Estimasi anggaran disesuaikan target biaya per peserta',
      'Opsi tambahan fotografer, banner, atau merchandise trip',
      'Revisi itinerary fleksibel sebelum konfirmasi akhir',
    ],
  },
];