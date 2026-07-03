export type Category = "Phones" | "Accessories" | "Smart Watches" | "Audio" | "Gaming";

export interface Product {
  id: string;
  name: string;
  category: Category;
  tagline: string;
  price: string;
  image: string;
  accent?: string;
}

export const categories: Category[] = [
  "Phones",
  "Accessories",
  "Smart Watches",
  "Audio",
  "Gaming",
];

export const products: Product[] = [
  {
    id: "aurum-pro",
    name: "Aurum Pro",
    category: "Phones",
    tagline: "Titanium frame. Gold-edge finish.",
    price: "$1,899",
    image: "/products/aurum-pro.png",
  },
  {
    id: "aurum-air",
    name: "Aurum Air",
    category: "Phones",
    tagline: "Featherweight. Full-day power.",
    price: "$1,299",
    image: "/products/aurum-air.png",
  },
  {
    id: "halo-buds",
    name: "Halo Buds",
    category: "Audio",
    tagline: "Spatial sound, sculpted in metal.",
    price: "$349",
    image: "/products/halo-buds.png",
  },
  {
    id: "meridian-watch",
    name: "Meridian Watch",
    category: "Smart Watches",
    tagline: "Sapphire face. Always on.",
    price: "$899",
    image: "/products/meridian-watch.png",
  },
  {
    id: "lumen-charger",
    name: "Lumen Dock",
    category: "Accessories",
    tagline: "Wireless charging, reimagined.",
    price: "$199",
    image: "/products/lumen-charger.png",
  },
  {
    id: "vector-pad",
    name: "Vector Pad",
    category: "Gaming",
    tagline: "Console-grade control, pocket-sized.",
    price: "$249",
    image: "/products/vector-pad.png",
  },
];

export const flagshipPhones = products.filter((p) => p.category === "Phones");
