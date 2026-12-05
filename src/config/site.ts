export const site = {
  name: 'Tebera',
  title: 'Tebera — Hotel Reservation',
  description: 'Book your stay at Tebera.',
  locale: 'en',
  url: 'https://tebera.example.com',
} as const;

export type Site = typeof site;
