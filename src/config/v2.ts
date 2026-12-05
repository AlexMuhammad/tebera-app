// Version B (/v2): its own nav and room cards; the hotel facts stay in hotel.ts.
export const navB = [
  { label: 'Beranda', href: '/v2' },
  { label: 'Kamar', href: '/v2/kamar' },
  { label: 'Tentang', href: '/v2/tentang' },
  { label: 'Lokasi', href: '/v2#lokasi' },
] as const;

export const bookB = { label: 'Pesan kamar', href: '/v2/pesan' } as const;

export const slug = (name: string) => name.toLowerCase().replace(/[^a-z0-9]+/g, '-');

export const roomsB = [
  {
    name: 'Superior Room',
    img: '/assets/img/asli/superior-550.webp',
    alt: 'Kamar Superior dengan ranjang queen berseprai putih dan hijau',
    guests: 'Maks. 3 tamu',
    bed: '1 ranjang queen',
    extra: 'Paling hemat',
    price: 'Rp450rb',
    blurb: 'Tipe paling hemat, muat bertiga.',
  },
  {
    name: 'Deluxe Room',
    img: '/assets/img/asli/deluxe-1024.webp',
    alt: 'Kamar Deluxe dengan ranjang putih dan aksen merah',
    guests: 'Maks. 3 tamu',
    bed: '1 ranjang king',
    extra: 'Lebih luas',
    price: 'Rp600rb',
    blurb: 'Lebih luas dari Superior, dengan ranjang king.',
  },
  {
    name: 'Family Room',
    img: '/assets/img/asli/family-720.webp',
    alt: 'Kamar Family dengan ranjang besar dan area duduk',
    guests: 'Maks. 4 tamu',
    bed: '1 king + 1 single',
    extra: 'Untuk keluarga',
    price: 'Rp800rb',
    blurb: 'Ranjang king dan satu single, pas untuk keluarga kecil.',
  },
] as const;
