import { ArrowRight, Check, Compass, Rocket, TrendingUp } from "lucide-react";
import Reveal from "./Reveal";
import { whatsappLink } from "@/lib/contact";

const plans = [
  {
    icon: Compass,
    name: "Diagnóstico",
    tagline: "Para saber por dónde empezar",
    description:
      "Una charla para entender tu operación y detectar qué conviene ordenar o automatizar primero.",
    includes: [
      "Reunión de relevamiento sin compromiso",
      "Mapa del proceso actual",
      "Prioridades ordenadas por impacto",
      "Propuesta con alcance y plazos claros",
    ],
    cta: "Agendar diagnóstico",
    message: "Hola Felipe, quiero agendar un diagnóstico de mi proceso con Nodvanta.",
  },
  {
    icon: Rocket,
    name: "Primera versión",
    tagline: "El núcleo útil funcionando",
    description:
      "Construimos el recorrido que más tiempo te ahorra y lo ponemos en manos de tu equipo.",
    includes: [
      "Sistema a medida en producción",
      "Usuarios, roles y datos protegidos",
      "Automatizaciones e integraciones clave",
      "Capacitación y puesta en marcha",
    ],
    cta: "Quiero mi sistema",
    message: "Hola Felipe, quiero construir una primera versión de mi sistema con Nodvanta.",
    highlighted: true,
  },
  {
    icon: TrendingUp,
    name: "Evolución",
    tagline: "El sistema crece con vos",
    description:
      "Acompañamiento continuo para sumar módulos, mejorar flujos y mantener todo funcionando.",
    includes: [
      "Mejoras a partir del uso real",
      "Nuevos módulos e integraciones",
      "Soporte y mantenimiento",
      "Agentes de IA sobre tus datos",
    ],
    cta: "Hablar de evolución",
    message: "Hola Felipe, ya tengo un sistema y quiero evolucionarlo con Nodvanta.",
  },
];

export default function Offer() {
  return (
    <section id="planes" className="scroll-mt-20 border-t border-border bg-muted px-4 py-24 sm:px-6">
      <div className="mx-auto max-w-container">
        <Reveal className="mx-auto max-w-3xl text-center">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-accent">Formas de trabajar</p>
          <h2 className="mt-4 text-3xl font-bold tracking-tight text-foreground md:text-5xl">
            Empezá chico. Crecé con resultados.
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-secondary">
            No hace falta un proyecto gigante. Cada etapa entrega algo que se usa y
            se mide antes de pasar a la siguiente.
          </p>
        </Reveal>

        <div className="mt-14 grid gap-5 lg:grid-cols-3">
          {plans.map((plan, index) => (
            <Reveal key={plan.name} delay={index * 90} className="h-full">
              <article
                className={`relative flex h-full flex-col rounded-2xl border p-7 ${
                  plan.highlighted
                    ? "ring-brand border-accent/40 bg-white lg:-translate-y-3"
                    : "border-border bg-white/80"
                }`}
              >
                {plan.highlighted ? (
                  <span className="absolute -top-3 left-7 rounded-full bg-accent px-3 py-1 text-[10px] font-bold uppercase tracking-[0.14em] text-white">
                    El más elegido
                  </span>
                ) : null}
                <span
                  className={`grid h-11 w-11 place-items-center rounded-xl ${
                    plan.highlighted ? "bg-accent text-white" : "bg-muted text-primary"
                  }`}
                >
                  <plan.icon className="h-5 w-5" />
                </span>
                <p className="mt-6 text-[10px] font-bold uppercase tracking-[0.16em] text-secondary">{plan.tagline}</p>
                <h3 className="mt-2 text-2xl font-bold text-foreground">{plan.name}</h3>
                <p className="mt-3 text-sm leading-relaxed text-secondary">{plan.description}</p>
                <ul className="mt-6 flex-1 space-y-3">
                  {plan.includes.map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-sm text-foreground">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                      {item}
                    </li>
                  ))}
                </ul>
                <a
                  href={whatsappLink(plan.message)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`group mt-8 inline-flex items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-bold transition hover:-translate-y-0.5 active:translate-y-0 ${
                    plan.highlighted
                      ? "shine bg-accent text-white shadow-lg shadow-red-900/15 hover:bg-red-700"
                      : "border border-border bg-white text-primary hover:border-primary/30 hover:bg-muted"
                  }`}
                >
                  {plan.cta}
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </a>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-10 text-center text-sm text-secondary">
          Cada proyecto se cotiza según su alcance. Siempre sabés qué incluye, cuánto
          cuesta y cuándo se entrega antes de empezar.
        </Reveal>
      </div>
    </section>
  );
}
