// Starting points for each kind of business, plus the style options.
export const PALETTES = [
  { id: 'forest',  name: 'Forest',  bg: '#ffffff', soft: '#eef3ec', ink: '#13241b', main: '#1f5b40', accent: '#e8794a' },
  { id: 'blush',   name: 'Blush',   bg: '#fff8f6', soft: '#fbe6e1', ink: '#2a1614', main: '#c2405a', accent: '#2a1614' },
  { id: 'espresso',name: 'Espresso',bg: '#fbf7f1', soft: '#efe5d6', ink: '#24170f', main: '#3b2314', accent: '#d9822b' },
  { id: 'ink',     name: 'Ink',     bg: '#ffffff', soft: '#f1f1f1', ink: '#0e0e0e', main: '#0e0e0e', accent: '#ff4d2e' },
  { id: 'ocean',   name: 'Ocean',   bg: '#f6fbff', soft: '#dceefb', ink: '#0b2233', main: '#1257a6', accent: '#ffb627' },
  { id: 'sun',     name: 'Sunny',   bg: '#fffdf4', soft: '#fff0b8', ink: '#221d08', main: '#221d08', accent: '#ff6b2c' },
  { id: 'night',   name: 'Night',   bg: '#111316', soft: '#1c2026', ink: '#f2f2ef', main: '#c8f26a', accent: '#c8f26a' }
];

export const FONTS = [
  { id: 'modern',  name: 'Modern',  head: 'Syne',             body: 'DM Sans',  w: 800 },
  { id: 'classic', name: 'Classic', head: 'Playfair Display', body: 'Inter',    w: 700 },
  { id: 'friendly',name: 'Friendly',head: 'Fredoka',          body: 'Nunito',   w: 600 },
  { id: 'bold',    name: 'Bold',    head: 'Anton',            body: 'Inter',    w: 400 },
  { id: 'soft',    name: 'Soft',    head: 'Unbounded',        body: 'Manrope',  w: 600 }
];
export const FONT_URL = 'https://fonts.googleapis.com/css2?family=Syne:wght@800&family=DM+Sans:wght@400;600;700&family=Playfair+Display:wght@700&family=Inter:wght@400;600;700&family=Fredoka:wght@600&family=Nunito:wght@400;600;700&family=Anton&family=Unbounded:wght@600&family=Manrope:wght@400;600;700&display=swap';
export const fontUrl = f => `https://fonts.googleapis.com/css2?family=${f.head.replace(/ /g, '+')}:wght@${f.w}&family=${f.body.replace(/ /g, '+')}:wght@400;600;700&display=swap`;

export const HEROES = [
  { id: 'split',  name: 'Split' },
  { id: 'center', name: 'Centered' },
  { id: 'poster', name: 'Poster' }
];

export const SHAPES = [
  { id: 'round', name: 'Round', r: 999, card: 22 },
  { id: 'soft',  name: 'Soft',  r: 12,  card: 14 },
  { id: 'sharp', name: 'Sharp', r: 0,   card: 0 }
];

