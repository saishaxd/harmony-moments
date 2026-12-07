export interface GalleryImage {
  id: number;
  src: string;
  category: string;
  title: string;
}

export const galleryImages: GalleryImage[] = [

  {
    id: 1,
    src: '/images/gallery/gallery-1.jpg',
    category: 'Date Nights',
    title: 'Romantic Evening',
  },

  {
    id: 2,
    src: '/images/gallery/gallery-2.jpg',
    category: 'Proposals',
    title: 'The Perfect Yes',
  },

  {
    id: 3,
    src: '/images/gallery/gallery-3.jpg',
    category: 'Birthdays',
    title: 'Birthday Celebration',
  },

  {
    id: 4,
    src: '/images/gallery/gallery-4.jpg',
    category: 'Anniversaries',
    title: 'Golden Anniversary',
  },

  {
    id: 5,
    src: '/images/gallery/gallery-5.jpg',
    category: 'Celebrations',
    title: 'Beautiful Gatherings',
  },

  {
    id: 6,
    src: '/images/gallery/gallery-6.jpg',
    category: 'Date Nights',
    title: 'Sunset Picnic',
  },

  {
    id: 7,
    src: '/images/gallery/gallery-7.jpg',
    category: 'Proposals',
    title: 'A Moment to Remember',
  },

  {
    id: 8,
    src: '/images/gallery/gallery-8.jpg',
    category: 'Birthdays',
    title: 'Birthday Picnic',
  },

  {
    id: 9,
    src: '/images/gallery/gallery-9.jpg',
    category: 'Celebrations',
    title: 'An Afternoon Together',
  },

  {
    id: 10,
    src: '/images/gallery/gallery-10.jpg',
    category: 'Anniversaries',
    title: 'An Intimate Celebration',
  },

  {
    id: 11,
    src: '/images/gallery/gallery-11.jpg',
    category: 'Date Nights',
    title: 'Under the Evening Sky',
  },

  {
    id: 12,
    src: '/images/gallery/gallery-12.jpg',
    category: 'Celebrations',
    title: 'The Little Details',
  },

];

export const galleryCategories = [
  'All',
  'Date Nights',
  'Proposals',
  'Birthdays',
  'Anniversaries',
  'Celebrations',
];