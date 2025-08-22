import { Product } from '../types/Product';

export const products: Product[] = [
  {
    id: '1',
    name: 'Wireless Noise-Canceling Headphones',
    price: 299.99,
    originalPrice: 399.99,
    image: 'https://images.pexels.com/photos/3394650/pexels-photo-3394650.jpeg?auto=compress&cs=tinysrgb&w=800',
    images: [
      'https://images.pexels.com/photos/3394650/pexels-photo-3394650.jpeg?auto=compress&cs=tinysrgb&w=800',
      'https://images.pexels.com/photos/205926/pexels-photo-205926.jpeg?auto=compress&cs=tinysrgb&w=800',
      'https://images.pexels.com/photos/3780681/pexels-photo-3780681.jpeg?auto=compress&cs=tinysrgb&w=800'
    ],
    category: 'Audio',
    description: 'Premium wireless headphones with industry-leading noise cancellation and exceptional sound quality.',
    features: [
      '30-hour battery life',
      'Active noise cancellation',
      'Bluetooth 5.0 connectivity',
      'Quick charge: 10 min = 5 hours',
      'Touch controls'
    ],
    specifications: {
      'Driver Size': '40mm',
      'Frequency Response': '20Hz - 20kHz',
      'Impedance': '32Ω',
      'Weight': '254g',
      'Connectivity': 'Bluetooth 5.0, 3.5mm jack'
    },
    rating: 4.8,
    reviewCount: 2847,
    inStock: true,
    badge: 'Best Seller'
  },
  {
    id: '2',
    name: 'Smart Fitness Watch',
    price: 399.99,
    image: 'https://images.pexels.com/photos/437037/pexels-photo-437037.jpeg?auto=compress&cs=tinysrgb&w=800',
    images: [
      'https://images.pexels.com/photos/437037/pexels-photo-437037.jpeg?auto=compress&cs=tinysrgb&w=800',
      'https://images.pexels.com/photos/1999463/pexels-photo-1999463.jpeg?auto=compress&cs=tinysrgb&w=800'
    ],
    category: 'Wearables',
    description: 'Advanced fitness tracking with health monitoring, GPS, and smart notifications.',
    features: [
      'Heart rate monitoring',
      'Built-in GPS',
      '7-day battery life',
      'Water resistant to 50m',
      'Sleep tracking'
    ],
    specifications: {
      'Display': '1.4" OLED',
      'Battery': '7 days',
      'Water Rating': '5ATM',
      'Connectivity': 'Bluetooth, Wi-Fi, GPS',
      'Sensors': 'Heart rate, SpO2, Accelerometer'
    },
    rating: 4.6,
    reviewCount: 1523,
    inStock: true
  },
  {
    id: '3',
    name: 'Wireless Charging Pad',
    price: 49.99,
    originalPrice: 69.99,
    image: 'https://images.pexels.com/photos/4217501/pexels-photo-4217501.jpeg?auto=compress&cs=tinysrgb&w=800',
    images: [
      'https://images.pexels.com/photos/4217501/pexels-photo-4217501.jpeg?auto=compress&cs=tinysrgb&w=800'
    ],
    category: 'Accessories',
    description: 'Fast wireless charging pad compatible with all Qi-enabled devices.',
    features: [
      '15W fast charging',
      'LED charging indicator',
      'Non-slip surface',
      'Temperature control',
      'Foreign object detection'
    ],
    specifications: {
      'Power Output': '15W max',
      'Efficiency': '≥75%',
      'Input': 'USB-C',
      'Dimensions': '100 x 100 x 8mm',
      'Compatibility': 'Qi-enabled devices'
    },
    rating: 4.4,
    reviewCount: 892,
    inStock: true,
    badge: 'New'
  },
  {
    id: '4',
    name: 'Bluetooth Speaker',
    price: 129.99,
    image: 'https://images.pexels.com/photos/1279813/pexels-photo-1279813.jpeg?auto=compress&cs=tinysrgb&w=800',
    images: [
      'https://images.pexels.com/photos/1279813/pexels-photo-1279813.jpeg?auto=compress&cs=tinysrgb&w=800'
    ],
    category: 'Audio',
    description: 'Portable Bluetooth speaker with 360-degree sound and waterproof design.',
    features: [
      '360-degree sound',
      'IPX7 waterproof',
      '24-hour battery',
      'Voice assistant support',
      'Party connect feature'
    ],
    specifications: {
      'Power': '20W',
      'Battery': '24 hours',
      'Connectivity': 'Bluetooth 5.1',
      'Water Rating': 'IPX7',
      'Dimensions': '210 x 95 x 95mm'
    },
    rating: 4.5,
    reviewCount: 1247,
    inStock: true
  },
  {
    id: '5',
    name: 'Gaming Mechanical Keyboard',
    price: 179.99,
    image: 'https://images.pexels.com/photos/2115256/pexels-photo-2115256.jpeg?auto=compress&cs=tinysrgb&w=800',
    images: [
      'https://images.pexels.com/photos/2115256/pexels-photo-2115256.jpeg?auto=compress&cs=tinysrgb&w=800'
    ],
    category: 'Gaming',
    description: 'Professional gaming keyboard with mechanical switches and RGB backlighting.',
    features: [
      'Mechanical red switches',
      'RGB backlighting',
      'Programmable macros',
      'Anti-ghosting',
      'Detachable cable'
    ],
    specifications: {
      'Switch Type': 'Mechanical Red',
      'Layout': 'Tenkeyless',
      'Backlighting': 'RGB',
      'Connection': 'USB-C',
      'Key Life': '50 million keystrokes'
    },
    rating: 4.7,
    reviewCount: 756,
    inStock: false
  },
  {
    id: '7',
    name: 'Ultra-Wide Gaming Monitor',
    price: 599.99,
    originalPrice: 799.99,
    image: 'https://images.pexels.com/photos/777001/pexels-photo-777001.jpeg?auto=compress&cs=tinysrgb&w=800',
    images: [
      'https://images.pexels.com/photos/777001/pexels-photo-777001.jpeg?auto=compress&cs=tinysrgb&w=800',
      'https://images.pexels.com/photos/1029757/pexels-photo-1029757.jpeg?auto=compress&cs=tinysrgb&w=800'
    ],
    category: 'Gaming',
    description: '34-inch curved ultra-wide monitor with 144Hz refresh rate and HDR support.',
    features: [
      '34" curved display',
      '144Hz refresh rate',
      'HDR10 support',
      'AMD FreeSync Premium',
      'USB-C connectivity'
    ],
    specifications: {
      'Screen Size': '34 inches',
      'Resolution': '3440 x 1440',
      'Refresh Rate': '144Hz',
      'Panel Type': 'VA',
      'Response Time': '1ms'
    },
    rating: 4.6,
    reviewCount: 892,
    inStock: true,
    badge: 'Gaming'
  },
  {
    id: '8',
    name: 'Wireless Earbuds Pro',
    price: 199.99,
    image: 'https://images.pexels.com/photos/8534088/pexels-photo-8534088.jpeg?auto=compress&cs=tinysrgb&w=800',
    images: [
      'https://images.pexels.com/photos/8534088/pexels-photo-8534088.jpeg?auto=compress&cs=tinysrgb&w=800'
    ],
    category: 'Audio',
    description: 'Premium wireless earbuds with active noise cancellation and spatial audio.',
    features: [
      'Active noise cancellation',
      'Spatial audio support',
      '6-hour battery + 24h case',
      'Wireless charging case',
      'Water resistant IPX4'
    ],
    specifications: {
      'Driver Size': '11mm',
      'Battery Life': '6h + 24h case',
      'Connectivity': 'Bluetooth 5.2',
      'Water Rating': 'IPX4',
      'Charging': 'USB-C, Wireless'
    },
    rating: 4.7,
    reviewCount: 1456,
    inStock: true
  },
  {
    id: '9',
    name: 'Laptop Stand Adjustable',
    price: 79.99,
    image: 'https://images.pexels.com/photos/4050315/pexels-photo-4050315.jpeg?auto=compress&cs=tinysrgb&w=800',
    images: [
      'https://images.pexels.com/photos/4050315/pexels-photo-4050315.jpeg?auto=compress&cs=tinysrgb&w=800'
    ],
    category: 'Accessories',
    description: 'Ergonomic aluminum laptop stand with adjustable height and angle.',
    features: [
      'Adjustable height and angle',
      'Aluminum construction',
      'Heat dissipation design',
      'Non-slip silicone pads',
      'Foldable and portable'
    ],
    specifications: {
      'Material': 'Aluminum alloy',
      'Compatibility': 'Up to 17" laptops',
      'Weight': '1.2kg',
      'Dimensions': '260 x 245 x 160mm',
      'Load Capacity': '10kg'
    },
    rating: 4.4,
    reviewCount: 634,
    inStock: true
  },
  {
    id: '10',
    name: 'Smart Home Security Camera',
    price: 149.99,
    image: 'https://images.pexels.com/photos/430208/pexels-photo-430208.jpeg?auto=compress&cs=tinysrgb&w=800',
    images: [
      'https://images.pexels.com/photos/430208/pexels-photo-430208.jpeg?auto=compress&cs=tinysrgb&w=800'
    ],
    category: 'Smart Home',
    description: '1080p wireless security camera with night vision and motion detection.',
    features: [
      '1080p HD video',
      'Night vision up to 30ft',
      'Motion detection alerts',
      'Two-way audio',
      'Cloud storage included'
    ],
    specifications: {
      'Resolution': '1080p',
      'Field of View': '110°',
      'Night Vision': '30ft range',
      'Storage': 'Cloud + microSD',
      'Connectivity': 'Wi-Fi 2.4GHz'
    },
    rating: 4.3,
    reviewCount: 1123,
    inStock: true,
    badge: 'New'
  },
  {
    id: '12',
    name: 'RGB Gaming Mouse',
    price: 89.99,
    image: 'https://images.pexels.com/photos/2115257/pexels-photo-2115257.jpeg?auto=compress&cs=tinysrgb&w=800',
    images: [
      'https://images.pexels.com/photos/2115257/pexels-photo-2115257.jpeg?auto=compress&cs=tinysrgb&w=800'
    ],
    category: 'Gaming',
    description: 'High-precision gaming mouse with customizable RGB lighting and programmable buttons.',
    features: [
      '16,000 DPI sensor',
      'Customizable RGB lighting',
      '8 programmable buttons',
      'Ergonomic design',
      'Gaming software included'
    ],
    specifications: {
      'DPI': 'Up to 16,000',
      'Buttons': '8 programmable',
      'Connectivity': 'USB wired',
      'Polling Rate': '1000Hz',
      'Weight': '95g'
    },
    rating: 4.5,
    reviewCount: 876,
    inStock: true
  },
  {
    id: '13',
    name: 'Tablet 10.9-inch',
    price: 449.99,
    image: 'https://images.pexels.com/photos/1334597/pexels-photo-1334597.jpeg?auto=compress&cs=tinysrgb&w=800',
    images: [
      'https://images.pexels.com/photos/1334597/pexels-photo-1334597.jpeg?auto=compress&cs=tinysrgb&w=800',
      'https://images.pexels.com/photos/1334598/pexels-photo-1334598.jpeg?auto=compress&cs=tinysrgb&w=800'
    ],
    category: 'Tablets',
    description: 'Powerful 10.9-inch tablet with high-resolution display and all-day battery life.',
    features: [
      '10.9" Liquid Retina display',
      'A14 Bionic chip',
      '12MP cameras',
      'All-day battery life',
      'Apple Pencil support'
    ],
    specifications: {
      'Display': '10.9" Liquid Retina',
      'Processor': 'A14 Bionic',
      'Storage': '64GB',
      'Camera': '12MP wide',
      'Battery': 'Up to 10 hours'
    },
    rating: 4.6,
    reviewCount: 1789,
    inStock: true
  },
  {
    id: '14',
    name: 'USB-C Hub 7-in-1',
    price: 59.99,
    image: 'https://images.pexels.com/photos/163100/circuit-circuit-board-resistor-computer-163100.jpeg?auto=compress&cs=tinysrgb&w=800',
    images: [
      'https://images.pexels.com/photos/163100/circuit-circuit-board-resistor-computer-163100.jpeg?auto=compress&cs=tinysrgb&w=800'
    ],
    category: 'Accessories',
    description: 'Versatile 7-in-1 USB-C hub with HDMI, USB ports, and SD card reader.',
    features: [
      '4K HDMI output',
      '3x USB 3.0 ports',
      'SD/microSD card slots',
      'USB-C PD charging',
      'Compact aluminum design'
    ],
    specifications: {
      'HDMI': '4K@60Hz',
      'USB Ports': '3x USB 3.0',
      'Card Reader': 'SD/microSD',
      'Power Delivery': '100W',
      'Compatibility': 'USB-C devices'
    },
    rating: 4.4,
    reviewCount: 567,
    inStock: true
  },
  {
    id: '15',
    name: 'Smart LED Light Bulbs (4-Pack)',
    price: 39.99,
    image: 'https://images.pexels.com/photos/1112598/pexels-photo-1112598.jpeg?auto=compress&cs=tinysrgb&w=800',
    images: [
      'https://images.pexels.com/photos/1112598/pexels-photo-1112598.jpeg?auto=compress&cs=tinysrgb&w=800'
    ],
    category: 'Smart Home',
    description: 'Color-changing smart LED bulbs with voice control and app connectivity.',
    features: [
      '16 million colors',
      'Voice control compatible',
      'Smartphone app control',
      'Energy efficient',
      'Schedule and timer functions'
    ],
    specifications: {
      'Brightness': '800 lumens',
      'Power': '9W LED',
      'Lifespan': '25,000 hours',
      'Connectivity': 'Wi-Fi 2.4GHz',
      'Base': 'E26/E27'
    },
    rating: 4.2,
    reviewCount: 934,
    inStock: true
  },
  {
    id: '16',
    name: 'Webcam 4K Ultra HD',
    price: 119.99,
    image: 'https://images.pexels.com/photos/4050302/pexels-photo-4050302.jpeg?auto=compress&cs=tinysrgb&w=800',
    images: [
      'https://images.pexels.com/photos/4050302/pexels-photo-4050302.jpeg?auto=compress&cs=tinysrgb&w=800'
    ],
    category: 'Accessories',
    description: 'Professional 4K webcam with auto-focus and built-in microphone.',
    features: [
      '4K Ultra HD video',
      'Auto-focus technology',
      'Built-in stereo microphones',
      'Privacy shutter',
      'Plug and play setup'
    ],
    specifications: {
      'Resolution': '4K@30fps, 1080p@60fps',
      'Field of View': '90°',
      'Focus': 'Auto-focus',
      'Microphone': 'Dual stereo',
      'Connectivity': 'USB 3.0'
    },
    rating: 4.5,
    reviewCount: 723,
    inStock: true
  },
  {
    id: '17',
    name: 'Power Bank 20000mAh',
    price: 49.99,
    image: 'https://images.pexels.com/photos/4792729/pexels-photo-4792729.jpeg?auto=compress&cs=tinysrgb&w=800',
    images: [
      'https://images.pexels.com/photos/4792729/pexels-photo-4792729.jpeg?auto=compress&cs=tinysrgb&w=800'
    ],
    category: 'Accessories',
    description: 'High-capacity power bank with fast charging and multiple device support.',
    features: [
      '20000mAh capacity',
      'Fast charging 18W',
      'Multiple device charging',
      'LED power indicator',
      'Safety protection'
    ],
    specifications: {
      'Capacity': '20000mAh',
      'Input': 'USB-C 18W',
      'Output': '2x USB-A, 1x USB-C',
      'Weight': '420g',
      'Dimensions': '158 x 74 x 19mm'
    },
    rating: 4.3,
    reviewCount: 1456,
    inStock: true
  },
  {
    id: '19',
    name: 'Smart Thermostat',
    price: 199.99,
    image: 'https://images.pexels.com/photos/1112598/pexels-photo-1112598.jpeg?auto=compress&cs=tinysrgb&w=800',
    images: [
      'https://images.pexels.com/photos/1112598/pexels-photo-1112598.jpeg?auto=compress&cs=tinysrgb&w=800'
    ],
    category: 'Smart Home',
    description: 'Energy-saving smart thermostat with learning capabilities and remote control.',
    features: [
      'Learning algorithm',
      'Remote smartphone control',
      'Energy usage reports',
      'Voice control compatible',
      'Easy installation'
    ],
    specifications: {
      'Display': '3.3" color touchscreen',
      'Connectivity': 'Wi-Fi, Bluetooth',
      'Compatibility': 'Most HVAC systems',
      'Sensors': 'Temperature, humidity, motion',
      'Power': 'Rechargeable battery'
    },
    rating: 4.6,
    reviewCount: 1234,
    inStock: true
  },
  {
    id: '20',
    name: 'VR Headset',
    price: 399.99,
    image: 'https://images.pexels.com/photos/123335/pexels-photo-123335.jpeg?auto=compress&cs=tinysrgb&w=800',
    images: [
      'https://images.pexels.com/photos/123335/pexels-photo-123335.jpeg?auto=compress&cs=tinysrgb&w=800'
    ],
    category: 'Gaming',
    description: 'Immersive VR headset with high-resolution displays and spatial tracking.',
    features: [
      'High-resolution OLED displays',
      '6DOF tracking',
      'Built-in spatial audio',
      'Adjustable IPD',
      'Extensive game library'
    ],
    specifications: {
      'Display': 'Dual OLED 1832x1920',
      'Refresh Rate': '90Hz',
      'Field of View': '110°',
      'Tracking': '6DOF inside-out',
      'Audio': 'Built-in spatial'
    },
    rating: 4.5,
    reviewCount: 892,
    inStock: false
  },
  {
    id: '21',
    name: 'Wireless Mouse Pad with Charging',
    price: 69.99,
    image: 'https://images.pexels.com/photos/2115256/pexels-photo-2115256.jpeg?auto=compress&cs=tinysrgb&w=800',
    images: [
      'https://images.pexels.com/photos/2115256/pexels-photo-2115256.jpeg?auto=compress&cs=tinysrgb&w=800'
    ],
    category: 'Accessories',
    description: 'Large gaming mouse pad with built-in wireless charging zone.',
    features: [
      'Wireless charging zone',
      'Large gaming surface',
      'RGB lighting',
      'Non-slip rubber base',
      'Water-resistant surface'
    ],
    specifications: {
      'Size': '800 x 300 x 4mm',
      'Charging': 'Qi wireless 10W',
      'Surface': 'Micro-textured cloth',
      'Base': 'Natural rubber',
      'Lighting': 'RGB LED'
    },
    rating: 4.3,
    reviewCount: 445,
    inStock: true
  },
  {
    id: '22',
    name: 'Bluetooth Trackpad',
    price: 129.99,
    image: 'https://images.pexels.com/photos/163100/circuit-circuit-board-resistor-computer-163100.jpeg?auto=compress&cs=tinysrgb&w=800',
    images: [
      'https://images.pexels.com/photos/163100/circuit-circuit-board-resistor-computer-163100.jpeg?auto=compress&cs=tinysrgb&w=800'
    ],
    category: 'Accessories',
    description: 'Precision Bluetooth trackpad with multi-touch gestures and force touch.',
    features: [
      'Multi-touch gestures',
      'Force touch technology',
      'Rechargeable battery',
      'Low-profile design',
      'Universal compatibility'
    ],
    specifications: {
      'Connectivity': 'Bluetooth 5.0',
      'Battery': '1 month usage',
      'Dimensions': '160 x 115 x 6mm',
      'Surface': 'Glass multi-touch',
      'Compatibility': 'Windows, macOS'
    },
    rating: 4.4,
    reviewCount: 334,
    inStock: true
  },
  {
    id: '23',
    name: 'Smart Door Lock',
    price: 249.99,
    image: 'https://images.pexels.com/photos/430208/pexels-photo-430208.jpeg?auto=compress&cs=tinysrgb&w=800',
    images: [
      'https://images.pexels.com/photos/430208/pexels-photo-430208.jpeg?auto=compress&cs=tinysrgb&w=800'
    ],
    category: 'Smart Home',
    description: 'Keyless smart door lock with fingerprint, keypad, and smartphone access.',
    features: [
      'Fingerprint recognition',
      'Keypad entry',
      'Smartphone app control',
      'Auto-lock function',
      'Activity monitoring'
    ],
    specifications: {
      'Authentication': 'Fingerprint, PIN, App',
      'Battery': '6-12 months',
      'Connectivity': 'Wi-Fi, Bluetooth',
      'Users': 'Up to 100',
      'Installation': 'Standard door prep'
    },
    rating: 4.5,
    reviewCount: 678,
    inStock: true,
    badge: 'Secure'
  },
  {
    id: '24',
    name: 'Portable Monitor 15.6"',
    price: 199.99,
    image: 'https://images.pexels.com/photos/777001/pexels-photo-777001.jpeg?auto=compress&cs=tinysrgb&w=800',
    images: [
      'https://images.pexels.com/photos/777001/pexels-photo-777001.jpeg?auto=compress&cs=tinysrgb&w=800'
    ],
    category: 'Accessories',
    description: 'Ultra-thin portable monitor with USB-C connectivity and built-in speakers.',
    features: [
      '15.6" Full HD display',
      'USB-C single cable',
      'Built-in speakers',
      'Ultra-thin design',
      'Adjustable stand included'
    ],
    specifications: {
      'Screen Size': '15.6 inches',
      'Resolution': '1920 x 1080',
      'Brightness': '250 nits',
      'Connectivity': 'USB-C, HDMI',
      'Weight': '700g'
    },
    rating: 4.4,
    reviewCount: 567,
    inStock: true
  },
];

export const categories = ['All', 'Audio', 'Wearables', 'Accessories', 'Gaming', 'Smart Home', 'Tablets'];