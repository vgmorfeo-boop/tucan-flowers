// file: app/productos/[slug]/page.tsx
import Link from "next/link";
import { getProductBySlug } from "@/data/products";

// En Next 16, params es un Promise y hay que hacer await
export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  const product = getProductBySlug(slug);

  if (!product) {
    return (
      <section className="pt-10 pb-10">
        <div className="space-y-4">
          <h1 className="text-xl font-semibold text-red-600">
            Producto no encontrado
          </h1>
          <p className="text-sm text-slate-600">
            Verifica la URL o vuelve al catálogo.
          </p>
          <Link
            href="/productos"
            className="text-sm text-[--color-primary] underline"
          >
            ← Volver a productos
          </Link>
        </div>
      </section>
    );
  }

  const image = product.image_url ?? null;

  return (
    <section className="pt-6 pb-10 space-y-6">
      <Link
        href="/productos"
        className="text-xs text-[--color-primary] underline"
      >
        ← Volver al catálogo
      </Link>

      <div className="grid gap-8 md:grid-cols-[1.1fr,0.9fr]">
        {/* Imagen grande */}
        <div className="border rounded-2xl bg-white shadow-sm overflow-hidden">
          <div className="relative h-72 w-full bg-slate-100">
            {image ? (
              <img
                src={image}
                alt={product.name}
                className="h-full w-full object-cover"
              />
            ) : (
              <div className="h-full w-full flex items-center justify-center text-sm text-slate-400">
                Sin imagen
              </div>
            )}
          </div>
        </div>

        {/* Información */}
        <div className="space-y-4">
          <div className="space-y-1">
            <h1 className="text-2xl font-bold text-[--color-dark]">
              {product.name}
            </h1>
            {product.category && (
              <p className="text-xs uppercase tracking-wide text-slate-500">
                {product.category}
              </p>
            )}
          </div>

          <p className="text-sm text-slate-700">{product.description}</p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
            {product.color && (
              <div className="rounded-xl border bg-white px-3 py-2">
                <p className="text-xs text-slate-500">Color</p>
                <p className="font-medium text-slate-800">{product.color}</p>
              </div>
            )}
            {product.stem_length && (
              <div className="rounded-xl border bg-white px-3 py-2">
                <p className="text-xs text-slate-500">Longitud de tallo</p>
                <p className="font-medium text-slate-800">
                  {product.stem_length}
                </p>
              </div>
            )}
            {product.pack && (
              <div className="rounded-xl border bg-white px-3 py-2">
                <p className="text-xs text-slate-500">Presentación</p>
                <p className="font-medium text-slate-800">{product.pack}</p>
              </div>
            )}
          </div>

          <div className="rounded-xl border border-dashed bg-[--color-primary-soft] px-4 py-3 text-xs text-[--color-dark] space-y-1">
            <p className="font-semibold">Nota para clientes mayoristas</p>
            <p>
              Este catálogo es demostrativo. Más adelante aquí podremos agregar
              precios FOB/CIF, disponibilidad por semana y un botón para enviar
              solicitudes de cotización o pedidos directamente al equipo
              comercial.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
