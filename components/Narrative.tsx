import { HeartHandshake, Layers, SearchCheck, Zap } from "lucide-react";
import Reveal from "./Reveal";

const steps = [
  {
    icon: SearchCheck,
    label: "Entender",
    title: "Mapeamos el proceso real",
    description: "Personas, planillas, mensajes y decisiones: vemos cómo funciona hoy, sin suposiciones.",
  },
  {
    icon: Layers,
    label: "Construir",
    title: "Diseñamos el núcleo útil",
    description: "Priorizamos el recorrido que más tiempo ahorra y lo convertimos en una primera versión usable.",
  },
  {
    icon: Zap,
    label: "Automatizar",
    title: "Conectamos los puntos",
    description: "Agregamos reglas, mensajes y alertas donde realmente reducen trabajo y errores.",
  },
  {
    icon: HeartHandshake,
    label: "Acompañar",
    title: "Mejoramos con el uso",
    description: "El sistema evoluciona con el equipo, a partir de datos y necesidades concretas.",
  },
];

export default function Narrative() {
  return (
    <section id="nosotros" className="scroll-mt-20 border-t border-border bg-white px-6 py-24">
      <div className="mx-auto max-w-container">
        <Reveal className="mx-auto max-w-3xl text-center">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-accent">Cómo trabajamos</p>
          <h2 className="mt-4 text-3xl font-bold tracking-tight text-foreground md:text-4xl">
            Del problema operativo al software funcionando.
          </h2>
          <p className="mt-5 text-secondary">
            Avanzamos por etapas concretas para que el resultado se pueda probar,
            medir y mejorar desde temprano.
          </p>
        </Reveal>

        <div className="relative mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {/* Hilo que une las cuatro etapas y refuerza que es un recorrido */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-[12%] right-[12%] top-[2.75rem] hidden h-px bg-gradient-to-r from-transparent via-border to-transparent lg:block"
          />
          {steps.map((step, index) => (
            <Reveal key={step.title} delay={index * 90} className="h-full">
              <article className="spotlight edge-glow group relative h-full rounded-2xl border border-border bg-background p-6">
                <div className="flex items-center justify-between">
                  <span className="grid h-10 w-10 place-items-center rounded-xl bg-primary text-white transition duration-300 group-hover:scale-105 group-hover:bg-accent">
                    <step.icon className="h-4 w-4" />
                  </span>
                  <span className="text-xs font-bold text-slate-300 transition-colors duration-300 group-hover:text-accent">
                    0{index + 1}
                  </span>
                </div>
                <p className="mt-6 text-[10px] font-bold uppercase tracking-[0.15em] text-accent">{step.label}</p>
                <h3 className="mt-2 font-bold text-foreground">{step.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-secondary">{step.description}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
