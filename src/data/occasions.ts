export interface Occasion {
  slug: string;
  title: string;
  subtitle: string;
  description: string;
  image: string;
  gallery: string[];
  idealFor: string[];
}

export const occasions: Occasion[] = [
  {
    slug: 'date-nights',
    title: 'Date Nights',
    subtitle: 'A little romance, a lot of memories.',
    description:
      'Escape the everyday and enjoy a beautifully styled picnic for two. Whether it is a spontaneous date or a special evening, we create an intimate setting worth remembering.',
    image: '/images/occasions/date-night.jpg',
    gallery: [
      '/images/occasions/date-night.jpg',
      '/images/gallery/gallery-1.jpg',
      '/images/gallery/gallery-2.jpg',
    ],
    idealFor: [
      'Romantic evenings',
      'Anniversary surprises',
      'Special date nights',
      'Sunset picnics',
    ],
  },

  {
    slug: 'proposals',
    title: 'Proposals',
    subtitle: 'The beginning of forever.',
    description:
      'Make the big question unforgettable. From dreamy floral arrangements to intimate candlelit settings, we take care of every detail while keeping your surprise a secret.',
    image: '/images/occasions/proposal.jpg',
    gallery: [
      '/images/occasions/proposal.jpg',
      '/images/gallery/gallery-3.jpg',
      '/images/gallery/gallery-4.jpg',
    ],
    idealFor: [
      'Marriage proposals',
      'Surprise engagements',
      'Romantic celebrations',
      'Private proposals',
    ],
  },

  {
    slug: 'birthdays',
    title: 'Birthdays',
    subtitle: 'Another year, another reason to celebrate.',
    description:
      'Celebrate another trip around the sun with a beautifully styled birthday picnic. From intimate gatherings to celebrations with your favourite people.',
    image: '/images/occasions/birthday.jpg',
    gallery: [
      '/images/occasions/birthday.jpg',
      '/images/gallery/gallery-5.jpg',
      '/images/gallery/gallery-6.jpg',
    ],
    idealFor: [
      'Intimate birthdays',
      'Milestone celebrations',
      'Surprise parties',
      'Friends and family',
    ],
  },

  {
    slug: 'anniversaries',
    title: 'Anniversaries',
    subtitle: 'Celebrate the moments that brought you together.',
    description:
      'Celebrate your journey together with an intimate and thoughtfully styled experience. Every little detail is designed to make your milestone memorable.',
    image: '/images/occasions/anniversary.jpg',
    gallery: [
      '/images/occasions/anniversary.jpg',
      '/images/gallery/gallery-7.jpg',
      '/images/gallery/gallery-8.jpg',
    ],
    idealFor: [
      'Wedding anniversaries',
      'Relationship milestones',
      'Romantic surprises',
      'Special memories',
    ],
  },

  {
    slug: 'baby-showers',
    title: 'Baby Showers',
    subtitle: 'A beautiful beginning to a beautiful journey.',
    description:
      'Celebrate the upcoming arrival of your little one with a charming picnic setup. Thoughtful styling, beautiful details and a setting to bring everyone together.',
    image: '/images/occasions/baby-shower.jpg',
    gallery: [
      '/images/occasions/baby-shower.jpg',
      '/images/gallery/gallery-9.jpg',
      '/images/gallery/gallery-10.jpg',
    ],
    idealFor: [
      'Baby showers',
      'Gender reveal celebrations',
      'Intimate gatherings',
      'Family celebrations',
    ],
  },

  {
    slug: 'bridal-showers',
    title: 'Bridal Showers',
    subtitle: 'A little celebration before the big day.',
    description:
      'Gather your favourite people for a beautiful bridal celebration. From elegant tablescapes to personalised details, we make every moment picture-perfect.',
    image: '/images/occasions/bridal-shower.jpg',
    gallery: [
      '/images/occasions/bridal-shower.jpg',
      '/images/gallery/gallery-11.jpg',
      '/images/gallery/gallery-12.jpg',
    ],
    idealFor: [
      'Bridal showers',
      'Hens celebrations',
      'Girls brunches',
      'Pre-wedding gatherings',
    ],
  },
];

export const additionalOccasions = [
  'Engagement Celebrations',
  'Girls’ Brunches',
  'Corporate Picnics',
  'Team Building Events',
  'Family Gatherings',
  'Private Celebrations',
];