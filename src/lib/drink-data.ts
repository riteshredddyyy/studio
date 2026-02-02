export type DrinkVariant = {
  id: string;
  name: string;
  subtitle: string;
  description: string;
  themeColor: string; // HSL format
  webpBaseUrl: string;
  frameCount: number;
};

export const drinkVariants: DrinkVariant[] = [
  {
    id: 'blueberry',
    name: 'BLUEBERRY',
    subtitle: 'Hydration Drink',
    description:
      'A smooth and vibrant blueberry hydration drink with subtle sweetness and a clean aftertaste. Crafted for sustained hydration, focus, and an easy, everyday reset.',
    themeColor: '221 83% 53%',
    webpBaseUrl: 'https://eooummyapmrjtpphvdek.supabase.co/storage/v1/object/public/uncloud%20blueberry/blueberry/frame_{frame}_delay-0.041s.webp',
    frameCount: 200,
  },
  {
    id: 'cherry',
    name: 'CHERRY',
    subtitle: 'Hydration Drink',
    description:
      'A bold, refreshing cherry hydration drink with a clean, crisp finish. Balanced sweetness with a sharp edge, designed to hydrate without heaviness and cut through the chaos with clarity.',
    themeColor: '0 84% 60%',
    webpBaseUrl: 'https://eooummyapmrjtpphvdek.supabase.co/storage/v1/object/public/Uncloud%20cherry/cherry/frame_{frame}_delay-0.041s.webp',
    frameCount: 200,
  },
  {
    id: 'lemon',
    name: 'LEMON',
    subtitle: 'Hydration Drink',
    description:
      'Bright, sharp, and refreshing lemon hydration with crisp citrus notes. Clean electrolytes, light feel, and instant refresh for hot days, long days, and everything in between.',
    themeColor: '48 96% 53%',
    webpBaseUrl: 'https://eooummyapmrjtpphvdek.supabase.co/storage/v1/object/public/Uncloud%20lemon/lemon/frame_{frame}_delay-0.041s.webp',
    frameCount: 200,
  },
];

export const SCROLL_ANIMATION_HEIGHT = 2; // in vh units, e.g., 2 means 200vh
