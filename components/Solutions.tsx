import { ArrowDownToLine, Bot, ChartNoAxesCombined, Globe, Plug, Users, Workflow } from "lucide-react";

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
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-accent">Capacidades</p>
            <h2 className="mt-4 text-3xl font-bold tracking-tight text-foreground md:text-4xl">
              Tecnología aplicada a la operación completa.
            </h2>
            <p className="mt-5 leading-relaxed text-secondary">
              Diseñamos productos digitales de punta a punta: entendemos el problema,
              construimos el sistema y conectamos lo que ya usa tu equipo.
            </p>
            <a href="#demo" className="mt-7 inline-flex items-center gap-2 text-sm font-bold text-primary">
              Contanos qué querés ordenar
              <ArrowDownToLine className="h-4 w-4" />
            </a>
          </div>

          <div className="grid gap-px overflow-hidden rounded-2xl border border-border bg-border sm:grid-cols-2">
            {solutions.map((solution) => (
              <article key={solution.title} className="group bg-white p-6 sm:p-7">
                <div className="flex items-center justify-between">
                  <span className="grid h-11 w-11 place-items-center rounded-xl bg-muted text-primary transition group-hover:bg-primary group-hover:text-white">
                    <solution.icon className="h-5 w-5" strokeWidth={1.8} />
                  </span>
                  <span className="font-mono text-xs text-slate-300">{solution.number}</span>
                </div>
                <h3 className="mt-6 text-lg font-bold text-foreground">{solution.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-secondary">{solution.description}</p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
