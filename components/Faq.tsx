import { Plus } from "lucide-react";
import Reveal from "./Reveal";

const faqs = [
  {
    q: "¿Cuánto cuesta un sistema a medida?",
    a: "Depende del alcance. Por eso empezamos con un diagnóstico: definimos el núcleo útil y te pasamos una propuesta cerrada con precio, entregables y plazos antes de arrancar.",
  },
  {
    q: "¿Cuánto tarda en estar funcionando?",
    a: "Trabajamos por etapas cortas. La primera versión se enfoca en el recorrido que más tiempo ahorra, para que tu equipo la use lo antes posible y el resto se sume con el uso.",
  },
  {
    q: "¿Tengo que dejar de usar WhatsApp o mis planillas?",
    a: "No. Conectamos lo que ya usás: WhatsApp, Excel, Google Sheets, MercadoLibre y otras herramientas. La idea es sacar trabajo manual, no cambiarte la forma de trabajar de un día para el otro.",
  },
  {
    q: "¿Mis datos están seguros?",
    a: "Cada sistema tiene usuarios, roles y permisos, y la información queda separada por empresa. En las demos de esta web solo se muestran datos de prueba.",
  },
  {
    q: "¿Qué pasa si después necesito cambios?",
    a: "El sistema está pensado para crecer. Podés sumar módulos, integraciones o agentes de IA sin rehacer lo que ya funciona, con acompañamiento continuo si lo necesitás.",
  },
  {
    q: "¿Trabajan con empresas de cualquier rubro?",
    a: "Sí. Ya construimos sistemas para agencias automotoras, veterinarias, servicio técnico, industria, distribuidoras y servicios. Lo importante es que haya un proceso que se repite y se puede ordenar.",
  },
];

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((faq) => ({
    "@type": "Question",
    name: faq.q,
    acceptedAnswer: { "@type": "Answer", text: faq.a },
  })),
};

export default function Faq() {
  return (
    <section id="preguntas" className="scroll-mt-20 border-t border-border bg-white px-4 py-24 sm:px-6">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <div className="mx-auto grid max-w-container gap-10 lg:grid-cols-[.8fr_1.2fr] lg:gap-16">
        <Reveal>
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-accent">Preguntas frecuentes</p>
          <h2 className="mt-4 text-3xl font-bold tracking-tight text-foreground md:text-4xl">
            Lo que suelen preguntarnos antes de empezar.
          </h2>
          <p className="mt-5 leading-relaxed text-secondary">
            ¿Tenés otra duda? Escribinos y te respondemos personalmente.
          </p>
          <a
            href="#contacto"
            className="mt-7 inline-flex items-center gap-2 rounded-xl bg-primary px-5 py-3 text-sm font-bold text-white transition hover:-translate-y-0.5 hover:bg-foreground active:translate-y-0"
          >
            Hacer una consulta
          </a>
        </Reveal>

        <div className="divide-y divide-border rounded-2xl border border-border bg-background">
          {faqs.map((faq) => (
            <details key={faq.q} className="group px-6 py-5 [&_summary::-webkit-details-marker]:hidden">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-bold text-foreground">
                {faq.q}
                <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full border border-border bg-white text-secondary transition group-open:rotate-45 group-open:border-accent/40 group-open:text-accent">
                  <Plus className="h-4 w-4" />
                </span>
              </summary>
              <p className="mt-3 pr-10 text-sm leading-relaxed text-secondary">{faq.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
