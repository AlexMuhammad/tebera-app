export const site = {
  name: 'Tibera',
  title: 'Tibera Hotel',
  description: 'Hotel 18 kamar di Taman Cibeunying, Bandung.',
  locale: 'id',
  url: import.meta.env.PUBLIC_SITE_URL ?? 'https://tebera.example.com',
} as const;

export type Site = typeof site;
