export interface Product {
  id: string;
  name: string;
  price: number;
  description: string;
  category: string;
  images: string[];
  sizes: string[];
  isNew?: boolean;
  isBestSeller?: boolean;
  isLimited?: boolean;
  stockCount: number;
}

export const PRODUCTS: Product[] = [
  {
    id: '1',
    name: 'CORE OVERSIZED TEE',
    price: 45,
    description: 'A premium heavyweight cotton tee with a relaxed, oversized fit. Dropped shoulders and a thick ribbed collar for a modern urban silhouette.',
    category: 'Tops',
    images: [
      'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?q=80&w=1000&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?q=80&w=1000&auto=format&fit=crop'
    ],
    sizes: ['S', 'M', 'L', 'XL'],
    isNew: true,
    stockCount: 15
  },
  {
    id: '2',
    name: 'BACKLANE CARGO PANTS',
    price: 120,
    description: 'Technical cargo pants featuring multiple utility pockets and adjustable ankle straps. Crafted from durable water-resistant nylon.',
    category: 'Bottoms',
    images: [
      'https://images.unsplash.com/photo-1624371414361-e6709482451e?q=80&w=1000&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?q=80&w=1000&auto=format&fit=crop'
    ],
    sizes: ['30', '32', '34', '36'],
    isBestSeller: true,
    stockCount: 5
  },
  {
    id: '3',
    name: 'URBAN BOMBER JACKET',
    price: 180,
    description: 'A sleek, minimalist bomber jacket with a matte finish. Lightweight insulation makes it perfect for transitional weather.',
    category: 'Outerwear',
    images: [
      'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?q=80&w=1000&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1551028719-00167b16eac5?q=80&w=1000&auto=format&fit=crop'
    ],
    sizes: ['M', 'L', 'XL'],
    isLimited: true,
    stockCount: 3
  },
  {
    id: '4',
    name: 'SIGNATURE HOODIE',
    price: 85,
    description: 'Ultra-soft fleece hoodie with a structured hood and minimal branding. Designed for daily comfort and effortless style.',
    category: 'Tops',
    images: [
      'https://images.unsplash.com/photo-1556821840-3a63f95609a7?q=80&w=1000&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?q=80&w=1000&auto=format&fit=crop'
    ],
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    isNew: true,
    stockCount: 20
  },
  {
    id: '5',
    name: 'ESSENTIAL BEANIE',
    price: 30,
    description: 'Rib-knit beanie made from a soft wool blend. A versatile accessory to complete any urban look.',
    category: 'Accessories',
    images: [
      'https://images.unsplash.com/photo-1576871337632-b9aef4c17ab9?q=80&w=1000&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1631541909061-70e088197115?q=80&w=1000&auto=format&fit=crop'
    ],
    sizes: ['One Size'],
    stockCount: 50
  },
  {
    id: '6',
    name: 'GRAPHIC LOGO TEE',
    price: 40,
    description: 'Classic fit tee featuring the Backlane signature logo in high-density print. 100% organic cotton.',
    category: 'Tops',
    images: [
      'https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?q=80&w=1000&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1562157873-818bc0726f68?q=80&w=1000&auto=format&fit=crop'
    ],
    sizes: ['S', 'M', 'L', 'XL'],
    stockCount: 12
  }
];
