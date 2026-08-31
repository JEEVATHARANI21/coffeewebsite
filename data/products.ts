export interface ProductFeature {
  title: string;
  description: string;
  icon: string;
}

export interface ProductStat {
  label: string;
  value: string;
}

export interface StorySection {
  step: string;
  eyebrow: string;
  title: string;
  subtitle: string;
  description: string;
}

export interface DetailsSection {
  title: string;
  subtitle: string;
  description: string;
  highlights: string[];
}

export interface FreshnessSection {
  title: string;
  subtitle: string;
  description: string;
  metrics: { label: string; value: string }[];
}

export interface BuyNowSection {
  price: string;
  originalPrice?: string;
  unit: string;
  inStock: boolean;
  tags: string[];
  deliveryPromise: string;
  returnPolicy: string;
}

export interface Product {
  id: string;
  name: string;
  tagline: string;
  price: string;
  description: string;
  folderPath: string;
  totalFrames: number;
  themeColor: string;
  gradient: string;
  features: ProductFeature[];
  stats: ProductStat[];
  storySections: StorySection[];
  detailsSection: DetailsSection;
  freshnessSection: FreshnessSection;
  buyNowSection: BuyNowSection;
}

export const PRODUCTS: Product[] = [
  {
    id: 'strawberry',
    name: 'Primo Strawberry Coffee',
    tagline: 'Smooth. Bold. Explosive.',
    price: '₹130',
    description: 'A revolutionary fusion of slow-extracted highland Arabica espresso and vibrant cold-pressed alpine strawberries infused with sea-salt caramel.',
    folderPath: '/images/prime',
    totalFrames: 120,
    themeColor: '#C62828',
    gradient: 'linear-gradient(135deg, #8B0000 0%, #C62828 100%)',
    stats: [
      { label: 'Real Berry Extract', value: '100%' },
      { label: 'Arabica Elevation', value: '1,800m' },
      { label: 'Natural Calories', value: '95 kcal' },
      { label: 'Extraction Bar', value: '9 Bars' },
    ],
    features: [
      {
        title: 'Cold-Pressed Alpine Berries',
        description: 'Harvested at peak ripeness to preserve pure natural sweetness and vivid aromatic brightness.',
        icon: 'Strawberry',
      },
      {
        title: 'Single-Origin Arabica Espresso',
        description: 'Micro-batched espresso roasted to unlock deep velvet cocoa and subtle roasted caramel undertones.',
        icon: 'Flame',
      },
      {
        title: 'Cascading Velvet Texture',
        description: 'Infused with micro-foam body for a rich commercial pour that lingers effortlessly on the palate.',
        icon: 'Sparkles',
      },
    ],
    storySections: [
      {
        step: '01',
        eyebrow: 'THE ORIGIN',
        title: 'ALPINE HARVEST',
        subtitle: 'Peak Maturity Hand-Picked Berries',
        description: 'Grown on sun-drenched mountain terraces. Selected individually by master foragers to guarantee explosive berry character.',
      },
      {
        step: '02',
        eyebrow: 'THE EXTRACTION',
        title: 'MICRO-BATCH ROAST',
        subtitle: 'Slow Cold Infusion Process',
        description: 'Steeped alongside high-altitude Arabica roast for 18 hours to extract delicate berry oils without bitterness.',
      },
      {
        step: '03',
        eyebrow: 'THE FUSION',
        title: 'VELVET BALANCE',
        subtitle: 'Handcrafted Caramel Wave',
        description: 'Poured over crystal ice with house-infused sea-salt caramel for a luxurious, multi-layered texture.',
      },
      {
        step: '04',
        eyebrow: 'THE MOMENT',
        title: 'UNLEASH THE EXPLOSION',
        subtitle: 'An Unforgettable Sensory Commercial Experience',
        description: 'Made to slow down time and elevate your everyday beverage ritual into a moment of pure luxury.',
      },
    ],
    detailsSection: {
      title: 'CRAFTED WITHOUT COMPROMISE',
      subtitle: 'Artisanal Precision in Every Bottle',
      description: 'Every batch of Primo Strawberry Coffee undergoes calibrated 9-bar pressure extraction and micro-filtration to deliver an ultra-smooth, explosive flavor profile.',
      highlights: [
        'Zero artificial preservatives or synthetic flavors',
        '100% natural fruit sugars and single-origin coffee beans',
        'Rich in natural antioxidants and berry polyphenols',
        'Cold-sealed in eco-glass bottles for maximum freshness',
      ],
    },
    freshnessSection: {
      title: 'THE COLD-SEALED FRESHNESS GUARANTEE',
      subtitle: 'From Alpine Estate to Your Doorstep',
      description: 'Flash-chilled immediately after small-batch blending to lock in peak aroma, velvet crema, and natural fruit intensity.',
      metrics: [
        { label: 'Storage Temperature', value: '2°C – 4°C' },
        { label: 'Freshness Shelf Life', value: '21 Days' },
        { label: 'Batch Volume', value: '500 Liters' },
      ],
    },
    buyNowSection: {
      price: '₹130',
      originalPrice: '₹180',
      unit: '350ml Glass Bottle',
      inStock: true,
      tags: ['Best Seller', 'Fresh Batch', 'Cold Express Delivery'],
      deliveryPromise: 'Delivered in chilled insulated packaging within 45 minutes',
      returnPolicy: '100% Satisfaction Guarantee or instant replacement',
    },
  },
];
