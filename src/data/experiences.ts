export interface Experience {
  slug: string;
  title: string;
  subtitle: string;
  price: string;
  guests: string;
  description: string;
  image: string;
  gallery: string[];
  inclusions: string[];
  idealFor: string[];
  details: string;
}

export const experiences: Experience[] = [
  {
    slug: 'the-intimate',

    title: 'The Intimate',

    subtitle: 'For two',

    price: 'From $250',

    guests: '2 Guests',

    description:
      'A romantic golden-hour setup for two. Whether it is a date night, anniversary or a special surprise, create a moment that feels entirely yours.',

    image: '/images/experiences/intimate.jpg',

    gallery: [
      '/images/experiences/intimate.jpg',
      '/images/gallery/gallery-1.jpg',
      '/images/gallery/gallery-2.jpg',
    ],

    inclusions: [
      'Styled low table and cushions',
      'Candles and styled details',
      'Grazing-ready styling',
      'Choice of Sydney park or your space',
      'Complete setup and pack-down',
    ],

    idealFor: [
      'Romantic date nights',
      'Marriage proposals',
      'Anniversaries',
      'Special surprises',
    ],

    details:
      'An intimate setting designed to help you slow down, connect and celebrate the moments that matter most.',
  },

  {
    slug: 'the-celebration',

    title: 'The Celebration',

    subtitle: 'For your favourite people',

    price: 'From $350',

    guests: '4–6 Guests',

    description:
      'An elevated setup for birthdays and celebrations. Bring your favourite people together in a beautifully styled setting without worrying about the details.',

    image: '/images/experiences/celebration.jpg',

    gallery: [
      '/images/experiences/celebration.jpg',
      '/images/gallery/gallery-3.jpg',
      '/images/gallery/gallery-4.jpg',
    ],

    inclusions: [
      'Seating and styling for up to 6',
      'Personalised touches',
      'Candles and décor',
      'Grazing table styling available',
      'Complete setup and pack-down',
    ],

    idealFor: [
      'Birthday celebrations',
      'Baby showers',
      'Bridal showers',
      'Family gatherings',
    ],

    details:
      `Celebrate life's milestones with an elevated picnic experience, thoughtfully styled for you and your favourite people.`,
  },

  {
    slug: 'at-home-hosting',

    title: 'At-Home Hosting',

    subtitle: 'We come to you',

    price: 'On enquiry',

    guests: 'Customisable',

    description:
      'Your backyard or living room, transformed into something beautiful. Enjoy a personalised celebration in the comfort of your own space.',

    image: '/images/experiences/at-home.jpeg',

    gallery: [
      '/images/experiences/at-home.jpg',
      '/images/gallery/gallery-5.jpg',
      '/images/gallery/gallery-6.jpg',
    ],

    inclusions: [
      'Backyard or indoor styling',
      'Fully set up and packed down',
      'Tailored to your occasion',
      'Optional personalised add-ons',
    ],

    idealFor: [
      'Birthday parties',
      'Family celebrations',
      'Girls’ brunches',
      'Private gatherings',
    ],

    details:
      'Transform your own space into a beautiful celebration setting. Every detail is tailored to your occasion, preferences and vision.',
  },
];

export const optionalAddons = [
  {
    title: 'Personally Curated Catering',
    description:
      'Beautifully curated food experiences tailored to your tastes and dietary preferences.',
  },
  {
    title: 'Fresh Florals',
    description:
      'Thoughtfully selected flowers to complement your celebration styling.',
  },
  {
    title: 'Celebration Cakes',
    description:
      'Add something sweet to make your special occasion even more memorable.',
  },
  {
    title: 'Custom Signage',
    description:
      'Personalised signage and details designed around your celebration.',
  },
];