import { CalendarCheck, Clock3, Mail, ShieldCheck } from "lucide-react";
import BriefBuilder from "./BriefBuilder";
import Reveal from "./Reveal";
import { CONTACT_EMAIL } from "@/lib/contact";

const guarantees = [
  { icon: CalendarCheck, text: "Primera charla sin compromiso" },
  { icon: ShieldCheck, text: "Propuesta cerrada: alcance, precio y plazos" },
  { icon: Clock3, text: "Entregas por etapas que ya se pueden usar" },
];

export default function CtaFinal() {
  return (
    <section
      id="contacto"
      className="relative scroll-mt-20 overflow-hidden bg-accent px-4 py-24 sm:px-6"
    >
      {/* Ancla heredada: los links viejos a #demo siguen llegando al contacto */}
      <span id="demo" className="absolute -top-20" aria-hidden="true" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-80"
        style={{
          backgroundImage:
            "radial-gradient(38rem 20rem at 20% 0%, rgba(255,255,255,0.18), transparent 60%), radial-gradient(32rem 18rem at 82% 100%, rgba(15,23,42,0.28), transparent 62%)",
        }}
      />
      <div className="relative mx-auto grid max-w-container items-center gap-12 lg:grid-cols-[.9fr_1.1fr]">
        <Reveal className="text-white">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-white/60">Siguiente paso</p>
          <h2 className="mt-4 text-3xl font-bold tracking-tight md:text-5xl">
            Mostranos el proceso que hoy te hace perder tiempo.
          </h2>
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-white/80">
            Respondé 4 preguntas rápidas y te contactamos con una idea concreta de
            qué conviene ordenar primero.
          </p>
          <ul className="mt-8 space-y-3">
            {guarantees.map(({ icon: Icon, text }) => (
              <li key={text} className="flex items-center gap-3 text-sm font-bold text-white/90">
                <span className="grid h-8 w-8 place-items-center rounded-lg bg-white/15">
                  <Icon className="h-4 w-4" />
                </span>
                {text}
              </li>
            ))}
          </ul>
          <a
            href={`mailto:${CONTACT_EMAIL}?subject=Quiero%20una%20propuesta%20de%20Nodvanta`}
            className="mt-8 inline-flex items-center gap-2 text-sm font-bold text-white/80 underline-offset-4 transition hover:text-white hover:underline"
          >
            <Mail className="h-4 w-4" />
            ¿Preferís email? {CONTACT_EMAIL}
          </a>
        </Reveal>

        <Reveal delay={120}>
          <BriefBuilder />
        </Reveal>
      </div>
    </section>
  );
}
