// file: data/products.ts
import type { Product } from "@/lib/types";

export const products: Product[] = [
  {
    id: "spray-aurora-pink",
    name: "Aurora Pink Spray",
    slug: "aurora-pink-spray",
    description:
      "Rosa spray de pétalo abundante en tonos rosa suave, ideal para ramos románticos y arreglos de alto valor.",
    category: "Spray Roses",
    image_url: "/flowers/aurora-pink-spray.jpg",
    active: true,
    color: "Rosa",
    stem_length: "40–50 cm",
    pack: "10 tallos por ramo · 8 ramos por caja",
    featured: true,
  },
  {
    id: "spray-snow-white",
    name: "Snow White Spray",
    slug: "snow-white-spray",
    description:
      "Variedad blanca de alto contraste, muy apreciada en combinaciones minimalistas y arreglos de boda.",
    category: "Spray Roses",
    image_url: "/flowers/snow-white-spray.jpg",
    active: true,
    color: "Blanco",
    stem_length: "40–50 cm",
    pack: "10 tallos por ramo · 8 ramos por caja",
    featured: true,
  },
  {
    id: "spray-sunset-mix",
    name: "Sunset Mix Spray",
    slug: "sunset-mix-spray",
    description:
      "Mezcla de tonos cálidos (naranja, coral y amarillo) que aporta energía y color a displays de retail.",
    category: "Spray Roses Mix",
    image_url: "/flowers/sunset-mix-spray.jpg",
    active: true,
    color: "Multicolor",
    stem_length: "35–45 cm",
    pack: "12 tallos por ramo · 6 ramos por caja",
    featured: true,
  },
  {
    id: "spray-lavender-dream",
    name: "Lavender Dream Spray",
    slug: "lavender-dream-spray",
    description:
      "Tono lavanda elegante, muy usado en arreglos de temporada y colecciones especiales.",
    category: "Premium Collection",
    image_url: "/flowers/lavender-dream-spray.jpg",
    active: true,
    color: "Lavanda",
    stem_length: "45–55 cm",
    pack: "10 tallos por ramo · 8 ramos por caja",
    featured: false,
  },
  {
    id: "spray-cherry-red",
    name: "Cherry Red Spray",
    slug: "cherry-red-spray",
    description:
      "Rojo intenso de buena apertura, ideal para fechas especiales como San Valentín y días comerciales.",
    category: "Spray Roses",
    image_url: "/flowers/cherry-red-spray.jpg",
    active: true,
    color: "Rojo",
    stem_length: "40–50 cm",
    pack: "10 tallos por ramo · 8 ramos por caja",
    featured: false,
  },
  {
    id: "spray-cream-vanilla",
    name: "Cream Vanilla Spray",
    slug: "cream-vanilla-spray",
    description:
      "Tono crema cálido, perfecto para combinar con verdes y follajes en arreglos elegantes.",
    category: "Spray Roses",
    image_url: "/flowers/cream-vanilla-spray.jpg",
    active: true,
    color: "Crema",
    stem_length: "40–50 cm",
    pack: "10 tallos por ramo · 8 ramos por caja",
    featured: false,
  },
  {
    id: "spray-peach-blossom",
    name: "Peach Blossom Spray",
    slug: "peach-blossom-spray",
    description:
      "Color durazno suave, muy demandado en tendencias actuales de diseño floral.",
    category: "Trend Collection",
    image_url: "/flowers/peach-blossom-spray.jpg",
    active: true,
    color: "Durazno",
    stem_length: "40–50 cm",
    pack: "10 tallos por ramo · 8 ramos por caja",
    featured: false,
  },
  {
    id: "spray-green-apple",
    name: "Green Apple Spray",
    slug: "green-apple-spray",
    description:
      "Rosa spray en tonos verdosos que aporta frescura y contraste en displays modernos.",
    category: "Special Colors",
    image_url: "/flowers/green-apple-spray.jpg",
    active: true,
    color: "Verde",
    stem_length: "35–45 cm",
    pack: "10 tallos por ramo · 8 ramos por caja",
    featured: false,
  },
];

export function getProductBySlug(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug && p.active);
}

export function getCategories(): string[] {
  const set = new Set<string>();
  for (const p of products) {
    if (p.category) set.add(p.category);
  }
  return Array.from(set);
}

export function getColors(): string[] {
  const set = new Set<string>();
  for (const p of products) {
    if (p.color) set.add(p.color);
  }
  return Array.from(set);
}
