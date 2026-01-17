export type FeaturedItem = {
  id: string;
  name: string;
  image: string;
  sale?: number; // %
  price: number;
  oldPrice?: number;
};

export const featured: FeaturedItem[] = [
  { id: "f1", name: "Nourishing Moisturizer", image: "/featured-1.png", sale: 35, price: 350, oldPrice: 540 },
  { id: "f2", name: "Revitalizing Eye Cream", image: "/featured-2.png", sale: 22, price: 316.4, oldPrice: 380 },
  { id: "f3", name: "UV Protection Sunscreen", image: "/featured-3.png", sale: 30, price: 315, oldPrice: 450 },
  { id: "f4", name: "Detoxifying Face Mask", image: "/featured-4.png", sale: 20, price: 291.2, oldPrice: 364 },
  { id: "f5", name: "Nourishing Lip Balm", image: "/featured-5.png", sale: 40, price: 215.3, oldPrice: 350 },
  { id: "f6", name: "Radiance Essence", image: "/featured-6.png", sale: 15, price: 295.8, oldPrice: 348 },
  { id: "f7", name: "Repair Night Cream", image: "/featured-7.png", sale: 25, price: 326.25, oldPrice: 435 },
  { id: "f8", name: "Purifying Micellar Water", image: "/featured-8.png", sale: 18, price: 255.0, oldPrice: 310 },
];
