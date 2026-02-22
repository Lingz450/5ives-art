/**
 * Gallery Data
 *
 * CLIENT: To add or edit shoe designs, update this array.
 * Each object represents one design in the gallery.
 *
 * Fields:
 *   id        - Unique number (increment for each new entry)
 *   name      - Design name shown on the card
 *   style     - One of the filter categories (must match STYLES below)
 *   baseShoe  - Base shoe model (must match BASE_SHOES below)
 *   description - Short description shown in the lightbox
 *   price     - Number (e.g. 250) or null for "Price on Request"
 *   sold      - true = shows a red SOLD badge; false = available
 *   image     - URL to the shoe image (swap placeholder URLs for real ones)
 *
 * To swap placeholder images: replace the "https://placehold.co/..." URL
 * with a real image URL or a relative path like "/images/shoe-1.jpg"
 * (place real images in the /public/images/ folder)
 */

export const STYLES = [
  'All',
  'Cartoon & Pop Art',
  'Floral & Botanical',
  'Abstract Paint',
  'Luxury & Drip',
  'Sports & Culture',
  'Custom Theme',
]

export const BASE_SHOES = [
  'All',
  'Air Force 1',
  'Jordan 1',
  'Jordan 4',
  'Nike Dunk',
  'Yeezy',
  'Other',
]

export const galleryData = [
  {
    id: 1,
    name: 'Emerald Viper',
    style: 'Abstract Paint',
    baseShoe: 'Air Force 1',
    description:
      'Deep emerald tones with hand-painted scales and signature drip effect. A mesmerising piece that blurs the line between sneaker and sculpture.',
    price: 250,
    sold: false,
    image: 'https://placehold.co/600x700/111111/22c55e?text=Emerald+Viper',
  },
  {
    id: 2,
    name: 'Cherry Blossom Storm',
    style: 'Floral & Botanical',
    baseShoe: 'Jordan 1',
    description:
      'Soft pink and white petals cascade across a midnight canvas. Inspired by Japanese spring festivals, this pair brings elegance to every step.',
    price: 320,
    sold: false,
    image: 'https://placehold.co/600x700/111111/f9a8d4?text=Cherry+Blossom',
  },
  {
    id: 3,
    name: 'Golden Pharaoh',
    style: 'Luxury & Drip',
    baseShoe: 'Jordan 4',
    description:
      "24K gold accents drip across a rich black base. Egyptian motifs etched by hand — royalty for your feet. One of 5ives Art's most requested styles.",
    price: 400,
    sold: true,
    image: 'https://placehold.co/600x700/111111/fbbf24?text=Golden+Pharaoh',
  },
  {
    id: 4,
    name: 'Street Toons',
    style: 'Cartoon & Pop Art',
    baseShoe: 'Nike Dunk',
    description:
      'Bold comic-book lines and vivid pop colours bring your favourite cartoon energy to a fresh pair of Dunks. Pure nostalgia, hand-painted.',
    price: 280,
    sold: false,
    image: 'https://placehold.co/600x700/111111/f97316?text=Street+Toons',
  },
  {
    id: 5,
    name: 'Court Legend',
    style: 'Sports & Culture',
    baseShoe: 'Air Force 1',
    description:
      'A tribute to basketball heritage — iconic player silhouettes, jersey numbers, and court textures captured in acrylic on leather. Made for the culture.',
    price: null,
    sold: false,
    image: 'https://placehold.co/600x700/111111/3b82f6?text=Court+Legend',
  },
  {
    id: 6,
    name: 'Midnight Garden',
    style: 'Floral & Botanical',
    baseShoe: 'Yeezy',
    description:
      'Moonlit flowers bloom against a deep navy background. Intricate botanical illustrations painted in fine detail — nature meets streetwear.',
    price: 350,
    sold: true,
    image: 'https://placehold.co/600x700/111111/818cf8?text=Midnight+Garden',
  },
  {
    id: 7,
    name: 'Flame Wave',
    style: 'Abstract Paint',
    baseShoe: 'Jordan 1',
    description:
      'Flowing fire in red, amber, and white — painted with aggressive brushstrokes that capture raw energy. No two strokes are the same.',
    price: 300,
    sold: false,
    image: 'https://placehold.co/600x700/111111/ef4444?text=Flame+Wave',
  },
  {
    id: 8,
    name: 'Afro Future',
    style: 'Custom Theme',
    baseShoe: 'Jordan 4',
    description:
      'A celebration of Afrofuturism — cosmic patterns, kente-inspired geometry, and bold earth tones. Cultural pride on every panel.',
    price: 380,
    sold: false,
    image: 'https://placehold.co/600x700/111111/a78bfa?text=Afro+Future',
  },
]
