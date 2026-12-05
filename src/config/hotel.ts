// Facts about Tibera Taman Cibeunying, from Traveloka, Tripadvisor and the 2024 brand guide.
export const hotel = {
  name: 'Tibera Hotel',
  street: 'Jalan Taman Cibeunying Selatan',
  district: 'Bandung Wetan',
  city: 'Bandung',
  map: 'https://www.openstreetmap.org/search?query=Jalan%20Taman%20Cibeunying%20Selatan%20Bandung%20Wetan',
  checkIn: 'Mulai 14.00',
  checkOut: 'Sampai 12.00',
  rooms: 18,
  floors: 3,
  priceRange: 'Rp426.000 sampai Rp796.000',
  extraBreakfast: 'Rp60.000',
  rating: '8,7 dari 10 di Traveloka, 2.913 ulasan',
  bookingEmail: 'halo@tibera.example',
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
    img: '/assets/img/tibera/kamar-garden-960.webp',
    w: 960,
    h: 640,
    alt: 'Kamar Deluxe Garden dengan sofa hijau di bawah jendela dan ranjang putih',
  },
  {
    name: 'Deluxe Twin atau Double',
    facts: '1 ranjang double atau 2 single, meja kerja dan TV kabel',
    img: '/assets/img/tibera/kamar-double-800.webp',
    w: 800,
    h: 600,
    alt: 'Kamar double dengan dinding kayu, tirai merah tua dan ranjang besar',
  },
  {
    name: 'Suite King',
    facts: '1 ranjang double, bathtub dan shower',
    img: '/assets/img/tibera/kamar-suite-960.webp',
    w: 960,
    h: 640,
    alt: 'Kamar suite dengan sandaran ranjang melengkung dan sofa abu-abu',
  },
] as const;
