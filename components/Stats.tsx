import { Blocks, Bot, LockKeyhole, Route } from "lucide-react";

const proof = [
  {
    icon: Route,
    title: "Proceso completo",
    description: "Desde el primer contacto hasta la venta, el turno o la entrega.",
  },
  {
    icon: Bot,
    title: "Automatización útil",
    description: "Alertas, asignaciones y mensajes dentro del flujo diario.",
  },
  {
    icon: LockKeyhole,
    title: "Datos protegidos",
    description: "Usuarios, roles y separación de información por empresa.",
  },
  {
    icon: Blocks,
    title: "Listo para crecer",
    description: "Módulos e integraciones que se suman sin rehacer el sistema.",
  },
];

export default function Stats() {
  return (
    <section id="resultados" className="bg-slate-950 px-6 py-24 text-white">
      <div className="mx-auto max-w-container">
        <div className="grid gap-12 lg:grid-cols-[.85fr_1.15fr] lg:items-start">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-red-400">Qué hay detrás</p>
            <h2 className="mt-4 text-3xl font-bold tracking-tight md:text-4xl">
              Software preparado para operar, no solo para verse bien.
            </h2>
            <p className="mt-5 max-w-xl leading-relaxed text-slate-400">
              Cada demo representa decisiones de producto que ya existen en nuestros
              CRM: permisos, trazabilidad, reglas de negocio y automatizaciones.
            </p>
          </div>

          <div className="grid gap-px overflow-hidden rounded-2xl border border-slate-800 bg-slate-800 sm:grid-cols-2">
            {proof.map((item) => (
              <article key={item.title} className="bg-slate-900 p-6">
                <item.icon className="h-5 w-5 text-red-400" />
                <h3 className="mt-5 font-bold text-white">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-400">{item.description}</p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
