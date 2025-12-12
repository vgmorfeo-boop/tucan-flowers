// file: components/Footer.tsx
export default function Footer() {
  return (
    <footer className="w-full border-t border-slate-200 bg-white mt-10">
      <div className="max-w-5xl mx-auto px-4 py-4 text-xs text-slate-500 flex flex-col sm:flex-row items-center justify-between gap-2">
        <span>
          © {new Date().getFullYear()} Tucan Flowers. Todos los derechos
          reservados.
        </span>
        <span className="flex items-center gap-1">
          <span className="inline-block h-2 w-2 rounded-full bg-[--color-accent]" />
          <span>Catálogo digital desarrollado en Next.js.</span>
        </span>
      </div>
    </footer>
  );
}
