// file: app/historia/page.tsx
import SectionHeader from "@/components/SectionHeader";

const SECTIONS = [
  {
    id: "origen",
    title: "Origen de Tucan Flowers",
    content:
      "Tucan Flowers nace en Nemocón, Cundinamarca, aprovechando las condiciones ideales de altura, luz y clima de la sabana para producir rosas spray de alta calidad.",
  },
  {
    id: "crecimiento",
    title: "Crecimiento y enfoque exportador",
    content:
      "Con el tiempo, la empresa consolida su operación hacia el mercado internacional, trabajando con estándares de calidad, trazabilidad y servicio al cliente exigidos por los compradores globales.",
  },
  {
    id: "innovacion",
    title: "Innovación y valor agregado",
    content:
      "La compañía apuesta por la diversificación de colores, colecciones especiales y empaque de alto impacto visual, sumado a la construcción de herramientas digitales como este catálogo online.",
  },
];

export default function HistoriaPage() {
  return (
    <section className="space-y-6">
      <SectionHeader
        title="Nuestra historia"
        subtitle="Una florícola colombiana con visión internacional."
      />

      <div className="space-y-4">
        {SECTIONS.map((section) => (
          <article
            key={section.id}
            className="border-l-4 border-[--color-primary] bg-white p-4 rounded-md shadow-sm"
          >
            <h2 className="font-semibold text-sm mb-1">{section.title}</h2>
            <p className="text-sm text-slate-700 whitespace-pre-line">
              {section.content}
            </p>
          </article>
        ))}
      </div>
    </section>
  );
}
