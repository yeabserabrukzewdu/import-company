import { ProductDetail, StatItem } from './types';

export const STATS: StatItem[] = [
  {
    id: 'countries',
    value: '20+',
    label: 'Countries Served',
    description: 'Expanding our footprint across Europe, North America, Asia, and the Middle East.'
  },
  {
    id: 'quality',
    value: '100%',
    label: 'Quality Guaranteed',
    description: 'Stringent multi-level quality controls from farms to final shipping ports.'
  },
  {
    id: 'experience',
    value: '10+',
    label: 'Years of Experience',
    description: 'Decades of deep agricultural expertise and reliable international trade relationships.'
  }
];

export const PRODUCTS: ProductDetail[] = [
  {
    id: 'coffee',
    name: 'Coffee Export',
    tagline: 'High-quality Ethiopian coffee beans with rich aroma and global taste.',
    description: 'Ethiopia is the birthplace of Arabica coffee. Our coffee beans are meticulously sourced from the finest highland altitudes, hand-picked at peak ripeness, and processed using both wet and dry methods to preserve their unique origin profiles, exceptional acidity, and complex floral and fruity notes.',
    image: '/src/assets/images/coffee_export_1782326587686.jpg',
    color: 'amber',
    accentColor: '#D97706',
    specifications: [
      { label: 'Origin Altitudes', value: '1,500m - 2,200m above sea level' },
      { label: 'Moisture Content', value: '10.5% - 11.8%' },
      { label: 'Grade Standards', value: 'Grade 1 & Grade 2 Specialty' },
      { label: 'Processing Types', value: 'Washed, Natural (Sundried), Honey Process' },
      { label: 'Screen Sizes', value: 'Screen 14 to 18 (90%+ Uniformity)' },
      { label: 'Defect Rates', value: 'Strictly less than 5 defects per 350g sample' }
    ],
    varieties: [
      { name: 'Yirgacheffe', description: 'Famous for its intensely floral aroma, light-to-medium body, sweet citrus acidity, and delicate tea-like notes.' },
      { name: 'Sidamo', description: 'Known for its balanced medium body, bright acidity, and complex flavor profiles of dark chocolate, berries, and spice.' },
      { name: 'Guji', description: 'Highly sought-after specialty coffee showing luscious notes of sweet peach, jasmine, nectarine, and a creamy, velvety mouthfeel.' },
      { name: 'Harar', description: 'A classic wild-grown dry-processed coffee boasting heavy body, winey acidity, and rich, blueberry-like berry undertones.' }
    ],
    features: [
      '100% Organic Arabica beans certified at source',
      'Traceability back to individual micro-regions and cooperatives',
      'Custom roasting profiles available on bulk demand',
      'Eco-friendly packaging designed to lock in optimal freshness'
    ]
  },
  {
    id: 'livestock',
    name: 'Livestock Export',
    tagline: 'Healthy and well-bred livestock meeting international animal health standards.',
    description: 'We export premium, healthy, and organic livestock, primarily sourced from the pastoral highlands of Eastern and Southern Ethiopia. Our animals feed on natural pastures, ensuring rich lean meat with superior texture. All livestock undergo strict clinical examinations, vaccinations, and standardized quarantine processes in state-of-the-art quarantine centers.',
    image: '/src/assets/images/livestock_export_1782326604516.jpg',
    color: 'emerald',
    accentColor: '#059669',
    specifications: [
      { label: 'Primary Breeds', value: 'Borena Cattle, Barka Cattle, Highland Sheep, Somali Goats' },
      { label: 'Health Clearance', value: '100% vaccinated (FMD, PPR, Pasteurellosis)' },
      { label: 'Average Weight', value: 'Cattle: 320kg-450kg | Sheep & Goats: 38kg-55kg' },
      { label: 'Quarantine Period', value: 'Minimum of 21 days under strict veterinary supervision' },
      { label: 'Target Markets', value: 'GCC Countries (Saudi Arabia, UAE, Oman, Qatar, Bahrain, Kuwait)' },
      { label: 'Certifications', value: 'MoA (Ministry of Agriculture) Health & Origin Certificate' }
    ],
    varieties: [
      { name: 'Borena Cattle', description: 'Highly resilient breed renowned for superior beef yield, premium marbling, and excellent adaptive qualities to global climates.' },
      { name: 'Somali Goat', description: 'Extremely popular in the Middle East, favored for its lean, flavorful meat and high carcass dressing percentage.' },
      { name: 'Highland Sheep', description: 'Naturally reared on cool highland plains, producing extraordinarily tender and tasty mutton sought after for traditional cuisine.' }
    ],
    features: [
      '100% organic pasture-fed and free-range grazing',
      'Strict compliance with OIE (World Organisation for Animal Health) guidelines',
      'State-of-the-art veterinary facilities and custom climate-controlled transport vessels',
      'Halal certified slaughtering services available upon custom partnership request'
    ]
  },
  {
    id: 'fruits',
    name: 'Fruits Export',
    tagline: 'Fresh and natural fruits sourced from the fertile lands of Ethiopia.',
    description: 'Blessed with diverse microclimates, fertile volcanic soils, and abundant sunlight, Ethiopia produces exceptional tropical and subtropical fruits. We work hand-in-hand with verified growers and agricultural hubs across the Rift Valley and Oromia. Our cold chain starts immediately at harvest to lock in moisture, vitamins, and peak freshness.',
    image: '/src/assets/images/fruits_export_1782326618222.jpg',
    color: 'orange',
    accentColor: '#EA580C',
    specifications: [
      { label: 'Key Produce', value: 'Hass & Fuerte Avocado, Tommy Atkins & Keitt Mango, Cavendish Banana, Papaya' },
      { label: 'Grade Standard', value: 'Grade A Export Class' },
      { label: 'Cold Chain Temp', value: 'Avocado: 5°C - 7°C | Mango: 10°C - 12°C' },
      { label: 'Relative Humidity', value: '85% - 90% (customized per fruit type)' },
      { label: 'Packaging', value: '4kg/10kg heavy-duty telescopic corrugated export boxes' },
      { label: 'Sizing / Counts', value: 'Avocados: Size 12 to 24 | Mangoes: Size 8 to 14' }
    ],
    varieties: [
      { name: 'Hass Avocado', description: 'Creamy, rich in healthy monounsaturated oils, thick dark pebbled skin, possessing an extended shelf life perfect for sea freight.' },
      { name: 'Fuerte Avocado', description: 'Smooth, bright-green skin, pear-shaped, famous for its rich buttery flavor and easy-peel characteristic.' },
      { name: 'Tommy Atkins Mango', description: 'Beautifully colored yellow-orange-red fruit, sweet-tart dense flesh, highly durable, perfect for international logistics.' },
      { name: 'Cavendish Banana', description: 'Grown along lush river valleys, highly uniform, exceptionally sweet, and packed under precise humidity controls.' }
    ],
    features: [
      'GlobalGAP compliance and organic certifications across partnering farms',
      'Rigorous wash, sorting, brushing, and sizing automated processes',
      'Continuous cold-chain tracking from farm, customs clearance, to cargo holding',
      'Fast-track air-freight and efficient sea-freight configurations'
    ]
  }
];

export const SERVICES = [
  {
    title: 'Quality Assurance',
    description: 'We enforce thorough laboratory tests and inspections at every step to guarantee maximum phytosanitary safety and product standard excellence.'
  },
  {
    title: 'Global Logistics',
    description: 'We orchestrate robust land-sea-air shipping routes utilizing professional carriers to deliver fresh cargo under strict speed and climate controls.'
  },
  {
    title: 'Customs Support',
    description: 'Our experienced legal team handles all export licenses, customs clearances, international certificate verification, and quarantine papers seamlessly.'
  },
  {
    title: 'Customer Satisfaction',
    description: 'We provide dedicated personal account managers, 24/7 delivery tracking, flexible payment terms, and direct custom batch adjustments.'
  }
];
