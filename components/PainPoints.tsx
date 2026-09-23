import { ArrowRight, FileSpreadsheet, MessageSquareWarning, Repeat2, UserX } from "lucide-react";
import BeforeAfter from "./BeforeAfter";
import Reveal from "./Reveal";

const pains = [
  {
    icon: MessageSquareWarning,
    title: "Consultas que se pierden",
    before: "Los leads llegan por WhatsApp, web y redes, y nadie sabe quién respondió ni cuándo.",
    after: "Cada consulta entra con origen, responsable y próxima acción.",
  },
  {
    icon: FileSpreadsheet,
    title: "Planillas que no coinciden",
    before: "Stock, precios y clientes viven en tres Excel distintos y siempre hay uno desactualizado.",
    after: "Una sola fuente de datos que alimenta a todo el equipo.",
  },
  {
    icon: Repeat2,
    title: "Tareas repetidas a mano",
    before: "Copiar datos, armar presupuestos y mandar recordatorios consume horas cada semana.",
    after: "Reglas y documentos que se generan solos a partir del proceso.",
  },
  {
    icon: UserX,
    title: "Todo depende de una persona",
    before: "Si quien “sabe cómo funciona” falta, la operación se frena.",
    after: "El proceso queda en el sistema, visible y trazable para todos.",
  },
];

export default function PainPoints() {
  return (
    <section id="problemas" className="scroll-mt-20 border-b border-border bg-white px-4 py-24 sm:px-6">
      <div className="mx-auto max-w-container">
        <Reveal className="mx-auto max-w-3xl text-center">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-accent">¿Te suena?</p>
          <h2 className="mt-4 text-3xl font-bold tracking-tight text-foreground md:text-5xl">
            Tu negocio crece. El desorden también.
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-secondary">
            Estos son los problemas que más vemos antes de empezar un proyecto, y lo que
            cambia cuando el proceso pasa a un sistema.
          </p>
        </Reveal>

        <Reveal>
          <BeforeAfter />
        </Reveal>

        <div className="mt-14 grid gap-5 md:grid-cols-2">
          {pains.map((pain, index) => (
            <Reveal key={pain.title} delay={index * 80} className="h-full">
              <article className="spotlight edge-glow h-full overflow-hidden rounded-2xl border border-border bg-background">
                <div className="flex items-center gap-3 border-b border-border px-6 py-5">
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-red-50 text-accent">
                    <pain.icon className="h-5 w-5" />
                  </span>
                  <h3 className="text-lg font-bold text-foreground">{pain.title}</h3>
                </div>
                <div className="grid gap-px bg-border sm:grid-cols-2">
                  <div className="bg-background p-5">
                    <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-slate-400">Hoy</p>
                    <p className="mt-2 text-sm leading-relaxed text-secondary">{pain.before}</p>
                  </div>
                  <div className="bg-white p-5">
                    <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-emerald-600">Con Nodvanta</p>
                    <p className="mt-2 text-sm font-medium leading-relaxed text-foreground">{pain.after}</p>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-10 text-center">
          <a
            href="#demos"
            className="group inline-flex items-center gap-2 text-sm font-bold text-primary transition-colors hover:text-accent"
          >
            Mirá cómo se resuelve en sistemas reales
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </a>
        </Reveal>
      </div>
    </section>
  );
}
