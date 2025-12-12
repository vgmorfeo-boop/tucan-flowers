// file: components/Product3DViewer.tsx
"use client";

interface Props {
  modelUrl?: string; // lo dejamos opcional por ahora
}

export default function Product3DViewer({ modelUrl }: Props) {
  return (
    <div className="w-full">
      <div className="w-full h-80 rounded-xl border bg-slate-100 flex flex-col items-center justify-center text-center px-4">
        <p className="text-sm font-semibold text-slate-700 mb-1">
          Vista 3D próximamente
        </p>
        <p className="text-xs text-slate-500">
          Aquí se mostrará el modelo 3D del producto
          {modelUrl ? " (" + modelUrl + ")" : ""} cuando activemos esta
          funcionalidad.
        </p>
      </div>
    </div>
  );
}
 