// file: components/ProductCard.tsx
import Link from "next/link";
import type { Product } from "@/lib/types";

interface Props {
  product: Product;
}

export default function ProductCard({ product }: Props) {
  const image = product.image_url ?? null;

  return (
    <Link href={`/productos/${product.slug}`} className="group">
      <article className="border rounded-xl bg-white overflow-hidden shadow-sm hover:shadow-md transition">
        <div className="relative h-40 w-full bg-slate-100 overflow-hidden">
          {image ? (
            <img
              src={image}
              alt={product.name}
              className="h-full w-full object-cover group-hover:scale-[1.03] transition-transform"
            />
          ) : (
            <div className="h-full w-full flex items-center justify-center text-xs text-slate-400">
              Sin imagen
            </div>
          )}
          {product.featured && (
            <span className="absolute top-2 left-2 text-[10px] bg-[--color-accent] text-black rounded-full px-2 py-[2px] font-semibold">
              Destacado
            </span>
          )}
        </div>
        <div className="p-3 space-y-1">
          <h3 className="text-sm font-semibold text-slate-900 truncate">
            {product.name}
          </h3>
          {product.category && (
            <p className="text-[11px] text-slate-500 truncate">
              {product.category}
            </p>
          )}
          {product.color && (
            <p className="text-[10px] text-slate-500">
              Color: {product.color}
            </p>
          )}
        </div>
      </article>
    </Link>
  );
}
