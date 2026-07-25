import { ArrowRight, Mail, MessageCircle } from "lucide-react";
import Reveal from "./Reveal";

export default function CtaFinal() {
  return (
    <section
      id="demo"
      className="relative scroll-mt-20 overflow-hidden bg-accent px-6 py-24"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-80"
        style={{
          backgroundImage:
            "radial-gradient(38rem 20rem at 20% 0%, rgba(255,255,255,0.18), transparent 60%), radial-gradient(32rem 18rem at 82% 100%, rgba(15,23,42,0.28), transparent 62%)",
        }}
      />
      <Reveal className="relative mx-auto max-w-4xl text-center text-white">
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-white/60">Siguiente paso</p>
        <h2 className="mt-4 text-3xl font-bold tracking-tight md:text-5xl">
          Mostranos el proceso que hoy te hace perder tiempo.
        </h2>
        <p className="mx-auto mt-5 max-w-2xl text-lg leading-relaxed text-white/75">
          Te decimos qué conviene ordenar primero y cómo se vería una solución
          adaptada a tu operación.
        </p>

        <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <a
            href="https://wa.me/542494621182?text=Hola%20Felipe%2C%20quiero%20una%20demo%20personalizada%20de%20Nodvanta."
            target="_blank"
            rel="noopener noreferrer"
            className="shine group inline-flex items-center justify-center gap-2 rounded-xl bg-white px-6 py-3.5 text-base font-bold text-accent shadow-lg shadow-red-950/20 transition hover:-translate-y-0.5 hover:shadow-xl active:translate-y-0"
          >
            <MessageCircle className="h-4 w-4" />
            Pedir demo por WhatsApp
            <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
          </a>
          <a
            href="mailto:nodvanta@gmail.com?subject=Quiero%20una%20demo%20de%20Nodvanta"
            className="inline-flex items-center gap-2 rounded-xl border border-white/25 px-5 py-3.5 text-sm font-bold text-white/90 transition hover:-translate-y-0.5 hover:border-white/60 hover:bg-white/10 active:translate-y-0"
          >
            <Mail className="h-4 w-4" />
            nodvanta@gmail.com
          </a>
        </div>
      </Reveal>
    </section>
  );
}
