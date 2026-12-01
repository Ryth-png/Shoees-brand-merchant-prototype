export const siteConfig = {
  name: 'Shoees',
  tagline: 'Langkah Pasti, Gaya Tanpa Batas',
  field: 'Shoes Shoees Shop Platform Merchant',
  description:
    "Shoees is a brand-driven platform for buyers to easily buy Shoees's Shoes all across the nation.",
  subdescription:
    'Sepatu lokal karya anak bangsa dengan teknologi bantalan ultra-responsif dan material premium breathable. Dirancang untuk mobilitas tinggi dan kenyamanan maksimal sepanjang hari di setiap sudut kota.',
  logo: {
    main: '/logo/color-trademark.webp',
    trademark: '/logo/color-trademark.webp',
    trademarkSvg: '/logo/color-trademark.svg',
    primary: '/logo/shoees-logo-primary.svg',
    grayscale: '/logo/shoees-logo-grayscale.svg',
    white: '/logo/shoees-logo-white.svg',
    icon: '/logo/color-icon.webp',
    animated: '/logo/shoees-animated-logo-draw.svg',
  },
  contact: {
    address: 'Jl. Riau No. 88, Citarum, Kec. Bandung Wetan, Kota Bandung, Jawa Barat 40115',
    atelierAddress: 'Jl. Senopati Raya No. 42, Kebayoran Baru, Jakarta Selatan, 12190, Indonesia',
    phone: '+62 898-0309-200',
    telephone: '(022) 7234-890',
    email: 'halo@shoees.co.id',
    partnershipEmail: 'partnership@shoees.co.id',
    operationalHours: 'Senin – Minggu: 09.00 – 21.00 WIB',
    whatsapp: 'https://wa.me/628980309200',
    whatsappNumber: '628980309200',
    mapLink: 'https://www.google.com/maps?q=Jl.%20Riau%20No.%2088,%20Citarum,%20Kec.%20Bandung%20Wetan,%20Kota%20Bandung,%20Jawa%20Barat%2040115&output=embed', // Embed peta Google dari alamat toko
  },
  stats: [
    { value: '150K+', label: 'Pasang Terjual' },
    { value: '4.9', label: 'Rating Pembeli' },
    { value: '100%', label: 'Garansi Ukuran' },
  ],
  strengths: [
    {
      id: 'materials',
      title: 'Bahan Premium Pilihan',
      description:
        'Kombinasi kulit nabati bersertifikasi etis dan rajutan mesh berpori mikro yang menghadirkan aliran sirkulasi tinggi, tahan abrasi, fleksibel, serta ramah lingkungan.',
      icon: 'eco',
      badgeColor: 'bg-primary-fixed text-primary',
    },
    {
      id: 'cushioning',
      title: 'Bantalan Cloud-Foam™',
      description:
        'Teknologi sol dalam multi-densitas ergonomis racikan laboratorium Shoees yang efektif meredam tekanan hentakan hingga 40% lebih baik pada lutut dan tumit saat aktif bergerak.',
      icon: 'cloud',
      badgeColor: 'bg-secondary-fixed text-secondary',
    },
    {
      id: 'handcrafted',
      title: 'Presisi Handcrafted',
      description:
        'Dikerjakan langsung menggunakan teknik jahitan ganda (double-stitch lock) oleh para master shoemaker di sentra kerajinan sepatu legendaris Bandung dan Tangerang.',
      icon: 'hammer',
      badgeColor: 'bg-tertiary-fixed text-tertiary-container',
    },
  ],
  services: [
    {
      id: 'fitting',
      title: 'Custom Fitting & Bespoke Size',
      description:
        'Konsultasi ukuran kaki gratis secara online maupun di store, lengkap dengan opsi penyesuaian insole sesuai tipe telapak kaki datar (flat) atau tinggi (high arch).',
      actionText: 'Pelajari Layanan',
      icon: 'ruler',
      variant: 'primary',
    },
    {
      id: 'restoration',
      title: 'Shoe Care & Restoration Lab',
      description:
        'Layanan pembersihan mendalam profesional, re-gluing, unyellowing, dan reparasi sol orisinal untuk menjaga pasangan favorit Anda selalu tampil segar seperti baru keluar kotak.',
      actionText: 'Booking Perawatan',
      icon: 'sparkles',
      variant: 'secondary',
    },
    {
      id: 'exchange',
      title: 'Garansi Tukar Ukuran 14 Hari',
      description:
        'Coba sepuasnya di rumah dengan tenang. Jika ukuran terasa kurang pas atau sempit, kami tukar ke nomor yang pas secara instan tanpa biaya tambahan.',
      actionText: 'Syarat & Ketentuan',
      icon: 'refresh-cw',
      variant: 'tertiary',
    },
    {
      id: 'delivery',
      title: 'Express Nationwide Delivery',
      description:
        'Pengiriman kilat aman ke seluruh pelosok Indonesia dengan proteksi asuransi gratis, tracking real-time, dan kemasan double hardbox anti penyok.',
      actionText: 'Cek Ongkir Cepat',
      icon: 'truck',
      variant: 'primary',
    },
  ],
  featuredNews: [
    {
      id: 'post-1',
      title: "Shoees 'AeroStride Neo': Sneaker Harian Paling Ringan Tahun Ini",
      slug: 'shoees-aerostride-neo-sneaker-harian',
      category: 'Rilis Produk',
      date: '12 Mei 2025',
      readTime: '4 Menit Baca',
      image: '/images/hero-sneaker.png',
      excerpt:
        'Eksplorasi material rajutan daur ulang berpadu dengan midsole responsif untuk pecinta jalan kaki perkotaan yang butuh ketahanan dan kelenturan luar biasa.',
    },
    {
      id: 'post-2',
      title: 'Kolaborasi Istimewa Shoees x Seniman Grafiti Lokal di Art Jakarta',
      slug: 'kolaborasi-shoees-seniman-grafiti-art-jakarta',
      category: 'Kolaborasi',
      date: '28 April 2025',
      readTime: '5 Menit Baca',
      image: '/images/artisan-workshop.png',
      excerpt:
        'Menghadirkan sentuhan seni jalanan autentik ke dalam 500 pasang edisi terbatas bernomor seri khusus, mengawinkan grafis kultur jalanan dengan konstruksi tahan lama.',
    },
    {
      id: 'post-3',
      title: 'Cara Merawat Sneaker Kulit dan Mesh Agar Awet Bertahun-tahun',
      slug: 'cara-merawat-sneaker-kulit-mesh',
      category: 'Tips & Trik',
      date: '15 April 2025',
      readTime: '3 Menit Baca',
      image: '/images/hero-sneaker.png',
      excerpt:
        'Panduan lengkap membersihkan noda membandel tanpa merusak tekstur asli serat sepatu kesayangan Anda, lengkap dengan trik penyimpanan bebas jamur.',
    },
  ],
};

