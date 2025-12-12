// file: app/productos/[slug]/page.tsx
import Link from "next/link";
import Product3DViewer from "@/components/Product3DViewer";
import type { Product } from "@/lib/types";
import { getProductBySlug } from "@/data/products";

interface PageProps {
  params: { slug: string };
}

export default function ProductDetailPage({ params }: PageProps) {
  const product = getProductBySlug(params.slug) as Product | undefined;

  if (!product) {
    return (
      <section className="space-y-4">
        <p className="text-sm text-red-500">
          Producto no encontrado. Verifica la URL o vuelve al catálogo.
        </p>
        <Link
          href="/productos"
          className="text-sm text-[--color-primary] underline"
        >
          ← Volver a productos
        </Link>
      </section>
    );
  }

  return (
    <section className="space-y-6">
      <Link
        href="/productos"
        className="text-xs text-[--color-primary] underline"
      >
        ← Volver a productos
      </Link>

      <div className="grid gap-6 md:grid-cols-2 items-start">
        {/* Información del producto */}
        <div className="space-y-3">
          <h1 className="text-2xl font-bold text-slate-900">{product.name}</h1>

          <div className="flex flex-wrap gap-2 text-[11px]">
            {product.category && (
              <span className="inline-flex px-2 py-0.5 rounded-full bg-slate-100 text-slate-600">
                {product.category}
              </span>
            )}
            {product.color && (
              <span className="inline-flex px-2 py-0.5 rounded-full bg-slate-100 text-slate-600">
                Color: {product.color}
              </span>
            )}
            {product.stem_length && (
              <span className="inline-flex px-2 py-0.5 rounded-full bg-slate-100 text-slate-600">
                Longitud: {product.stem_length}
              </span>
            )}
          </div>

          {product.description && (
            <p className="text-sm text-slate-700 whitespace-pre-line">
              {product.description}
            </p>
          )}

          {product.pack && (
            <p className="text-xs text-slate-600">
              <span className="font-semibold">Presentación: </span>
              {product.pack}
            </p>
          )}

          <p className="text-xs text-slate-500">
            Esta ficha está pensada para clientes mayoristas y compradores
            internacionales. Más adelante aquí se pueden añadir precios,
            disponibilidad por semana, certificados y condiciones comerciales.
          </p>
        </div>

        {/* Área visual (por ahora placeholder 3D / imagen) */}
        <div className="space-y-3">
          <Product3DViewer />
          <p className="text-xs text-slate-500">
            En esta zona se integrará la vista 3D del bouquet o empaque del
            producto, similar a un marketplace de alto nivel.
          </p>
        </div>
      </div>
    </section>
  );
}
