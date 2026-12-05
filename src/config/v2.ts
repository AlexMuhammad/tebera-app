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
    name: 'Deluxe Garden',
    img: '/assets/img/hd/kamar-garden-1600.webp',
    alt: 'Kamar dengan ranjang besar dan dinding kaca ke teras dan taman',
    guests: '2 tamu',
    bed: 'Double atau twin',
    extra: 'Balkon atau teras',
    price: 'Rp450rb',
    blurb: 'Kamar dengan balkon atau teras. Pilih satu ranjang double atau dua single.',
  },
  {
    name: 'Deluxe Twin',
    img: '/assets/img/hd/kamar-twin-1600.webp',
    alt: 'Ranjang berseprai putih dengan bantal hias dan rangka kayu gelap',
    guests: '2 tamu',
    bed: 'Double atau twin',
    extra: 'Meja kerja',
    price: 'Rp426rb',
    blurb: 'Ada meja kerja dan TV kabel. Pas untuk perjalanan kerja atau staycation berdua.',
  },
  {
    name: 'Suite King',
    img: '/assets/img/hd/kamar-suite-1600.webp',
    alt: 'Kamar luas dengan jendela kaca dari lantai ke langit-langit dan teras',
    guests: '2 tamu',
    bed: 'King',
    extra: 'Bathtub',
    price: 'Rp796rb',
    blurb: 'Kamar terluas di Tibera, dengan bathtub dan shower untuk berendam sebelum tidur.',
  },
] as const;
