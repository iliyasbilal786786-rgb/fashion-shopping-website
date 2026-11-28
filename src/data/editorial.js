export const ANNOUNCEMENTS = [
  {
    issue: 'Issue No. 04',
    text: 'Autumn / Winter — Dressing for the unscheduled hours',
  },
  {
    issue: 'Issue No. 04',
    text: 'Complete Collection — City Hours, Slow Mornings & After Dark',
  },
  {
    issue: 'Three Moments',
    text: 'City Hours · Slow Mornings · After Dark — Cut to move with the clock',
  },
];

export const HERO_DATA = {
  issueLabel: 'Issue 04 · Editorial Cover',
  edition: 'AW / 26',
  intro:
    'THREADLINE is built around the hours between calendar invites—tailored wool that loosens at noon, crisp poplin that softens by evening, and silhouettes indexed by the moment you are living.',
  ctaLabel: 'Explore the edit',
  imageUrl:
    'https://images.pexels.com/photos/14790509/pexels-photo-14790509.jpeg?auto=compress&cs=tinysrgb&w=1400',
  imageAlt:
    'Editorial fashion portrait of a model in a tailored beige trench coat photographed in natural daylight',
  fallbackColor: '#DDD4C6',
  plateLabel: 'Plate 01',
  caption:
    'Double-breasted storm gabardine worn unfastened over raw ecru shirting.',
  stamp: '08:40 AM — Transit',
};

export const MOMENTS = [
  {
    id: 'city-hours',
    plate: '01',
    title: 'City Hours',
    hours: '08:00 — 18:00',
    subtitle:
      'Architectural suiting, dry-hand gabardine, and sharp shoulders built for brisk crossings.',
    caption:
      'Relaxed single-breasted wool suiting paired with structured leather carryalls.',
    imageUrl:
      'https://images.pexels.com/photos/20183906/pexels-photo-20183906/free-photo-of-girl-walking-in-suit-and-with-bag.jpeg?auto=compress&cs=tinysrgb&w=1200',
    imageAlt:
      'Woman striding along a city pavement in a tailored suit carrying a dark structured bag',
    fallbackColor: '#CFC8BC',
    editorialNote:
      'City Hours begins at the crosswalk and carries through late-afternoon studio meetings. Every seam is cut with concealed ease at the blade and trouser pleat so sharp tailoring never resists movement.',
    fabricNotes: ['Combed Virgin Wool', 'Crisp Cotton Poplin', 'Unlined Calfskin'],
    palette: ['Ink Black', 'Warm Stone', 'Cobalt Thread'],
  },
  {
    id: 'slow-mornings',
    plate: '02',
    title: 'Slow Mornings',
    hours: '06:30 — 11:00',
    subtitle:
      'Washed Belgian linen, unbleached cotton, and weightless drape for unhurried daylight.',
    caption:
      'Oversized ivory shirting worn loose in soft morning window light.',
    imageUrl:
      'https://images.pexels.com/photos/14677599/pexels-photo-14677599.jpeg?auto=compress&cs=tinysrgb&w=1200',
    imageAlt:
      'Minimalist portrait of a woman in an effortless white linen shirt bathed in soft morning daylight',
    fallbackColor: '#E5DFD3',
    editorialNote:
      'Slow Mornings strips away hardware and rigid interlining. Enzyme-washed flax and brushed cotton hold just enough structure to step onto the street for espresso without changing out of comfort.',
    fabricNotes: ['Washed Belgian Linen', 'Brushed Cotton Twill', 'Mother-of-Pearl'],
    palette: ['Paper White', 'Oatmeal', 'Raw Flax'],
  },
  {
    id: 'after-dark',
    plate: '03',
    title: 'After Dark',
    hours: '19:30 — Late',
    subtitle:
      'Nocturnal monochrome, sculpted lapels, and fluid silk-wool blends after streetlamps light.',
    caption:
      'Cropped architectural blazer layered over tonal evening tailoring.',
    imageUrl:
      'https://images.pexels.com/photos/20900581/pexels-photo-20900581/free-photo-of-woman-in-cropped-blouse-and-blazer.jpeg?auto=compress&cs=tinysrgb&w=1200',
    imageAlt:
      'Woman wearing a sharp black blazer and cropped top in moody evening editorial lighting',
    fallbackColor: '#2B2A28',
    editorialNote:
      'After Dark trades loud embellishment for proportion and shadow. Deep-dyed wool barathea, matte silk satin, and high-twist crepe catch ambient light along clean lapels and elongated sleeves.',
    fabricNotes: ['Silk-Wool Barathea', 'High-Twist Crepe', 'Matte Horn Buttons'],
    palette: ['Obsidian', 'Graphite', 'Midnight Cobalt'],
  },
];

