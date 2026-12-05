// Facts about Tibera Taman Cibeunying, from tiberahotel.my.id, Traveloka and the 2024 brand guide.
// Room types and prices follow tiberahotel.my.id, which still marks them as sample data.
export const hotel = {
  name: 'Tibera Hotel',
  street: 'Jalan Taman Cibeunying Selatan',
  addressFull:
    'Jl. Taman Cibeunying Selatan No.7, Cihapit, Bandung Wetan, Kota Bandung, Jawa Barat 40114',
  district: 'Bandung Wetan',
  city: 'Bandung',
  map: 'https://www.google.com/maps/dir/?api=1&destination=-6.9080989,107.6261711',
  checkIn: 'Mulai 14.00',
  checkOut: 'Sampai 12.00',
  rooms: 18,
  floors: 3,
  priceRange: 'Rp426.000 sampai Rp796.000',
  extraBreakfast: 'Rp60.000',
  rating: '8,7 dari 10 di Traveloka, 2.913 ulasan',
  bookingEmail: 'halo@tibera.example',
  mapEmbed: 'https://www.google.com/maps?q=-6.9080989,107.6261711&z=16&output=embed',
  whatsapp: '6281809257386',
} as const;

// version A rooms: the language-free facts; names and words per language live in src/i18n/ui.ts
export const rooms = [
  {
    slug: 'superior',
    name: 'Superior Room',
    guests: 3,
    price: 450000,
    img: '/assets/img/asli/superior-550.webp',
    w: 550,
    h: 407,
  },
  {
    slug: 'deluxe',
    name: 'Deluxe Room',
    guests: 3,
    price: 600000,
    img: '/assets/img/asli/deluxe-1024.webp',
    w: 1024,
    h: 768,
  },
  {
    slug: 'family',
    name: 'Family Room',
    guests: 4,
    price: 800000,
    img: '/assets/img/asli/family-720.webp',
    w: 720,
    h: 432,
  },
] as const;
