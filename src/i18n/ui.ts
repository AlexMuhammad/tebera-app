// Every word of version A in Indonesian and English. Pages take `lang` and read from here,
// so a new string is added once per language and nowhere else.
export const langs = ['id', 'en'] as const;
export type Lang = (typeof langs)[number];

export const routes = {
  home: { id: '/', en: '/en' },
  rooms: { id: '/kamar', en: '/en/rooms' },
  about: { id: '/tentang', en: '/en/about' },
  book: { id: '/pesan', en: '/en/book' },
} as const;
export type Route = keyof typeof routes;

export const langOf = (path: string): Lang =>
  path === '/en' || path.startsWith('/en/') ? 'en' : 'id';

/** the same page in the other language */
export const switchPath = (path: string): string => {
  const clean = path.replace(/\/$/, '') || '/';
  const from = langOf(clean);
  const to: Lang = from === 'id' ? 'en' : 'id';
  for (const r of Object.values(routes)) if (r[from] === clean) return r[to];
  return routes.home[to];
};

const id = {
  langName: 'Bahasa Indonesia',
  switchAria: 'Pilih bahasa',
  skip: 'Langsung ke isi',
  homeAria: 'Tibera Hotel, beranda',
  menu: 'Menu',
  navMain: 'Utama',
  nav: { home: 'Beranda', rooms: 'Kamar', about: 'Tentang', location: 'Lokasi' },
  book: 'Pesan kamar',
  directions: 'Petunjuk arah',
  quickActions: 'Aksi cepat',
  checkIn: 'Mulai 14.00',
  checkOut: 'Sampai 12.00',
  reception: 'Resepsionis',
  allDay: '24 jam',
  foot: {
    title: 'Siap istirahat di Bandung?',
    line: 'Pesan langsung ke hotel. Tim kami membalas lewat WhatsApp untuk konfirmasi kamar.',
    blurb: 'Hotel 18 kamar bernuansa Bali di Taman Cibeunying, Bandung.',
    pages: 'Halaman',
    address: 'Alamat',
    stay: 'Menginap',
  },
  wa: {
    label: 'Chat WhatsApp',
    aria: 'Pesan kamar lewat WhatsApp',
    hello: 'Halo Tibera, saya mau pesan kamar.',
    name: 'Nama',
    room: 'Tipe kamar',
    in: 'Check-in',
    out: 'Check-out',
    guests: 'Jumlah tamu',
    note: 'Catatan',
  },
  rooms: [
    {
      name: 'Deluxe Garden',

      chips: ['2 tamu', 'Double atau twin', 'Balkon atau teras'],
      alt: 'Kamar dengan ranjang besar dan dinding kaca ke teras dan taman',
    },
    {
      name: 'Deluxe Twin atau Double',

      chips: ['2 tamu', 'Double atau twin', 'Meja kerja'],
      alt: 'Ranjang berseprai putih dengan bantal hias dan rangka kayu gelap',
    },
    {
      name: 'Suite King',

      chips: ['2 tamu', 'Ranjang double', 'Bathtub'],
      alt: 'Kamar luas dengan jendela kaca dari lantai ke langit-langit dan teras',
    },
  ],
  home: {
    title: 'Tibera Hotel: hotel bernuansa Bali di Taman Cibeunying, Bandung',
    description:
      'Hotel 18 kamar bernuansa Bali di Bandung Wetan, 1,1 km dari Gedung Sate. Kamar mulai Rp426.000 per malam.',
    h1: 'Tidur pulas di tengah Kota Bandung',
    lead: 'Hotel 18 kamar bernuansa Bali di Taman Cibeunying, Bandung.',
    heroAlt: 'Kamar dengan ranjang kayu rendah, bantal hijau dan jendela besar ke taman tropis',
    seeRooms: 'Lihat kamar',
    facts: [
      { value: '8,7/10', label: 'Rating Traveloka dari 2.913 ulasan' },
      { value: '1,1 km', label: 'Ke Gedung Sate' },
      { value: 'Rp426rb', label: 'Harga kamar mulai per malam' },
    ],
    roomsH: 'Pilih kamar yang pas',
    roomsP:
      'Tiga tipe kamar dengan seprai putih dan kayu hangat. Harga mengikuti tanggal menginap.',
    allRooms: 'Lihat semua kamar',
    seeRoom: 'Lihat kamar ini',
    sleepH: 'Hotel kecil yang serius soal tidur',
    sleepP:
      'Nama Tibera diambil dari kata Sunda tibra, artinya tidur pulas. Semua di hotel ini disiapkan untuk itu.',
    sleepAlt: 'Tamu tidur nyenyak di bawah selimut tebal, cahaya pagi dari jendela',
    perks: [
      {
        title: 'Kamar untuk tidur pulas',
        text: 'Aroma diffuser, teh chamomile hangat dan camilan malam sudah menunggu di kamar.',
      },
      {
        title: 'Dekat pusat kota',
        text: 'Jalan Braga 2 km dari hotel, dengan banyak kuliner Bandung di sekitarnya.',
      },
      {
        title: 'Resepsionis 24 jam',
        text: 'Datang larut malam pun tetap disambut. Keamanan berjaga sepanjang hari.',
      },
      {
        title: 'Sarapan di hotel',
        text: 'Tambah sarapan Rp60.000 per orang, disajikan di ruang makan hotel.',
      },
    ],
    locH: 'Di Taman Cibeunying, dekat Gedung Sate',
    nearby: [
      { place: 'Gedung Sate', km: '1,1 km' },
      { place: 'Jalan Braga', km: '2 km' },
      { place: 'Bandara Husein Sastranegara', km: '5,6 km' },
    ],
    openMaps: 'Buka di Google Maps',
    doorAlt: 'Pintu kayu melengkung di teras putih, diapit tanaman hijau',
  },
  roomsPage: {
    title: 'Kamar dan harga Tibera Hotel, Bandung',
    description:
      'Deluxe Garden, Deluxe Twin atau Double dan Suite King di Tibera Taman Cibeunying. Kamar mulai Rp426.000 per malam.',
    close: 'Sudah ketemu kamarnya?',
    h1: 'Tiga tipe kamar, mulai Rp426.000',
    lead: '18 kamar di 3 lantai, semuanya dengan seprai putih dan kayu hangat.',
    heroAlt: 'Kamar dengan ranjang besar berseprai putih, lampu dinding dan karya seni di dinding',
    typesH: 'Pilih kamar yang pas',
    typesP: 'Harga mengikuti tanggal menginap. Sarapan bisa ditambah Rp60.000 per orang.',
    bookThis: 'Pesan kamar ini',
    amenH: 'Yang menunggu di kamar',
    amenP: 'Pilih aroma diffuser dan minuman hangat untuk malam hari.',
    groups: [
      { label: 'Aroma diffuser', items: ['Sereh', 'Pandan', 'Lavender', 'Vanilla', 'Chamomile'] },
      { label: 'Minuman', items: ['Kopi Bali', 'Teh', 'Bandrek', 'Teh lavender', 'Teh chamomile'] },
    ],
    diffuserAlt: 'Diffuser aroma mengeluarkan uap di meja kayu dekat jendela dan tanaman',
    rows: [
      { k: 'Di hotel', v: 'Wi-Fi, AC, TV kabel, parkir, restoran, kopi dan teh di lobi' },
      { k: 'Layanan', v: 'Resepsionis dan keamanan 24 jam, layanan kamar, penitipan bagasi' },
    ],
  },
  about: {
    title: 'Tentang Tibera Hotel: arti nama, nilai dan komunitas',
    description:
      'Tibera dari kata Sunda tibra, tidur pulas. Nilai kami, jalan pagi Minggu Melangkah dan kebiasaan ramah lingkungan di hotel.',
    close: 'Karena kamu berhak tidur pulas',
    h1: 'Hotel kecil untuk tidur pulas di Bandung',
    lead: '18 kamar bernuansa Bali di Taman Cibeunying, dikelola tim yang peduli pada kualitas tidur tamunya.',
    heroAlt: 'Lobi dengan dinding kayu, kursi santai dan tanaman dalam pot',
    tag: 'Bahasa Sunda',
    meaning: 'tidur pulas, nyenyak',
    body: 'Dari kata inilah nama Tibera diambil. Kamar, aroma dan minuman malam kami siapkan supaya kamu cepat terlelap dan bangun dengan badan segar.',
    stats: [
      { v: '15–20', l: 'menit untuk terlelap' },
      { v: '7–9', l: 'jam tidur cukup' },
      { v: 'Segar', l: 'saat bangun pagi' },
    ],
    valuesH: 'Cara tim kami bekerja',
    values: [
      { name: 'Integrity', line: 'Jujur dan sungguh-sungguh dalam setiap tindakan.' },
      { name: 'Customer Focus', line: 'Kebutuhan tamu jadi yang pertama di setiap interaksi.' },
      { name: 'Kaizen', line: 'Perbaikan kecil yang dilakukan terus-menerus.' },
      {
        name: 'Ramah lingkungan',
        line: 'Galon pengganti botol plastik, sampah dipilah, sampah organik untuk maggot.',
      },
    ],
    breakfastAlt: 'Sarapan di meja: wafel, telur, buah segar dan jus jeruk',
    walkH: 'Minggu Melangkah',
    walkP:
      'Jalan pagi hari Minggu menyusuri kampung sekitar Bandung: kenal sejarah dan asal-usul nama tempat, mampir ke usaha lokal dan UMKM.',
    walkRows: [
      { k: 'Biaya', v: 'Rp50.000 per orang' },
      { k: 'Termasuk', v: 'Kaos kaki, camilan dan minuman' },
    ],
    walkAlt: 'Orang berjalan pagi di jalan setapak di bawah pepohonan saat matahari terbit',
  },
  bookPage: {
    title: 'Pesan kamar di Tibera Hotel, Bandung',
    description:
      'Kirim tanggal datang, tanggal pulang dan jumlah tamu untuk memesan kamar di Tibera Taman Cibeunying.',
    close: 'Sampai jumpa di Bandung Wetan',
    h1: 'Atur tanggal menginapmu',
    lead: 'Isi data di bawah, lalu kirim lewat WhatsApp. Tim kami membalas untuk konfirmasi kamar dan pembayaran.',
    sent: 'WhatsApp sudah terbuka. Tekan kirim untuk mengirim pesananmu.',
    inLabel: 'Tanggal datang',
    inErr: 'Tulis tanggal kamu datang.',
    outLabel: 'Tanggal pulang',
    outErr: 'Tulis tanggal kamu check-out.',
    roomLabel: 'Tipe kamar',
    guestsLabel: 'Jumlah tamu',
    guestsErr: 'Tulis jumlah tamu dalam angka.',
    nameLabel: 'Nama',
    nameErr: 'Tulis nama pemesan.',
    submit: 'Lanjut ke WhatsApp',
    note: 'Check-in mulai 14.00, check-out sampai 12.00.',
    photoAlt: 'Lampu dinding menyala di samping ranjang putih dan meja kayu kecil',
  },
};

