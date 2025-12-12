// file: app/productos/page.tsx
"use client";

import { useMemo, useState } from "react";
import SectionHeader from "@/components/SectionHeader";
import ProductCard from "@/components/ProductCard";
import { products as ALL_PRODUCTS, getCategories, getColors } from "@/data/products";

const ALL_CATEGORIES = ["Todas", ...getCategories()];
const ALL_COLORS = ["Todos", ...getColors()];

type SortOption = "relevance" | "az";

export default function ProductosPage() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState<string>("Todas");
  const [color, setColor] = useState<string>("Todos");
  const [sort, setSort] = useState<SortOption>("relevance");

  const products = useMemo(() => {
    let list = ALL_PRODUCTS.filter((p) => p.active);

    if (category !== "Todas") {
      list = list.filter((p) => p.category === category);
    }

    if (color !== "Todos") {
      list = list.filter((p) => (p.color ?? "").toLowerCase() === color.toLowerCase());
    }

    if (search.trim()) {
      const q = search.toLowerCase();
      list = list.filter((p) => {
        const text =
          (p.name + " " + (p.description ?? "") + " " + (p.category ?? "")).toLowerCase();
        return text.includes(q);
      });
    }

    if (sort === "az") {
      list = [...list].sort((a, b) => a.name.localeCompare(b.name));
    } else {
      // relevance: productos destacados primero
      list = [...list].sort((a, b) => {
        const aFeat = a.featured ? 1 : 0;
        const bFeat = b.featured ? 1 : 0;
        return bFeat - aFeat;
      });
    }

    return list;
  }, [search, category, color, sort]);

  return (
    <section className="space-y-6">
      <SectionHeader
        title="Catálogo de productos"
        subtitle="Explora las variedades de rosas spray, colecciones y colores disponibles."
      />

      {/* Barra de filtros estilo marketplace */}
      <div className="bg-white border rounded-xl p-4 shadow-sm space-y-4">
        <div className="flex flex-col md:flex-row gap-3 md:items-center">
          <div className="flex-1">
            <input
              type="text"
              placeholder="Buscar por nombre, colección o descripción..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full rounded-full border px-4 py-2 text-sm outline-none focus:ring-2 focus:ring-[--color-primary]"
            />
          </div>
          <div className="flex gap-2 text-xs flex-wrap">
            <select
              className="border rounded-full px-3 py-1 bg-white"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
            >
              {ALL_CATEGORIES.map((cat) => (
                <option key={cat} value={cat}>
                  {cat === "Todas" ? "Todas las colecciones" : cat}
                </option>
              ))}
            </select>

            <select
              className="border rounded-full px-3 py-1 bg-white"
              value={color}
              onChange={(e) => setColor(e.target.value)}
            >
              {ALL_COLORS.map((col) => (
                <option key={col} value={col}>
                  {col === "Todos" ? "Todos los colores" : col}
                </option>
              ))}
            </select>

            <select
              className="border rounded-full px-3 py-1 bg-white"
              value={sort}
              onChange={(e) => setSort(e.target.value as SortOption)}
            >
              <option value="relevance">Destacados primero</option>
              <option value="az">Nombre A–Z</option>
            </select>
          </div>
        </div>

        <p className="text-[11px] text-slate-500">
          Vista tipo marketplace: usa el buscador, filtra por colección y color, y luego entra
          al detalle de cada producto para ver más información técnica.
        </p>
      </div>

      {/* Grilla de productos */}
      <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-3">
        {products.length === 0 ? (
          <p className="text-sm text-slate-500">
            No encontramos productos con los filtros actuales. Prueba limpiando el buscador o
            cambiando de colección/color.
          </p>
        ) : (
          products.map((product) => <ProductCard key={product.id} product={product} />)
        )}
      </div>
    </section>
  );
}
