export type Listing = {
  id: number;
  title: string;
  location: string;
  price: number;
  rating: number;
  reviews: number;
  category: string;
  image: string;
  badge?: string;
  superhost?: boolean;
  beds: number;
  dates: string;
  amenities: string[];
};

export const categories = [
  'Beachfront',
  'Cabins',
  'Design',
  'City',
  'Lakefront',
  'Countryside',
];

export const listings: Listing[] = [
  {
    id: 1,
    title: 'Skyline loft with sunrise terrace',
    location: 'Toronto, Canada',
    price: 289,
    rating: 4.96,
    reviews: 124,
    category: 'City',
    image: 'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1200&q=80',
    badge: 'Guest favourite',
    superhost: true,
    beds: 2,
    dates: 'Apr 7–12',
    amenities: ['Self check-in', 'Workspace', 'Lake views'],
  },
  {
    id: 2,
    title: 'Architect cabin tucked into pines',
    location: 'Whistler, Canada',
    price: 348,
    rating: 4.92,
    reviews: 88,
    category: 'Cabins',
    image: 'https://images.unsplash.com/photo-1449824913935-59a10b8d2000?auto=format&fit=crop&w=1200&q=80',
    superhost: true,
    beds: 3,
    dates: 'May 2–6',
    amenities: ['Hot tub', 'Fireplace', 'Mountain access'],
  },
  {
    id: 3,
    title: 'Minimal beach house with private dunes',
    location: 'Tofino, Canada',
    price: 525,
    rating: 4.98,
    reviews: 201,
    category: 'Beachfront',
    image: 'https://images.unsplash.com/photo-1499793983690-e29da59ef1c2?auto=format&fit=crop&w=1200&q=80',
    badge: 'Rare find',
    beds: 4,
    dates: 'Jun 10–14',
    amenities: ['Oceanfront', 'Chef kitchen', 'Sauna'],
  },
  {
    id: 4,
    title: 'Scandinavian lake retreat with dock',
    location: 'Muskoka, Canada',
    price: 412,
    rating: 4.94,
    reviews: 73,
    category: 'Lakefront',
    image: 'https://images.unsplash.com/photo-1460317442991-0ec209397118?auto=format&fit=crop&w=1200&q=80',
    beds: 3,
    dates: 'Jul 18–22',
    amenities: ['Paddle boards', 'Dock', 'Fire pit'],
  },
  {
    id: 5,
    title: 'Stone farmhouse with vineyard sunsets',
    location: 'Prince Edward County, Canada',
    price: 264,
    rating: 4.87,
    reviews: 55,
    category: 'Countryside',
    image: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1200&q=80',
    beds: 2,
    dates: 'Aug 9–13',
    amenities: ['Pet friendly', 'Outdoor dining', 'Winery nearby'],
  },
  {
    id: 6,
    title: 'Gallery penthouse in design district',
    location: 'Montreal, Canada',
    price: 331,
    rating: 4.91,
    reviews: 96,
    category: 'Design',
    image: 'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=1200&q=80',
    beds: 1,
    dates: 'Sep 12–15',
    amenities: ['Roof deck', 'Art collection', 'Fast Wi‑Fi'],
  },
];

export const stats = [
  { label: 'Curated stays', value: '300+' },
  { label: 'Average rating', value: '4.9' },
  { label: 'Cities covered', value: '40' },
  { label: 'Instant-book homes', value: '82%' },
];

export const testimonials = [
  {
    quote: 'The flow feels premium. I could actually imagine booking from this.',
    author: 'Design review',
  },
  {
    quote: 'Clear hierarchy, smart cards, and enough polish to feel investor-demo ready.',
    author: 'Product feedback',
  },
  {
    quote: 'Luxury without becoming cold. It still feels friendly and bookable.',
    author: 'UX note',
  },
];
