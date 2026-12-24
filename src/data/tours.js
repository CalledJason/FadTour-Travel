export const TOUR_CATEGORIES = ['Semua', 'Study Tour', 'Corporate', 'Domestik'];

export const TOUR_PACKAGES = [
  {
    id: 'bali-heritage-island',
    title: 'Bali Explorer & Cultural Heritage',
    destination: 'Bali',
    category: 'Study Tour',
    duration: '4 Hari 3 Malam',
    groupSize: 'Min. 30 Peserta',
    price: 1850000,
    badge: 'Terpopuler',
    featured: true,
    image: '/images/bali.jpg',
    summary:
      'Kunjungan edukatif dan rekreasi pulau dengan perpaduan wisata bahari, budaya, serta sesi refleksi siswa di destinasi ikonik Bali.',
    facilities: [
      'Bus pariwisata AC eksekutif PP & penyeberangan feri',
      'Hotel bintang 3 (1 kamar isi 3–4 siswa / 2 pendamping)',
      'Makan 10x sesuai jadwal & snack keberangkatan',
      'Tiket masuk seluruh objek wisata & pertunjukan budaya',
      'Tour leader bersertifikat & dokumentasi foto/video',
      'Asuransi perjalanan & P3K dasar selama kegiatan',
    ],
    itinerary: [
      {
        day: 1,
        title: 'Keberangkatan & Perjalanan Darat',
        desc: 'Penjemputan di lokasi sekolah, pembagian snack, dan perjalanan malam menuju pelabuhan penyeberangan.',
      },
      {
        day: 2,
        title: 'Wisata Budaya & Pesisir Selatan',
        desc: 'Check-in hotel, kunjungan desa wisata, kawasan tebing Uluwatu, dan makan malam bersama.',
      },
      {
        day: 3,
        title: 'Eksplorasi Alam & Pusat Oleh-Oleh',
        desc: 'Aktivitas edukasi pertanian/seni lokal, pantai wisata, serta belanja cinderamata khas daerah.',
      },
      {
        day: 4,
        title: 'Check-out & Kembali ke Kota Asal',
        desc: 'Sarapan di hotel, perjalanan pulang, dan tiba kembali di sekolah pada malam hari.',
      },
    ],
  },
  {
    id: 'bromo-sunrise-gathering',
    title: 'Bromo Sunrise & Team Outbound',
    destination: 'Gunung Bromo, Jawa Timur',
    category: 'Corporate',
    duration: '2 Hari 1 Malam',
    groupSize: 'Min. 20 Peserta',
    price: 1150000,
    badge: 'Favorit Kantor',
    featured: true,
    image: '/images/bromo.jpg',
    summary:
      'Paket penyegaran tim perusahaan dengan aktivitas fun games di alam terbuka dan tur Jeep 4x4 mengejar matahari terbit di kaldera Bromo.',
    facilities: [
      'Transportasi bus/elf pariwisata AC PP',
      'Penginapan villa/hotel area pegunungan',
      'Armada Jeep 4x4 resmi (kapasitas 5–6 orang/jeep)',
      'Makan 4x + coffee break & sesi BBQ malam',
      'Fasilitator outbound & peralatan team building',
      'Dokumentasi kegiatan & banner perusahaan',
    ],
    itinerary: [
      {
        day: 1,
        title: 'Outbound & Malam Keakraban',
        desc: 'Perjalanan ke kawasan pegunungan, ice breaking, team building games, dan makan malam BBQ.',
      },
      {
        day: 2,
        title: 'Sunrise Tur Jeep & Kepulangan',
        desc: 'Berangkat dini hari menuju viewpoint sunrise, eksplorasi lautan pasir & kawah, sarapan, lalu pulang.',
      },
    ],
  },
  {
    id: 'labuan-bajo-sailing',
    title: 'Labuan Bajo Phinisi Escape',
    destination: 'Labuan Bajo, NTT',
    category: 'Domestik',
    duration: '3 Hari 2 Malam',
    groupSize: 'Min. 2 Peserta (Private / Grup)',
    price: 3950000,
    badge: 'Premium',
    featured: true,
    image: '/images/labuan-bajo.jpg',
    summary:
      'Petualangan bahari menyusuri pulau-pulau ikonik dengan kapal phinisi, trekking bukit savana Pulau Padar, dan snorkeling perairan jernih.',
    facilities: [
      'Antar-jemput bandara ke pelabuhan PP',
      'Kabin AC kapal phinisi selama 3H2M',
      'Makan penuh selama berlayar, air mineral, kopi & teh',
      'Peralatan snorkeling & pelampung standar keselamatan',
      'Local guide berpengalaman & dokumentasi drone/kamera',
    ],
    itinerary: [
      {
        day: 1,
        title: 'Mulai Berlayar & Sunset Laut',
        desc: 'Boarding kapal phinisi, trekking pulau pertama, snorkeling santai, dan menikmati senja di dek.',
      },
      {
        day: 2,
        title: 'Pulau Padar & Perairan Taman Nasional',
        desc: 'Trekking pagi Pulau Padar, kunjungan pantai berpasir unik, dan spot snorkeling terumbu karang.',
      },
      {
        day: 3,
        title: 'Snorkeling Terakhir & Kembali ke Dermaga',
        desc: 'Berburu foto pagi, kembali ke pelabuhan sekitar siang hari, dan transfer ke bandara.',
      },
    ],
  },
  {
    id: 'yogyakarta-edutrip',
    title: 'Yogyakarta Kampus & Heritage Tour',
    destination: 'Yogyakarta',
    category: 'Study Tour',
    duration: '3 Hari 2 Malam',
    groupSize: 'Min. 30 Peserta',
    price: 1290000,
    badge: 'Edukasi',
    featured: false,
    image: '/images/yogyakarta.jpg',
    summary:
      'Program study tour sekolah yang menggabungkan kunjungan kampus/instansi, sejarah candi, serta eksplorasi budaya dan kuliner khas Yogyakarta.',
    facilities: [
      'Bus pariwisata AC eksekutif PP',
      'Hotel bintang 3 di pusat kota (2 malam)',
      'Makan 7x & air mineral harian',
      'Tiket kunjungan candi, museum & koordinasi instansi',
      'Tour leader, spanduk rombongan & asuransi perjalanan',
    ],
    itinerary: [
      {
        day: 1,
        title: 'Kunjungan Instansi & Kota Lama',
        desc: 'Tiba pagi, sarapan, kunjungan kampus/perusahaan tujuan, check-in hotel, dan acara santai malam.',
      },
      {
        day: 2,
        title: 'Wisata Sejarah & Workshop Budaya',
        desc: 'Eksplorasi kompleks candi bersejarah, museum edukasi, serta sesi praktik batik/kerajinan lokal.',
      },
      {
        day: 3,
        title: 'Belanja Oleh-Oleh & Perjalanan Pulang',
        desc: 'Sarapan, kunjungan sentra bakpia dan kerajinan, lalu perjalanan kembali ke kota asal.',
      },
    ],
  },
  {
    id: 'bandung-corporate-retreat',
    title: 'Bandung Executive Retreat & City Tour',
    destination: 'Bandung, Jawa Barat',
    category: 'Corporate',
    duration: '3 Hari 2 Malam',
    groupSize: 'Min. 15 Peserta',
    price: 1750000,
    badge: 'Rekomendasi',
    featured: false,
    image: '/images/bandung.jpg',
    summary:
      'Rangkaian rapat kerja tahunan yang dipadukan wisata dataran tinggi sejuk, kuliner pilihan, dan kunjungan kreatif untuk tim perusahaan.',
    facilities: [
      'Transportasi executive coach / hiace luxury PP',
      'Hotel bintang 4 termasuk ruang meeting (half-day)',
      'Makan 6x, 2x coffee break & gala dinner sederhana',
      'Tiket masuk destinasi alam & wisata kota',
      'Tour leader & dokumentasi acara',
    ],
    itinerary: [
      {
        day: 1,
        title: 'Check-in & Sesi Rapat Kerja',
        desc: 'Kedatangan peserta, makan siang, sesi meeting internal perusahaan, dan makan malam bersama.',
      },
      {
        day: 2,
        title: 'Wisata Alam Dataran Tinggi',
        desc: 'Tur kebun teh, kawah/taman alam, kafe pemandangan kota, serta aktivitas kebersamaan tim.',
      },
      {
        day: 3,
        title: 'Kuliner Kota & Kepulangan',
        desc: 'Check-out, waktu bebas belanja oleh-oleh khas, lalu kembali ke kota asal.',
      },
    ],
  },
  {
    id: 'raja-ampat-expedition',
    title: 'Raja Ampat Island Hopping',
    destination: 'Raja Ampat, Papua Barat Daya',
    category: 'Domestik',
    duration: '4 Hari 3 Malam',
    groupSize: 'Min. 4 Peserta',
    price: 6850000,
    badge: 'Eksklusif',
    featured: false,
    image: '/images/raja-ampat.jpg',
    summary:
      'Ekspedisi kepulauan karst tropis dengan air laut jernih, pemandangan gugusan bukit ikonik, dan pengalaman menginap tepi pantai.',
    facilities: [
      'Transfer kapal cepat & transportasi darat lokal',
      'Penginapan resort/homestay tepi laut (3 malam)',
      'Makan 3x sehari menu lokal segar & air mineral',
      'Speedboat island hopping & peralatan snorkeling',
      'Local guide berpengalaman & dokumentasi perjalanan',
    ],
    itinerary: [
      {
        day: 1,
        title: 'Transfer Kepulauan & Adaptasi',
        desc: 'Kedatangan di titik kumpul, penyeberangan laut menuju penginapan, dan santai sore tepi dermaga.',
      },
      {
        day: 2,
        title: 'Panorama Gugusan Karst',
        desc: 'Trekking singkat ke puncak pandang kepulauan karst serta snorkeling di terumbu karang dangkal.',
      },
      {
        day: 3,
        title: 'Desa Wisata & Teluk Tenang',
        desc: 'Kunjungan desa pesisir, interaksi budaya lokal, dan menikmati pantai berpasir putih.',
      },
      {
        day: 4,
        title: 'Check-out & Kembali ke Dermaga Utama',
        desc: 'Sarapan, penyeberangan kembali ke kota transit untuk melanjutkan penerbangan pulang.',
      },
    ],
  },
];