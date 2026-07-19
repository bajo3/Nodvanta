import { ArrowRight, Mail } from "lucide-react";

export default function CtaFinal() {
  return (
    <section id="demo" className="scroll-mt-20 bg-accent px-6 py-24">
      <div className="mx-auto max-w-4xl text-center text-white">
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
            href="mailto:contacto@nodvanta.com?subject=Quiero%20una%20demo%20de%20Nodvanta"
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-white px-6 py-3.5 text-base font-bold text-accent transition hover:-translate-y-0.5"
          >
            Pedir una demo personalizada
            <ArrowRight className="h-4 w-4" />
          </a>
          <a
            href="mailto:contacto@nodvanta.com"
            className="inline-flex items-center gap-2 px-4 py-3 text-sm font-bold text-white/90"
          >
            <Mail className="h-4 w-4" />
            contacto@nodvanta.com
          </a>
        </div>
      </div>
    </section>
  );
}