const en: typeof id = {
  langName: 'English',
  switchAria: 'Choose language',
  skip: 'Skip to content',
  homeAria: 'Tibera Hotel, home',
  menu: 'Menu',
  navMain: 'Main',
  nav: { home: 'Home', rooms: 'Rooms', about: 'About', location: 'Location' },
  book: 'Book a room',
  directions: 'Directions',
  quickActions: 'Quick actions',
  checkIn: 'From 2 pm',
  checkOut: 'Until 12 pm',
  reception: 'Reception',
  allDay: '24 hours',
  foot: {
    title: 'Ready to rest in Bandung?',
    line: 'Book directly with the hotel. Our team replies on WhatsApp to confirm your room.',
    blurb: 'An 18-room Balinese-style hotel at Taman Cibeunying, Bandung.',
    pages: 'Pages',
    address: 'Address',
    stay: 'Your stay',
  },
  wa: {
    label: 'Chat on WhatsApp',
    aria: 'Book a room on WhatsApp',
    hello: 'Hello Tibera, I would like to book a room.',
    name: 'Name',
    room: 'Room type',
    in: 'Check-in',
    out: 'Check-out',
    guests: 'Guests',
    note: 'Notes',
  },
  rooms: [
    {
      name: 'Deluxe Garden',

      chips: ['2 guests', 'Double or twin', 'Balcony or terrace'],
      alt: 'Room with a large bed and a glass wall onto the terrace and garden',
    },
    {
      name: 'Deluxe Twin or Double',

      chips: ['2 guests', 'Double or twin', 'Work desk'],
      alt: 'White-sheeted bed with cushions and a dark wooden frame',
    },
    {
      name: 'Suite King',

      chips: ['2 guests', 'Double bed', 'Bathtub'],
      alt: 'Spacious room with floor-to-ceiling windows and a terrace',
    },
  ],
  home: {
    title: 'Tibera Hotel: a Balinese-style hotel at Taman Cibeunying, Bandung',
    description:
      'An 18-room Balinese-style hotel in Bandung Wetan, 1.1 km from Gedung Sate. Rooms from Rp426,000 a night.',
    h1: 'Sleep soundly in the heart of Bandung',
    lead: 'An 18-room Balinese-style hotel at Taman Cibeunying, Bandung.',
    heroAlt: 'Room with a low wooden bed, green cushions and a large window onto a tropical garden',
    seeRooms: 'See rooms',
    facts: [
      { value: '8.7/10', label: 'Traveloka rating from 2,913 reviews' },
      { value: '1.1 km', label: 'To Gedung Sate' },
      { value: 'Rp426k', label: 'Rooms from, per night' },
    ],
    roomsH: 'Find the right room',
    roomsP: 'Three room types with white linen and warm wood. Rates follow your travel dates.',
    allRooms: 'See all rooms',
    seeRoom: 'See this room',
    sleepH: 'A small hotel that takes sleep seriously',
    sleepP:
      'Tibera comes from the Sundanese word tibra, meaning a deep, sound sleep. Everything here is set up for it.',
    sleepAlt: 'A guest sleeping under a thick duvet, morning light from the window',
    perks: [
      {
        title: 'Rooms made for deep sleep',
        text: 'An aroma diffuser, warm chamomile tea and a night snack are waiting in your room.',
      },
      {
        title: 'Close to the city centre',
        text: 'Jalan Braga is 2 km away, with plenty of Bandung food spots around the hotel.',
      },
      {
        title: '24-hour reception',
        text: 'Arriving late at night is no problem. Security is on duty around the clock.',
      },
      {
        title: 'Breakfast at the hotel',
        text: 'Add breakfast for Rp60,000 per person, served in the hotel dining room.',
      },
    ],
    locH: 'At Taman Cibeunying, near Gedung Sate',
    nearby: [
      { place: 'Gedung Sate', km: '1.1 km' },
      { place: 'Jalan Braga', km: '2 km' },
      { place: 'Husein Sastranegara Airport', km: '5.6 km' },
    ],
    openMaps: 'Open in Google Maps',
    doorAlt: 'Arched wooden door on a white terrace, flanked by green plants',
  },
  roomsPage: {
    title: 'Rooms and rates at Tibera Hotel, Bandung',
    description:
      'Deluxe Garden, Deluxe Twin or Double and Suite King at Tibera Taman Cibeunying. Rooms from Rp426,000 a night.',
    close: 'Found your room?',
    h1: 'Three room types, from Rp426,000',
    lead: '18 rooms over 3 floors, all with white linen and warm wood.',
    heroAlt: 'Room with a large white-sheeted bed, a wall lamp and artwork on the wall',
    typesH: 'Find the right room',
    typesP: 'Rates follow your travel dates. Breakfast can be added for Rp60,000 per person.',
    bookThis: 'Book this room',
    amenH: 'Waiting in your room',
    amenP: 'Choose an aroma diffuser scent and a warm drink for the night.',
    groups: [
      {
        label: 'Aroma diffuser',
        items: ['Lemongrass', 'Pandan', 'Lavender', 'Vanilla', 'Chamomile'],
      },
      {
        label: 'Drinks',
        items: ['Balinese coffee', 'Tea', 'Bandrek', 'Lavender tea', 'Chamomile tea'],
      },
    ],
    diffuserAlt: 'Aroma diffuser releasing mist on a wooden table by a window and plants',
    rows: [
      {
        k: 'At the hotel',
        v: 'Wi-Fi, air con, cable TV, parking, restaurant, coffee and tea in the lobby',
      },
      { k: 'Services', v: '24-hour reception and security, room service, luggage storage' },
    ],
  },
  about: {
    title: 'About Tibera Hotel: our name, values and community',
    description:
      'Tibera comes from the Sundanese word tibra, a sound sleep. Our values, the Minggu Melangkah morning walk and our green habits.',
    close: 'Because you deserve a good night’s sleep',
    h1: 'A small hotel for sound sleep in Bandung',
    lead: '18 Balinese-style rooms at Taman Cibeunying, run by a team that cares about how well its guests sleep.',
    heroAlt: 'Lobby with wooden walls, lounge chairs and potted plants',
    tag: 'Sundanese',
    meaning: 'a deep, sound sleep',
    body: 'This word gave Tibera its name. We prepare the room, the scent and the evening drink so you fall asleep quickly and wake up refreshed.',
    stats: [
      { v: '15–20', l: 'minutes to fall asleep' },
      { v: '7–9', l: 'hours of good sleep' },
      { v: 'Fresh', l: 'when you wake up' },
    ],
    valuesH: 'How our team works',
    values: [
      { name: 'Integrity', line: 'Honest and committed in everything we do.' },
      { name: 'Customer Focus', line: 'Our guests’ needs come first in every interaction.' },
      { name: 'Kaizen', line: 'Small improvements, made every day.' },
      {
        name: 'Eco-friendly',
        line: 'Water gallons instead of plastic bottles, sorted waste, organic waste fed to maggots.',
      },
    ],
    breakfastAlt: 'Breakfast table with waffles, eggs, fresh fruit and orange juice',
    walkH: 'Minggu Melangkah',
    walkP:
      'A Sunday morning walk through the neighbourhoods around Bandung: learn the history behind place names and stop by local small businesses.',
    walkRows: [
      { k: 'Price', v: 'Rp50,000 per person' },
      { k: 'Includes', v: 'Socks, snacks and drinks' },
    ],
    walkAlt: 'A person on a morning walk along a tree-lined path at sunrise',
  },
  bookPage: {
    title: 'Book a room at Tibera Hotel, Bandung',
    description:
      'Send your arrival date, departure date and number of guests to book a room at Tibera Taman Cibeunying.',
    close: 'See you in Bandung Wetan',
    h1: 'Plan your stay',
    lead: 'Fill in the details below, then send them on WhatsApp. Our team replies to confirm your room and payment.',
    sent: 'WhatsApp is open. Tap send to submit your booking.',
    inLabel: 'Arrival date',
    inErr: 'Enter your arrival date.',
    outLabel: 'Departure date',
    outErr: 'Enter your check-out date.',
    roomLabel: 'Room type',
    guestsLabel: 'Number of guests',
    guestsErr: 'Enter the number of guests as a number.',
    nameLabel: 'Name',
    nameErr: 'Enter the guest’s name.',
    submit: 'Continue to WhatsApp',
    note: 'Check-in from 2 pm, check-out until 12 pm.',
    photoAlt: 'Wall lamp glowing beside a white bed and a small wooden table',
  },
};

export const ui = { id, en } as const;
export const t = (lang: Lang) => ui[lang];