export const KINDS = {
  flowers: {
    label: 'Flower shop', motif: 'flower',
    name: 'Bloom & Co', tagline: 'Fresh flowers, tied by hand and delivered today.',
    about: 'We are a small flower studio. Every morning we pick the freshest stems from local growers and tie them into bouquets that feel wild, soft and personal.',
    palette: 'blush', font: 'classic', hero: 'split', shape: 'round', currency: 'kr',
    products: [
      { name: 'Wild meadow bouquet', price: 449, text: 'Seasonal stems, loose and airy' },
      { name: 'Classic red roses',  price: 590, text: 'Twelve long-stem roses' },
      { name: 'Peony cloud',        price: 650, text: 'Soft pink peonies, in season' },
      { name: 'Dried flower wreath',price: 520, text: 'Lasts for months' },
      { name: 'Tulip bunch',        price: 249, text: 'Ten tulips, mixed colours' },
      { name: 'Flower subscription',price: 1290, text: 'A fresh bouquet every week for a month' }
    ]
  },
  coffee: {
    label: 'Coffee roastery', motif: 'bag',
    name: 'North Roast', tagline: 'Small-batch coffee, roasted on Mondays and shipped on Tuesdays.',
    about: 'We roast in small batches so every bag arrives within days of roasting. We buy directly from farms we know, and we print the roast date on every bag.',
    palette: 'espresso', font: 'modern', hero: 'poster', shape: 'soft', currency: 'kr',
    products: [
      { name: 'Ethiopia Guji',     price: 189, text: 'Light roast. Peach, jasmine, honey' },
      { name: 'Colombia Huila',    price: 169, text: 'Medium roast. Caramel, red apple' },
      { name: 'House espresso',    price: 159, text: 'Chocolate, hazelnut, long finish' },
      { name: 'Decaf Peru',        price: 169, text: 'Sugarcane process, sweet and round' },
      { name: 'Tasting box',       price: 449, text: 'Three 100 g bags to compare' },
      { name: 'Ceramic dripper',   price: 349, text: 'Brew like a barista at home' }
    ]
  },
  fashion: {
    label: 'Clothing boutique', motif: 'shirt',
    name: 'Studio Nord', tagline: 'Simple clothes, made to last. Designed in small runs.',
    about: 'We make a few pieces at a time, in good fabrics, in sizes for real people. No seasons, no sales chasing. Just clothes you will wear for years.',
    palette: 'ink', font: 'bold', hero: 'poster', shape: 'sharp', currency: 'kr',
    products: [
      { name: 'Heavy cotton tee',  price: 399, text: 'Boxy fit, 240 g cotton' },
      { name: 'Wool overshirt',    price: 1490, text: 'Recycled wool, two pockets' },
      { name: 'Wide trousers',     price: 990, text: 'Pleated, high waist' },
      { name: 'Knitted beanie',    price: 299, text: 'Merino, one size' },
      { name: 'Canvas tote',       price: 249, text: 'Big enough for a laptop' },
      { name: 'Hoodie',            price: 899, text: 'Brushed inside, heavy weight' }
    ]
  },
  bakery: {
    label: 'Bakery', motif: 'bread',
    name: 'Crumb', tagline: 'Sourdough and buns from our oven to your table.',
    about: 'We bake with long fermentation, stone-ground flour and real butter. Order before 20:00 and pick up warm bread the next morning.',
    palette: 'sun', font: 'friendly', hero: 'center', shape: 'round', currency: 'kr',
    products: [
      { name: 'Country sourdough', price: 79, text: '48-hour fermented loaf' },
      { name: 'Cinnamon buns, 4 pcs', price: 120, text: 'Soft, sticky, Nordic style' },
      { name: 'Seeded rye',        price: 85, text: 'Dense and full of seeds' },
      { name: 'Croissants, 4 pcs', price: 140, text: 'All butter, flaky' },
      { name: 'Birthday cake',     price: 450, text: 'Order 2 days ahead' },
      { name: 'Weekend box',       price: 299, text: 'Bread, buns and jam for two' }
    ]
  },
  ceramics: {
    label: 'Ceramics studio', motif: 'vase',
    name: 'Kiln Studio', tagline: 'Handmade ceramics for everyday tables. Each piece is one of a kind.',
    about: 'Everything is thrown on the wheel and glazed by hand in our studio. Small marks and differences are part of the charm. We also run weekend wheel classes.',
    palette: 'forest', font: 'soft', hero: 'split', shape: 'soft', currency: 'kr',
    products: [
      { name: 'Everyday mug',      price: 290, text: 'Holds 300 ml, speckled glaze' },
      { name: 'Serving bowl',      price: 590, text: 'Large, for salads and pasta' },
      { name: 'Bud vase',          price: 240, text: 'For a single stem' },
      { name: 'Plate set of 4',    price: 990, text: 'Dinner plates, matte white' },
      { name: 'Wheel class',       price: 850, text: 'Three hours, all materials included' },
      { name: 'Gift card',         price: 500, text: 'Any amount, never expires' }
    ]
  }
};

export const blank = kind => {
  const k = KINDS[kind];
  return {
    kind, name: k.name, tagline: k.tagline, about: k.about,
    palette: k.palette, font: k.font, hero: k.hero, shape: k.shape, currency: k.currency,
    products: k.products.map((p, i) => ({ ...p, id: kind + i, img: '' })),
    show: { about: true, products: true, faq: true, contact: true },
    faq: [
      ['How do I order?', 'Add products to the cart and send the order. We confirm by message within a few hours.'],
      ['How do I pay?', 'Pay by card or mobile payment when you pick up, or on delivery.'],
      ['Do you deliver?', 'Yes, in the city for a small fee, or pick up for free.']
    ],
    lang: 'en',
    order: 'whatsapp',
    phone: '4790000000',
    email: 'hello@example.com',
    address: 'Main street 1, Oslo',
    hours: 'Mon–Fri 10–18, Sat 10–16',
    instagram: ''
  };
};
