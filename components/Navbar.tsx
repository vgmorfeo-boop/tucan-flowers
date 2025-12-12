// file: components/Navbar.tsx
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [
  { href: "/", label: "Inicio" },
  { href: "/historia", label: "Historia" },
  { href: "/instalaciones", label: "Instalaciones" },
  { href: "/productos", label: "Productos" },
];

export default function Navbar() {
  const pathname = usePathname();

  return (
    <header className="w-full border-b border-slate-200 bg-white/90 backdrop-blur">
      <div className="h-1 w-full bg-[--color-primary]" />
      <nav className="max-w-5xl mx-auto px-4 py-3 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-3">
          {/* “Logo” circular tipo sello con colores corporativos */}
          <div className="relative inline-flex h-9 w-9 items-center justify-center rounded-full bg-[--color-primary]">
            <span className="absolute inset-[3px] rounded-full bg-white" />
            <span className="relative text-xs font-bold tracking-tight text-[--color-primary]">
              TF
            </span>
          </div>

          <div className="flex flex-col leading-tight">
            <span className="font-semibold text-sm text-[--color-dark]">
              Tucan Flowers
            </span>
            <span className="text-xs text-slate-500">
              Nemocón · Cundinamarca
            </span>
          </div>
        </Link>

        <div className="flex gap-2 text-xs sm:text-sm">
          {links.map((link) => {
            const active =
              pathname === link.href || (link.href !== "/" && pathname.startsWith(link.href));

            return (
              <Link
                key={link.href}
                href={link.href}
                className={`px-3 py-1 rounded-full transition ${
                  active
                    ? "bg-[--color-primary] text-white shadow-sm"
                    : "text-slate-700 hover:bg-slate-100"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </div>
      </nav>
    </header>
  );
}
