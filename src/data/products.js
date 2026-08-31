export const PRODUCTS = [
  {
    id: 'iced-caramel-latte',
    name: 'Iced Caramel Latte',
    category: 'Signature',
    price: 249,
    formattedPrice: '₹249',
    description: 'Double shot rich espresso, silky cold milk, artisanal sea-salt caramel syrup, and handcrafted foam finish.',
    ingredients: ['Rich espresso', 'Cold milk', 'Premium caramel', 'Handcrafted finish'],
    badge: 'Signature Craft',
    frameIndex: 60, // Uses frame from coffee sequence
    image: '/assets/coffee/ezgif-frame-060.jpg',
    accentColor: '#c88a58',
    notes: ['Flavor: Salted Butter Caramel & Roasted Almond', 'Intensity: 4/5', 'Serving: 350ml Iced']
  },
  {
    id: 'artisan-espresso',
    name: 'Artisan Espresso',
    category: 'Classics',
    price: 149,
    formattedPrice: '₹149',
    description: 'Extracted under 9 bars of calibrated pressure. Thick hazelnut crema with dark cocoa and berry undertones.',
    ingredients: ['100% Single Origin Arabica', 'Calibrated 9-Bar Extraction'],
    badge: 'Pure Extract',
    frameIndex: 15,
    image: '/assets/coffee/ezgif-frame-015.jpg',
    accentColor: '#d49b6a',
    notes: ['Flavor: Dark Chocolate & Black Cherry', 'Intensity: 5/5', 'Serving: 30ml']
  },
  {
    id: 'velvet-cappuccino',
    name: 'Velvet Cappuccino',
    category: 'Classics',
    price: 199,
    formattedPrice: '₹199',
    description: 'Equal parts dense espresso, steamed micro-foam milk, and dusted dark Belgian cocoa powder.',
    ingredients: ['Espresso', 'Micro-foam Whole Milk', 'Belgian Cocoa Dust'],
    badge: 'Barista Choice',
    frameIndex: 40,
    image: '/assets/coffee/ezgif-frame-040.jpg',
    accentColor: '#e08738',
    notes: ['Flavor: Creamy Milk Chocolate & Toasted Hazelnut', 'Intensity: 3/5', 'Serving: 240ml Hot']
  },
  {
    id: 'nitro-cold-brew',
    name: 'Slow Brew Cold Brew',
    category: 'Cold Brews',
    price: 229,
    formattedPrice: '₹229',
    description: 'Steeped cold for 20 hours. Ultra-smooth, naturally sweet, with low acidity and rich cascading texture.',
    ingredients: ['20-Hour Cold Brew Extract', 'Filtered Spring Water', 'Ice Spheres'],
    badge: '20H Infusion',
    frameIndex: 90,
    image: '/assets/coffee/ezgif-frame-090.jpg',
    accentColor: '#a66b38',
    notes: ['Flavor: Brown Sugar, Vanilla & Molasses', 'Intensity: 4/5', 'Serving: 400ml Cold']
  },
  {
    id: 'dark-cocoa-mocha',
    name: 'Dark Cocoa Mocha',
    category: 'Signature',
    price: 219,
    formattedPrice: '₹219',
    description: 'Rich dark chocolate ganache melted into fresh espresso and steamed velvety milk, topped with grated cacao.',
    ingredients: ['70% Single-Origin Cacao', 'Espresso', 'Steamed Milk'],
    badge: 'Indulgent',
    frameIndex: 110,
    image: '/assets/coffee/ezgif-frame-110.jpg',
    accentColor: '#8c502b',
    notes: ['Flavor: Bittersweet Dark Chocolate & Toasted Oak', 'Intensity: 4/5', 'Serving: 300ml']
  }
];

export const STORY_STEPS = [
  {
    step: '01',
    title: 'THE BEANS',
    subtitle: 'High-Altitude Single Origin',
    description: 'Hand-picked from 1,800m elevation micro-lots. Grown in nutrient-dense volcanic soil to cultivate deep, complex flavor profiles with natural sweetness.',
    frame: '/assets/coffee/ezgif-frame-020.jpg'
  },
  {
    step: '02',
    title: 'THE ROAST',
    subtitle: 'Micro-Batch Precision',
    description: 'Slowly roasted in small batches to precise temperature curves. We unlock rich notes of caramel, dark chocolate, and toasted almond without bitterness.',
    frame: '/assets/coffee/ezgif-frame-050.jpg'
  },
  {
    step: '03',
    title: 'THE CRAFT',
    subtitle: 'Master Barista Extraction',
    description: 'Every espresso shot is measured to the decigram and extracted with exact water pressure and temperature to produce velvet crema and body.',
    frame: '/assets/coffee/ezgif-frame-080.jpg'
  },
  {
    step: '04',
    title: 'THE MOMENT',
    subtitle: 'Uncompromising Quality',
    description: 'Poured over crystal ice with house-made sea-salt caramel and cold artisanal milk. Made to slow down time and savor every single sip.',
    frame: '/assets/coffee/ezgif-frame-115.jpg'
  }
];

export const TESTIMONIALS = [
  {
    quote: '“Smooth, rich and absolutely addictive. The scroll through their website feels as premium as the coffee itself.”',
    author: 'Elena Rostova',
    title: 'Specialty Coffee Critic'
  },
  {
    quote: '“Feels like my favorite high-end boutique café, right at home. The caramel latte balance is sheer perfection.”',
    author: 'Marcus Vance',
    title: 'Architect & Coffee Connoisseur'
  },
  {
    quote: '“The iced caramel latte is unbelievable. You can taste the depth of real espresso and artisanal caramel in every sip.”',
    author: 'Sophia Chen',
    title: 'Creative Director'
  }
];
