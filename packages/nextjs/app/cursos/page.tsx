"use client";

import Link from "next/link";

export default function CursosPage() {
  const cursos = [
    { nombre: "Blockchain Básico", turno: "Mañana", cupos: "15" },
    { nombre: "Blockchain Intermedio", turno: "Mañana", cupos: "15" },
    { nombre: "Blockchain Avanzado", turno: "Mañana", cupos: "15" },
    { nombre: "Programación Smart Contracts", turno: "Tarde", cupos: "10" },
    { nombre: "Agentes Inteligentes Industriales", turno: "Noche", cupos: "20" },
    { nombre: "Industria 4.0", turno: "Mañana", cupos: "15" },
  ];

  return (
    <div className="max-w-4xl mx-auto p-10 text-white">
      <h1 className="text-3xl font-black text-blue-400 mb-6 uppercase">Cursos de Extensión UPTA</h1>
      <div className="grid gap-4">
        {cursos.map((c, i) => (
          <div key={i} className="bg-slate-800 p-6 rounded-2xl border border-slate-700 flex justify-between items-center shadow-lg">
            <div>
              <h3 className="text-xl font-bold text-green-400">{c.nombre}</h3>
              <p className="text-sm opacity-70">Turno: {c.turno} | Cupos: {c.cupos}</p>
            </div>
            <button 
              onClick={() => {
                navigator.clipboard.writeText(`${c.nombre} (${c.turno})`);
                alert("¡Copiado! Ahora pégalo en la planilla.");
              }}
              className="btn btn-outline btn-info btn-sm"
            >
              Copiar Datos
            </button>
          </div>
        ))}
      </div>
      <div className="mt-10 text-center">
        <Link href="/registro" className="btn btn-primary px-10">Ir a la Planilla de Registro</Link>
      </div>
    </div>
  );
}