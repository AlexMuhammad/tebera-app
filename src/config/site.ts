export const site = {
  name: 'Tebera',
  title: 'Tebera — Hotel Reservation',
  description: 'Book your stay at Tebera.',
  locale: 'en',
  url: import.meta.env.PUBLIC_SITE_URL ?? 'https://tebera.example.com',
} as const;

export type Site = typeof site;
