// lib/products.ts
export type Product = {
    id: string;
    name: string;
    price: number;
    category: string;
    description: string;
    details: string[];
  };
  
  export const products: Product[] = [
    {
      id: 'trail-runner-jacket',
      name: 'Trail Runner Jacket',
      price: 128,
      category: 'Outerwear',
      description:
        "A packable shell built for shifting weather — light enough to forget you're wearing it, tough enough to matter when it rains.",
      details: [
        'Waterproof, 2.5-layer shell',
        'Packs into its own pocket',
        '212g / 7.5oz',
      ],
    },
    {
      id: 'field-notebook',
      name: 'Field Notebook',
      price: 18,
      category: 'Stationery',
      description:
        'Stitched binding, weatherproof cover. Made for notes taken standing up, outdoors, in a hurry.',
      details: [
        '96 pages, dot grid',
        'Weatherproof cover',
        'Lies flat when open',
      ],
    },
    {
      id: 'desk-lamp-01',
      name: 'Desk Lamp 01',
      price: 84,
      category: 'Home',
      description:
        'A single arm, a single joint, a warm 2700K bulb. Nothing about it asks for your attention.',
      details: ['Stepless dimmer', 'Aluminum body', '2.5m cable'],
    },
  ];
  
  export function getProduct(id: string): Product | undefined {
    return products.find((p) => p.id === id);
  }
  