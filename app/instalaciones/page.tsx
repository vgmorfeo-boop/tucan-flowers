// file: app/instalaciones/page.tsx
import SectionHeader from "@/components/SectionHeader";

const INSTALLATIONS = [
  {
    id: "invernaderos",
    name: "Invernaderos de producción",
    description:
      "Áreas cubiertas diseñadas para garantizar control de clima, riego y sanidad del cultivo, optimizando la calidad del botón y la vida en florero.",
  },
  {
    id: "poscosecha",
    name: "Área de poscosecha",
    description:
      "Zona destinada a clasificación, selección, hidratación y empaque de las rosas spray bajo protocolos estandarizados.",
  },
  {
    id: "logistica",
    name: "Centro de logística",
    description:
      "Espacio para consolidación de pedidos, control de temperatura y coordinación de despachos para exportación.",
  },
];

export default function InstalacionesPage() {
  return (
    <section className="space-y-6">
      <SectionHeader
        title="Instalaciones"
        subtitle="Infraestructura diseñada para soportar una operación de exportación de rosas spray."
      />

      <div className="grid gap-4 md:grid-cols-2">
        {INSTALLATIONS.map((item) => (
          <article
            key={item.id}
            className="border rounded-lg bg-white overflow-hidden shadow-sm"
          >
            <div className="h-40 w-full bg-slate-100 flex items-center justify-center text-slate-400 text-xs">
              Espacio para foto real de: {item.name}
            </div>
            <div className="p-3">
              <h2 className="font-semibold text-sm mb-1">{item.name}</h2>
              <p className="text-xs text-slate-600 whitespace-pre-line">
                {item.description}
              </p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
