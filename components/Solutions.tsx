import { ArrowDownToLine, Bot, ChartNoAxesCombined, Globe, Plug, Users, Workflow } from "lucide-react";
import Reveal from "./Reveal";

const solutions = [
  {
    icon: Users,
    number: "01",
    title: "CRM a medida",
    description:
      "Clientes, oportunidades y operaciones en un sistema que habla el idioma de tu negocio.",
  },
  {
    icon: Workflow,
    number: "02",
    title: "Automatizaciones",
    description:
      "Reglas que asignan, avisan, actualizan y preparan el siguiente paso sin trabajo manual.",
  },
  {
    icon: Plug,
    number: "03",
    title: "Integraciones",
    description:
      "WhatsApp, APIs, bases de datos y herramientas existentes conectadas sin duplicar información.",
  },
  {
    icon: Globe,
    number: "04",
    title: "Experiencias web",
    description:
      "Sitios y portales rápidos, claros y alineados con el sistema que sostiene tu operación.",
  },
  {
    icon: Bot,
    number: "05",
    title: "Agentes e IA aplicada",
    description:
      "Asistentes que interpretan mensajes, organizan información y convierten contexto en acciones útiles.",
  },
  {
    icon: ChartNoAxesCombined,
    number: "06",
    title: "Datos y herramientas",
    description:
      "Paneles, generadores, reportes y utilidades internas que reemplazan planillas y procesos manuales.",
  },
];

export default function Solutions() {
  return (
    <section id="soluciones" className="scroll-mt-20 bg-muted px-6 py-24">
      <div className="mx-auto max-w-container">
        <div className="grid gap-8 lg:grid-cols-[.75fr_1.25fr] lg:gap-16">
          <Reveal>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-accent">Capacidades</p>
            <h2 className="mt-4 text-3xl font-bold tracking-tight text-foreground md:text-4xl">
              Tecnología aplicada a la operación completa.
            </h2>
            <p className="mt-5 leading-relaxed text-secondary">
              Diseñamos productos digitales de punta a punta: entendemos el problema,
              construimos el sistema y conectamos lo que ya usa tu equipo.
            </p>
            <a
              href="#contacto"
              className="group mt-7 inline-flex items-center gap-2 text-sm font-bold text-primary transition-colors hover:text-accent"
            >
              Contanos qué querés ordenar
              <ArrowDownToLine className="h-4 w-4 transition-transform group-hover:translate-y-0.5" />
            </a>
          </Reveal>

          <div className="grid gap-px overflow-hidden rounded-2xl border border-border bg-border sm:grid-cols-2">
            {solutions.map((solution, index) => (
              <Reveal key={solution.title} delay={index * 70} className="h-full bg-white">
                <article className="spotlight group h-full bg-white p-6 transition-colors hover:bg-background sm:p-7">
                  <div className="flex items-center justify-between">
                    <span className="grid h-11 w-11 place-items-center rounded-xl bg-muted text-primary transition duration-300 group-hover:scale-105 group-hover:bg-accent group-hover:text-white">
                      <solution.icon className="h-5 w-5" strokeWidth={1.8} />
                    </span>
                    <span className="font-mono text-xs text-slate-300 transition-colors duration-300 group-hover:text-accent">
                      {solution.number}
                    </span>
                  </div>
                  <h3 className="mt-6 text-lg font-bold text-foreground transition-colors duration-300 group-hover:text-accent">
                    {solution.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-secondary">{solution.description}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
