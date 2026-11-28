export const PRODUCT_CATEGORIES = ['All', 'Clothing', 'Shoes', 'Accessories'];

export const SORT_OPTIONS = [
  { value: 'featured', label: 'Featured' },
  { value: 'price-asc', label: 'Price: Low to High' },
  { value: 'price-desc', label: 'Price: High to Low' },
];

export const PRODUCTS = [
  {
    id: 'mercer-double-breasted-trench',
    plate: '01',
    name: 'Mercer Double-Breasted Trench',
    price: 680,
    category: 'Clothing',
    moment: 'city-hours',
    momentLabel: 'City Hours',
    colors: [
      { name: 'Warm Sand', hex: '#C8B9A2' },
      { name: 'Ink Black', hex: '#181816' },
    ],
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    fabric: 'Water-repellent Italian cotton gabardine with horn buttons',
    description:
      'Cut with generous raglan sleeves and a deep storm flap for brisk morning commutes across shifting temperatures.',
    imageUrl:
      'https://images.pexels.com/photos/14790509/pexels-photo-14790509.jpeg?auto=compress&cs=tinysrgb&w=1000',
    imageAlt:
      'Model wearing a tailored warm sand double-breasted trench coat in daylight',
    images: [
      {
        url: 'https://images.pexels.com/photos/14790509/pexels-photo-14790509.jpeg?auto=compress&cs=tinysrgb&w=1200',
        alt: 'Model wearing a tailored warm sand double-breasted trench coat in daylight',
        caption: 'Front study — worn open over crisp morning shirting.',
      },
      {
        url: 'https://images.pexels.com/photos/36946580/pexels-photo-36946580.jpeg?auto=compress&cs=tinysrgb&w=1200',
        alt: 'Full-length editorial view of a belted beige trench coat in city light',
        caption: 'Silhouette study — storm collar and storm-flap drape.',
      },
    ],
    fallbackColor: '#DDD4C6',
    featuredOrder: 1,
  },
  {
    id: 'atelier-wool-tailored-suit',
    plate: '02',
    name: 'Atelier Wool Tailored Blazer',
    price: 540,
    category: 'Clothing',
    moment: 'city-hours',
    momentLabel: 'City Hours',
    colors: [
      { name: 'Charcoal Wool', hex: '#373634' },
      { name: 'Slate Herringbone', hex: '#63625E' },
    ],
    sizes: ['XS', 'S', 'M', 'L'],
    fabric: '100% combed virgin wool woven in Biella, half-lined cupro',
    description:
      'Unpadded natural shoulder line with elongated lapels and concealed interior pocket for transit cards and notebooks.',
    imageUrl:
      'https://images.pexels.com/photos/20183906/pexels-photo-20183906/free-photo-of-girl-walking-in-suit-and-with-bag.jpeg?auto=compress&cs=tinysrgb&w=1000',
    imageAlt:
      'Woman walking across a city street in a relaxed tailored wool blazer and matching trousers',
    images: [
      {
        url: 'https://images.pexels.com/photos/20183906/pexels-photo-20183906/free-photo-of-girl-walking-in-suit-and-with-bag.jpeg?auto=compress&cs=tinysrgb&w=1200',
        alt: 'Woman walking across a city street in a relaxed tailored wool blazer and matching trousers',
        caption: 'Street movement — relaxed single-breasted drape.',
      },
      {
        url: 'https://images.pexels.com/photos/30947677/pexels-photo-30947677/free-photo-of-stylish-man-adjusting-jacket-in-vintage-boutique.jpeg?auto=compress&cs=tinysrgb&w=1200',
        alt: 'Tailored wool jacket fitting inside the atelier room',
        caption: 'Atelier study — lapel roll and shoulder balance.',
      },
    ],
    fallbackColor: '#CFC8BC',
    featuredOrder: 2,
  },
  {
    id: 'kortrijk-washed-linen-shirt',
    plate: '03',
    name: 'Kortrijk Washed Linen Shirt',
    price: 245,
    category: 'Clothing',
    moment: 'slow-mornings',
    momentLabel: 'Slow Mornings',
    colors: [
      { name: 'Paper White', hex: '#F3EFE6' },
      { name: 'Oatmeal Flax', hex: '#D8CEBE' },
    ],
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    fabric: '100% enzyme-washed Belgian flax with mother-of-pearl buttons',
    description:
      'Dropped back yoke and deep side gussets made to fall easily over morning trousers or bare skin.',
    imageUrl:
      'https://images.pexels.com/photos/14677599/pexels-photo-14677599.jpeg?auto=compress&cs=tinysrgb&w=1000',
    imageAlt:
      'Woman wearing a relaxed paper-white washed linen button-up shirt in morning light',
    images: [
      {
        url: 'https://images.pexels.com/photos/14677599/pexels-photo-14677599.jpeg?auto=compress&cs=tinysrgb&w=1200',
        alt: 'Woman wearing a relaxed paper-white washed linen button-up shirt in morning light',
        caption: 'Morning light — unstarched collar and fluid cuff.',
      },
      {
        url: 'https://images.pexels.com/photos/22441297/pexels-photo-22441297.jpeg?auto=compress&cs=tinysrgb&w=1200',
        alt: 'Minimalist neutral shirting styled in serene daylight',
        caption: 'Daylight study — enzyme-washed Belgian flax weave.',
      },
    ],
    fallbackColor: '#E5DFD3',
    featuredOrder: 3,
  },
  {
    id: 'barathea-cropped-evening-blazer',
    plate: '04',
    name: 'Barathea Cropped Evening Blazer',
    price: 590,
    category: 'Clothing',
    moment: 'after-dark',
    momentLabel: 'After Dark',
    colors: [
      { name: 'Obsidian', hex: '#141413' },
      { name: 'Midnight Cobalt', hex: '#0F2557' },
    ],
    sizes: ['XS', 'S', 'M', 'L'],
    fabric: 'Silk-wool barathea with matte satin undercollar',
    description:
      'A crisp cropped silhouette balanced by a sharp peak lapel and clean concealed front closure for after-hours dressing.',
    imageUrl:
      'https://images.pexels.com/photos/20900581/pexels-photo-20900581/free-photo-of-woman-in-cropped-blouse-and-blazer.jpeg?auto=compress&cs=tinysrgb&w=1000',
    imageAlt:
      'Editorial evening portrait featuring a structured black cropped blazer',
    images: [
      {
        url: 'https://images.pexels.com/photos/20900581/pexels-photo-20900581/free-photo-of-woman-in-cropped-blouse-and-blazer.jpeg?auto=compress&cs=tinysrgb&w=1200',
        alt: 'Editorial evening portrait featuring a structured black cropped blazer',
        caption: 'Evening study — cropped hem and clean lapel line.',
      },
      {
        url: 'https://images.pexels.com/photos/39833474/pexels-photo-39833474/free-photo-of-elegant-black-and-white-portrait-of-a-woman.jpeg?auto=compress&cs=tinysrgb&w=1200',
        alt: 'Monochrome portrait emphasizing dark evening tailoring',
        caption: 'Shadow study — high-twist silk-wool barathea.',
      },
    ],
    fallbackColor: '#2B2A28',
    featuredOrder: 4,
  },
  {
    id: 'square-toe-leather-loafer',
    plate: '05',
    name: 'Square-Toe Leather Loafer',
    price: 460,
    category: 'Shoes',
    moment: 'city-hours',
    momentLabel: 'City Hours',
    colors: [
      { name: 'Espresso Calf', hex: '#3A2A22' },
      { name: 'Ink Black', hex: '#171716' },
    ],
    sizes: ['EU 36', 'EU 37', 'EU 38', 'EU 39', 'EU 40', 'EU 41'],
    fabric: 'Full-grain Italian calfskin with Blake-stitched leather sole',
    description:
      'Low architectural heel and chiselled square apron built for long city blocks without sacrificing poise.',
    imageUrl:
      'https://images.pexels.com/photos/35070982/pexels-photo-35070982.jpeg?auto=compress&cs=tinysrgb&w=1000',
    imageAlt:
      'Minimalist leather loafers styled on pavement in editorial daylight',
    images: [
      {
        url: 'https://images.pexels.com/photos/35070982/pexels-photo-35070982.jpeg?auto=compress&cs=tinysrgb&w=1200',
        alt: 'Minimalist leather loafers styled on pavement in editorial daylight',
        caption: 'Profile view — square apron toe and stacked heel.',
      },
      {
        url: 'https://images.pexels.com/photos/29258015/pexels-photo-29258015.jpeg?auto=compress&cs=tinysrgb&w=1200',
        alt: 'Close-up leather footwear texture and stitching detail',
        caption: 'Construction study — hand-burnished calfskin welt.',
      },
    ],
    fallbackColor: '#D4CCC0',
    featuredOrder: 5,
  },
  {
    id: 'structured-bridle-folio-tote',
    plate: '06',
    name: 'Structured Bridle Folio Tote',
    price: 520,
    category: 'Accessories',
    moment: 'city-hours',
    momentLabel: 'City Hours',
    colors: [
      { name: 'Saddle Tan', hex: '#9A6844' },
      { name: 'Ink Black', hex: '#191918' },
    ],
    sizes: ['One Size'],
    fabric: 'Vegetable-tanned bridle leather, raw suede interior',
    description:
      'Vertical architectural proportions sized for a 14-inch laptop, sketchbook, and folded trench.',
    imageUrl:
      'https://images.pexels.com/photos/36365228/pexels-photo-36365228/free-photo-of-stylish-leather-tote-bags-on-white-background.jpeg?auto=compress&cs=tinysrgb&w=1000',
    imageAlt:
      'Minimalist structured leather tote bag photographed against a clean light backdrop',
    images: [
      {
        url: 'https://images.pexels.com/photos/36365228/pexels-photo-36365228/free-photo-of-stylish-leather-tote-bags-on-white-background.jpeg?auto=compress&cs=tinysrgb&w=1200',
        alt: 'Minimalist structured leather tote bag photographed against a clean light backdrop',
        caption: 'Studio plate — rigid gusset and rolled leather straps.',
      },
      {
        url: 'https://images.pexels.com/photos/6650001/pexels-photo-6650001.jpeg?auto=compress&cs=tinysrgb&w=1200',
        alt: 'Minimalist leather bag detail in soft daylight',
        caption: 'Finish study — vegetable-tanned grain and edge paint.',
      },
    ],
    fallbackColor: '#E3DDD2',
    featuredOrder: 6,
  },
  {
    id: 'unbleached-ribbed-lounge-knit',
    plate: '07',
    name: 'Unbleached Ribbed Lounge Knit',
    price: 310,
    category: 'Clothing',
    moment: 'slow-mornings',
    momentLabel: 'Slow Mornings',
    colors: [
      { name: 'Raw Ecru', hex: '#E6DFD1' },
      { name: 'Heather Stone', hex: '#B9B1A3' },
    ],
    sizes: ['XS', 'S', 'M', 'L'],
    fabric: 'Organic combed cotton and superfine merino rib knit',
    description:
      'Soft wide-rib drape with elongated cuffs designed for quiet window light and effortless layering.',
    imageUrl:
      'https://images.pexels.com/photos/14641438/pexels-photo-14641438.jpeg?auto=compress&cs=tinysrgb&w=1000',
    imageAlt:
      'Minimalist neutral ribbed knit sweater photographed in soft natural lighting',
    images: [
      {
        url: 'https://images.pexels.com/photos/14641438/pexels-photo-14641438.jpeg?auto=compress&cs=tinysrgb&w=1200',
        alt: 'Minimalist neutral ribbed knit sweater photographed in soft natural lighting',
        caption: 'Primary plate — wide-rib collar and relaxed sleeve.',
      },
      {
        url: 'https://images.pexels.com/photos/12299940/pexels-photo-12299940.jpeg?auto=compress&cs=tinysrgb&w=1200',
        alt: 'Neutral knitwear layered in warm morning interior light',
        caption: 'Layering study — unbleached cotton-merino drape.',
      },
    ],
    fallbackColor: '#DFD8CA',
    featuredOrder: 7,
  },
  {
    id: 'soft-minimal-day-mule',
    plate: '08',
    name: 'Soft Minimal Day Mule',
    price: 320,
    category: 'Shoes',
    moment: 'slow-mornings',
    momentLabel: 'Slow Mornings',
    colors: [
      { name: 'Bone Leather', hex: '#E4DDD0' },
      { name: 'Taupe Suede', hex: '#A59A8B' },
    ],
    sizes: ['EU 36', 'EU 37', 'EU 38', 'EU 39', 'EU 40'],
    fabric: 'Supple glove leather upper with cushioned footbed',
    description:
      'Slip-on ease with a rounded minimal vamp that transitions from apartment hardwood to neighborhood errands.',
    imageUrl:
      'https://images.pexels.com/photos/27204301/pexels-photo-27204301.jpeg?auto=compress&cs=tinysrgb&w=1000',
    imageAlt:
      'Minimalist neutral leather footwear photographed on a clean studio surface',
    images: [
      {
        url: 'https://images.pexels.com/photos/27204301/pexels-photo-27204301.jpeg?auto=compress&cs=tinysrgb&w=1200',
        alt: 'Minimalist neutral leather footwear photographed on a clean studio surface',
        caption: 'Studio plate — unlined glove-leather vamp.',
      },
      {
        url: 'https://images.pexels.com/photos/8346223/pexels-photo-8346223.jpeg?auto=compress&cs=tinysrgb&w=1200',
        alt: 'Side angle of minimalist neutral slip-on shoe',
        caption: 'Sole study — low contoured cork and leather footbed.',
      },
    ],
    fallbackColor: '#E2DBD0',
    featuredOrder: 8,
  },
  {
    id: 'atelier-printed-silk-scarf',
    plate: '09',
    name: 'Atelier Printed Silk Scarf',
    price: 145,
    category: 'Accessories',
    moment: 'slow-mornings',
    momentLabel: 'Slow Mornings',
    colors: [
      { name: 'Cobalt & Cream', hex: '#0047FF' },
      { name: 'Ochre Ink', hex: '#B88346' },
    ],
    sizes: ['One Size'],
    fabric: '100% Como silk twill with hand-rolled edges',
    description:
      'Featherweight square scarf knotted loosely over crisp shirting or tied at the handle of a canvas tote.',
    imageUrl:
      'https://images.pexels.com/photos/36455711/pexels-photo-36455711/free-photo-of-colorful-silk-scarf-on-white-shirt.jpeg?auto=compress&cs=tinysrgb&w=1000',
    imageAlt: 'Silk twill scarf draped over a crisp white shirt collar',
    images: [
      {
        url: 'https://images.pexels.com/photos/36455711/pexels-photo-36455711/free-photo-of-colorful-silk-scarf-on-white-shirt.jpeg?auto=compress&cs=tinysrgb&w=1200',
        alt: 'Silk twill scarf draped over a crisp white shirt collar',
        caption: 'Collar study — knotted over poplin shirting.',
      },
      {
        url: 'https://images.pexels.com/photos/26617656/pexels-photo-26617656/free-photo-of-folded-scarf-of-dior-in-hand.jpeg?auto=compress&cs=tinysrgb&w=1200',
        alt: 'Folded printed silk twill scarf held in hand',
        caption: 'Texture study — hand-rolled Como twill hem.',
      },
    ],
    fallbackColor: '#EAE4D9',
    featuredOrder: 9,
  },
  {
    id: 'fluid-bias-silk-slip-dress',
    plate: '10',
    name: 'Fluid Bias Silk Slip Dress',
    price: 480,
    category: 'Clothing',
    moment: 'after-dark',
    momentLabel: 'After Dark',
    colors: [
      { name: 'Espresso Silk', hex: '#2E2522' },
      { name: 'Champagne Slate', hex: '#C7BFB2' },
    ],
    sizes: ['XS', 'S', 'M', 'L'],
    fabric: 'Heavyweight 30-momme mulberry silk cut on the true bias',
    description:
      'Skims the frame without cling and layers cleanly beneath an evening blazer once the temperature drops.',
    imageUrl:
      'https://images.pexels.com/photos/5822660/pexels-photo-5822660.jpeg?auto=compress&cs=tinysrgb&w=1000',
    imageAlt:
      'Editorial portrait of a fluid bias-cut minimalist dress in warm evening light',
    images: [
      {
        url: 'https://images.pexels.com/photos/5822660/pexels-photo-5822660.jpeg?auto=compress&cs=tinysrgb&w=1200',
        alt: 'Editorial portrait of a fluid bias-cut minimalist dress in warm evening light',
        caption: 'Evening study — bias-cut 30-momme silk movement.',
      },
      {
        url: 'https://images.pexels.com/photos/20117711/pexels-photo-20117711.jpeg?auto=compress&cs=tinysrgb&w=1200',
        alt: 'Minimalist draped evening dress silhouette in muted lighting',
        caption: 'Back drape — clean French-seamed neckline.',
      },
    ],
    fallbackColor: '#C9BFB3',
    featuredOrder: 10,
  },
  {
    id: 'sculpted-heel-ankle-boot',
    plate: '11',
    name: 'Sculpted Heel Ankle Boot',
    price: 530,
    category: 'Shoes',
    moment: 'after-dark',
    momentLabel: 'After Dark',
    colors: [
      { name: 'Obsidian Calf', hex: '#141414' },
      { name: 'Deep Oxblood', hex: '#471F24' },
    ],
    sizes: ['EU 36', 'EU 37', 'EU 38', 'EU 39', 'EU 40', 'EU 41'],
    fabric: 'Smooth box calfskin with 55mm architectural heel',
    description:
      'Close-fitting ankle shaft with an understated almond toe engineered to disappear neatly under wide trousers.',
    imageUrl:
      'https://images.pexels.com/photos/26851197/pexels-photo-26851197.jpeg?auto=compress&cs=tinysrgb&w=1000',
    imageAlt:
      'Sleek dark leather heeled boots in a moody evening fashion study',
    images: [
      {
        url: 'https://images.pexels.com/photos/26851197/pexels-photo-26851197.jpeg?auto=compress&cs=tinysrgb&w=1200',
        alt: 'Sleek dark leather heeled boots in a moody evening fashion study',
        caption: 'Evening plate — almond toe and sculptural 55mm block heel.',
      },
      {
        url: 'https://images.pexels.com/photos/34736062/pexels-photo-34736062.jpeg?auto=compress&cs=tinysrgb&w=1200',
        alt: 'Side silhouette of dark leather ankle boots',
        caption: 'Profile study — close-cut shaft and concealed zip.',
      },
    ],
    fallbackColor: '#302D2A',
    featuredOrder: 11,
  },
  {
    id: 'nocturne-oversized-plaid-coat',
    plate: '12',
    name: 'Nocturne Check Wool Overcoat',
    price: 640,
    category: 'Clothing',
    moment: 'city-hours',
    momentLabel: 'City Hours',
    colors: [
      { name: 'Muted Espresso Check', hex: '#54463C' },
      { name: 'Graphite Check', hex: '#3C3D3F' },
    ],
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    fabric: 'Brushed Scottish wool check with horn button placket',
    description:
      'Oversized single-breasted drape designed to slip effortlessly over sharp suiting or weekend knitwear.',
    imageUrl:
      'https://images.pexels.com/photos/33401553/pexels-photo-33401553/free-photo-of-stylish-woman-wearing-oversized-plaid-blazer.jpeg?auto=compress&cs=tinysrgb&w=1000',
    imageAlt:
      'Woman wearing an oversized plaid tailored coat along a cobblestone city street',
    images: [
      {
        url: 'https://images.pexels.com/photos/33401553/pexels-photo-33401553/free-photo-of-stylish-woman-wearing-oversized-plaid-blazer.jpeg?auto=compress&cs=tinysrgb&w=1200',
        alt: 'Woman wearing an oversized plaid tailored coat along a cobblestone city street',
        caption: 'Street plate — oversized shoulder and brushed wool check.',
      },
      {
        url: 'https://images.pexels.com/photos/7232403/pexels-photo-7232403.jpeg?auto=compress&cs=tinysrgb&w=1200',
        alt: 'Tailored wool coat worn layered in cool city weather',
        caption: 'Proportion study — dropped lapel and deep welt pockets.',
      },
    ],
    fallbackColor: '#C6BEB2',
    featuredOrder: 12,
  },
  {
    id: 'minimal-clutch-evening-pouch',
    plate: '13',
    name: 'Minimal Folded Evening Pouch',
    price: 275,
    category: 'Accessories',
    moment: 'after-dark',
    momentLabel: 'After Dark',
    colors: [
      { name: 'Obsidian Grain', hex: '#161615' },
      { name: 'Cobalt Lacquer', hex: '#0047FF' },
    ],
    sizes: ['One Size'],
    fabric: 'Soft nappa leather with concealed magnetic frame',
    description:
      'Slim hand-held pouch sized for keys, phone, and evening essentials without visible hardware.',
    imageUrl:
      'https://images.pexels.com/photos/5417929/pexels-photo-5417929.jpeg?auto=compress&cs=tinysrgb&w=1000',
    imageAlt:
      'Minimalist dark leather fashion accessory held in an editorial studio portrait',
    images: [
      {
        url: 'https://images.pexels.com/photos/5417929/pexels-photo-5417929.jpeg?auto=compress&cs=tinysrgb&w=1200',
        alt: 'Minimalist dark leather fashion accessory held in an editorial studio portrait',
        caption: 'Evening study — concealed magnetic frame in soft nappa.',
      },
      {
        url: 'https://images.pexels.com/photos/6650001/pexels-photo-6650001.jpeg?auto=compress&cs=tinysrgb&w=1200',
        alt: 'Close-up leather clutch craftsmanship detail',
        caption: 'Interior finish — tonal lambskin lining.',
      },
    ],
    fallbackColor: '#3A3734',
    featuredOrder: 13,
  },
];