export const BRAND_STORY = {
  eyebrow: 'The House · Brand Story',
  headline: 'Clothing indexed by the hour, not the hype cycle.',
  lead:
    'THREADLINE began with a single observation in our cutting room: the best-loved pieces in any wardrobe are the ones that bridge two very different parts of a day.',
  paragraphs: [
    'Instead of dividing collections into rigid trend drops, we design around three recurring rhythms—City Hours, Slow Mornings, and After Dark. Each garment is patterned to layer effortlessly across temperature shifts, transit, and unscripted evenings.',
    'Our fabrics come from heritage mills in Biella, Kortrijk, and Okayama, finished without synthetic sheen so cotton creases honestly and wool settles to the wearer over years rather than weeks.',
  ],
  imageUrl:
    'https://images.pexels.com/photos/30947677/pexels-photo-30947677/free-photo-of-stylish-man-adjusting-jacket-in-vintage-boutique.jpeg?auto=compress&cs=tinysrgb&w=1200',
  imageAlt:
    'Tailored jacket adjustment inside a warm, quiet atelier fitting room',
  fallbackColor: '#D6CEC0',
  plateLabel: 'Plate 05',
  caption:
    'First-fitting lapel balance check in the THREADLINE studio, autumn study.',
  pillars: [
    {
      label: '01 · Proportion',
      value: 'Architectural ease—drop-shoulder balance paired with clean vertical drape.',
    },
    {
      label: '02 · Material',
      value: 'Breathable natural fibers woven for tactile weight and year-round layering.',
    },
    {
      label: '03 · Cadence',
      value: 'Small numbered editions released slowly alongside our seasonal print index.',
    },
  ],
};

export const SEARCH_INDEX = [
  {
    id: 'city-hours',
    type: 'moment',
    title: 'City Hours',
    meta: '08:00 — 18:00 · Plate 01',
    description:
      'Architectural suiting, dry-hand gabardine, and sharp shoulders built for brisk crossings.',
  },
  {
    id: 'slow-mornings',
    type: 'moment',
    title: 'Slow Mornings',
    meta: '06:30 — 11:00 · Plate 02',
    description:
      'Washed Belgian linen, unbleached cotton, and weightless drape for unhurried daylight.',
  },
  {
    id: 'after-dark',
    type: 'moment',
    title: 'After Dark',
    meta: '19:30 — Late · Plate 03',
    description:
      'Nocturnal monochrome, sculpted lapels, and fluid silk-wool blends after dusk.',
  },
  {
    id: 'shop',
    type: 'page',
    title: 'The Shop — Complete Archive',
    meta: 'All Moments · 13 Pieces',
    description:
      'Browse Clothing, Shoes, and Accessories across City Hours, Slow Mornings, and After Dark.',
  },
  {
    id: 'moments',
    type: 'section',
    title: 'The Edit — Choose your moment',
    meta: 'Homepage Section',
    description: 'Explore all three curated editorial chapters side by side.',
  },
  {
    id: 'story',
    type: 'section',
    title: 'The House — Brand Story',
    meta: 'Editorial Essay',
    description:
      'How THREADLINE patterns garments around lived hours, natural fibers, and small editions.',
  },
  {
    id: 'newsletter',
    type: 'section',
    title: 'The Dispatch — Newsletter',
    meta: 'Footer Subscription',
    description:
      'Join the editorial dispatch for Issue notes and Part 2 shop access.',
  },
];
