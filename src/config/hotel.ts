// Facts about Tibera Taman Cibeunying, from Traveloka, Tripadvisor and the 2024 brand guide.
export const hotel = {
  name: 'Tibera Hotel',
  street: 'Jalan Taman Cibeunying Selatan',
  district: 'Bandung Wetan',
  city: 'Bandung',
  map: 'https://www.google.com/maps/search/?api=1&query=Tibera+Hotel+Taman+Cibeunying+Bandung',
  checkIn: 'Mulai 14.00',
  checkOut: 'Sampai 12.00',
  rooms: 18,
  floors: 3,
  priceRange: 'Rp426.000 sampai Rp796.000',
  extraBreakfast: 'Rp60.000',
  rating: '8,7 dari 10 di Traveloka, 2.913 ulasan',
  bookingEmail: 'halo@tibera.example',
  mapEmbed: 'https://www.google.com/maps?q=Tibera+Hotel+Taman+Cibeunying+Bandung&output=embed',
  // TODO: ganti dengan nomor WhatsApp asli Tibera (format 62..., tanpa + dan spasi)
  whatsapp: '6281200000000',
} as const;

export const nav = [
  { label: 'Kamar', href: '/kamar' },
  { label: 'Tentang', href: '/tentang' },
  { label: 'Lokasi', href: '/#lokasi' },
] as const;

export const book = { label: 'Pesan kamar', href: '/pesan' } as const;

export const rooms = [
  {
    name: 'Deluxe Garden',
    facts: '1 ranjang double atau 2 single, dengan balkon atau teras',
    chips: ['2 tamu', 'Double atau twin', 'Balkon atau teras'],
    img: '/assets/img/hd/kamar-garden-960.webp',
    w: 960,
    h: 640,
    alt: 'Kamar dengan ranjang besar dan dinding kaca ke teras dan taman',
  },
  {
    name: 'Deluxe Twin atau Double',
    facts: '1 ranjang double atau 2 single, meja kerja dan TV kabel',
    chips: ['2 tamu', 'Double atau twin', 'Meja kerja'],
    img: '/assets/img/hd/kamar-twin-960.webp',
    w: 960,
    h: 640,
    alt: 'Ranjang berseprai putih dengan bantal hias dan rangka kayu gelap',
  },
  {
    name: 'Suite King',
    facts: '1 ranjang double, bathtub dan shower',
    chips: ['2 tamu', 'Ranjang double', 'Bathtub'],
    img: '/assets/img/hd/kamar-suite-960.webp',
    w: 960,
    h: 640,
    alt: 'Kamar luas dengan jendela kaca dari lantai ke langit-langit dan teras',
  },
] as const;
