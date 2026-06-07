import { Product, ScentNote } from './types';

// Hotlinked premium fragrance assets from user design specs
export const PRODUCTS: Product[] = [
  {
    id: 'aventus-inspired',
    name: 'Aventus Inspired',
    tagline: 'Bold, Confident, Sophisticated',
    price: 85.00,
    description: 'A masterfully balanced blend of bright fruit chords and deeply textured woods, designed for the modern intellectual who demands both substance and statement.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBaum8epKQitq1cXNkK4QhDddSbNkEN_pCfbN2Kbk_YBHhwm6uq6yKRtczrAclIqPBUZGO4t6vTmuV5UyQYXeae-yeGVbdmos4oji9shC61U-1xpyD9eekRRFAxjYLOp0jC4mbZ9jV419SVXWX8_2mkziBHoJ62CWUAhRyWvzWR-UEUsI__RpWwsRB-dtFOyXdDgRQKMre0TRCKXT66Ygj0A4DOp-SEp83cV3Nw3hdwxSpcb5fD5VhzJVNKb0PnAEAuA-NCLWGK8A',
    scentProfile: {
      tags: ['SMOKY', 'PINEAPPLE', 'BIRCH', 'BERGAMOT'],
      top: ['Pineapple', 'Blackcurrant', 'Bergamot', 'Apple'],
      heart: ['Birchwood', 'Patchouli', 'Moroccan Jasmine', 'Rose'],
      base: ['Musk', 'Oakmoss', 'Ambergris', 'Vanilla']
    },
    type: 'cologne'
  },
  {
    id: 'green-irish-tweed',
    name: 'Green Irish Tweed',
    tagline: 'Verdant, Fresh, Intellectual',
    price: 85.00,
    description: 'Evoking the crisp freshness of wild green hills under misty skies, this scent delivers an immediate burst of natural authority with an exquisite floral-woody complexity.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBaum8epKQitq1cXNkK4QhDddSbNkEN_pCfbN2Kbk_YBHhwm6uq6yKRtczrAclIqPBUZGO4t6vTmuV5UyQYXeae-yeGVbdmos4oji9shC61U-1xpyD9eekRRFAxjYLOp0jC4mbZ9jV419SVXWX8_2mkziBHoJ62CWUAhRyWvzWR-UEUsI__RpWwsRB-dtFOyXdDgRQKMre0TRCKXT66Ygj0A4DOp-SEp83cV3Nw3hdwxSpcb5fD5VhzJVNKb0PnAEAuA-NCLWGK8A',
    scentProfile: {
      tags: ['VERBENA', 'VIOLET', 'IRIS', 'SANDALWOOD'],
      top: ['Lemon Verbena', 'Peppermint', 'Wild Basils'],
      heart: ['Violet Leaves', 'Florentine Iris', 'Lavender'],
      base: ['Mysore Sandalwood', 'Ambergris', 'Red Cedar']
    },
    type: 'cologne'
  },
  {
    id: 'senza-smart-diffuser',
    name: 'Senza Smart Diffuser',
    tagline: 'The Instrument of Olfactory Rhythm',
    price: 125.00,
    description: 'The absolute pinnacle of olfactory engineering. Features twin chambers for seamless scent transition and automated scheduler systems controlled directly through Bluetooth and custom visual interfaces.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuA85J0TxL6TvgU7z4ldJ1RounYv8LyaEdDwEhmcy17GiaUY3Rs8-8lnnDsnaEB-nOtKI85wJqv_kxuCANjH0JLsoewBsg58l-wrREkoDIAw-uDUYhtOgYzunXKXXEQOk6ELV-NF3WNfO9QVf8WS7MGx-yytQcDBhJlAm1Tc1lvB2kJea7s01-0_2NnUUiB9rgANoxwcY1QjkiCfNKOWSNhOoUjHTch2-xxNBstYS4FleIraUzzyTG_2RvlQZu4z_BLmqM4Ru61XdA',
    scentProfile: {
      tags: ['APP-CONTROLLED', 'BLUETOOTH', 'DUAL-CARTRIDGE'],
      top: ['Pure Dry Air'],
      heart: ['Micro-Nebulized Mist'],
      base: ['Anodized Aluminum Cap', 'Matte Finish Steel']
    },
    type: 'diffuser'
  }
];

export const MASTER_NOTES: ScentNote[] = [
  // Top Notes (First impact, lasts 15-30m)
  { name: 'Smoky Pineapple', category: 'top', description: 'Crisp, caramelized sweet fruit with an elusive char.', intensity: 8 },
  { name: 'Lemon Verbena', category: 'top', description: 'Crushed raw herbs, intensely lemony and highly clarifying.', intensity: 7 },
  { name: 'Crisp Bergamot', category: 'top', description: 'Slightly spicy, bright citrus picked on Southern Italian coasts.', intensity: 6 },
  { name: 'Wild Peppermint', category: 'top', description: 'Icy cool undercurrent running through green foliage.', intensity: 9 },
  { name: 'Fresh Apple', category: 'top', description: 'Tart, water-rich opening that floats beautifully in spaces.', intensity: 5 },
  
  // Heart Notes (Warmth & body, lasts 2-4h)
  { name: 'Birchwood', category: 'heart', description: 'Smoky tar-like wood tone that represents powerful sophistication.', intensity: 8 },
  { name: 'French Violet Blossom', category: 'heart', description: 'Floral with metallic, earthy leaves that linger in suspension.', intensity: 6 },
  { name: 'Moroccan Jasmine', category: 'heart', description: 'Exotic, heavy nocturnal floral giving density and warmth.', intensity: 7 },
  { name: 'Earthy Patchouli', category: 'heart', description: 'Damp forest floors, adding complexity to bright notes.', intensity: 5 },
  { name: 'Florentine Iris', category: 'heart', description: 'Powdery, regal, and deep heart scent with high clarity.', intensity: 6 },

  // Base Notes (Deep foundation, lasts 24h+)
  { name: 'Mysore Sandalwood', category: 'base', description: 'Buttery, rich wood that acts as a majestic olfactory anchor.', intensity: 8 },
  { name: 'Genuine Ambergris', category: 'base', description: 'Mineral, salty marine tone of staggering longevity.', intensity: 9 },
  { name: 'Oakmoss Mosses', category: 'base', description: 'Damp, leathery bark essence giving rich woodland texture.', intensity: 7 },
  { name: 'Warm Madagascar Vanilla', category: 'base', description: 'Exquisite balsamic warmth without excessive sweetness.', intensity: 6 },
  { name: 'White Musk', category: 'base', description: 'Pristine, clean second-skin resonance that floats endlessly.', intensity: 7 }
];
