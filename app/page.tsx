// file: app/page.tsx
import ProductCard from "@/components/ProductCard";
import { products } from "@/data/products";

const featuredProducts = products.filter((p) => p.featured).slice(0, 3);

export default function Home() {
  return (
    <section className="space-y-10 pt-6 pb-10">
      {/* HERO principal con foto de tucán */}
      <div className="grid gap-8 md:grid-cols-[1.15fr,0.85fr] items-center">
        {/* Texto */}
        <div className="space-y-4">
          <div className="inline-flex items-center gap-2 rounded-full bg-[--color-primary-soft] px-3 py-1 text-[11px] text-[--color-dark]">
            <span className="inline-block h-2 w-2 rounded-full bg-[--color-accent]" />
            <span>Mini rosas de calidad colombiana · Since 2002</span>
          </div>

          <h1 className="text-3xl md:text-4xl font-bold text-[--color-dark]">
            Spray roses cultivadas con pasión,
            <span className="block text-[--color-primary]">
              presentadas en un catálogo digital premium.
            </span>
          </h1>

          <p className="text-slate-700 text-sm md:text-base">
            Descubre las colecciones de Tucan Flowers: variedades, colores y
            presentaciones pensadas para el canal mayorista internacional, en
            una experiencia tipo marketplace.
          </p>

          <div className="flex gap-3 flex-wrap">
            <a
              href="/productos"
              className="inline-flex px-5 py-2.5 rounded-full bg-[--color-primary] text-white text-sm font-medium shadow-sm hover:shadow-md transition"
            >
              Ver catálogo completo
            </a>
            <a
              href="/historia"
              className="inline-flex px-5 py-2.5 rounded-full border border-slate-300 text-sm text-slate-700 bg-white hover:bg-slate-50"
            >
              Conocer la finca y la historia
            </a>
          </div>

          <div className="flex flex-wrap gap-3 text-[11px] text-slate-500">
            <div className="inline-flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-[--color-primary]" />
              <span>12+ hectáreas en Nemocón, Cundinamarca</span>
            </div>
            <div className="inline-flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-[--color-accent]" />
              <span>Enfoque en calidad, compromiso y servicio</span>
            </div>
          </div>
        </div>

        {/* Banner visual con tucán real */}
        <div className="border rounded-2xl bg-white shadow-sm p-3">
          <div className="relative h-60 w-full overflow-hidden rounded-xl">
            {/* Imagen del tucán */}
<img
  src="/tucan-banner.jpg"
  alt="Tucán representativo de Tucan Flowers"
  className="h-full w-full object-contain bg-black"

            />
            {/* Degradado encima para texto legible */}
            <div className="absolute inset-0 bg-gradient-to-tr from-black/55 via-black/25 to-transparent" />

            {/* Texto sobre la foto */}
            <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between text-xs text-white">
              <div>
                <p className="font-semibold">Tucan Flowers · Nemocón</p>
                <p className="text-[11px]">
                  Inspirados en la biodiversidad colombiana y en la calidad de
                  nuestras spray roses.
                </p>
              </div>
              <div className="hidden sm:flex items-center gap-1 rounded-full bg-black/35 px-3 py-1">
                <span className="h-2 w-2 rounded-full bg-emerald-300" />
                <span className="text-[11px]">Online</span>
              </div>
            </div>
          </div>
          <p className="text-[11px] text-slate-500 mt-2">
            Utiliza aquí una foto propia de tucán o una imagen autorizada de la
            marca. Solo debes guardarla en la carpeta <code>/public</code> con
            el nombre <code>tucan-banner.jpg</code>.
          </p>
        </div>
      </div>

      {/* Productos destacados debajo del hero */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-semibold text-[--color-dark]">
            Variedades destacadas
          </h2>
          <a
            href="/productos"
            className="text-xs text-[--color-primary] underline"
          >
            Ver todo el catálogo
          </a>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-3">
          {featuredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </section>
  );
}
