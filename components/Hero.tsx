import { ArrowRight } from "lucide-react";
import Image from "next/image";
import NodeField from "./NodeField";
import Reveal from "./Reveal";

const marqueeItems = [
  "CRM a medida",
  "Automatizaciones",
  "Agentes de IA",
  "WhatsApp conectado",
  "Next.js",
  "Supabase",
  "Integraciones por API",
  "Herramientas internas",
  "Catálogos sincronizados",
  "Paneles operativos",
];

export default function Hero() {
  return (
    <section className="relative overflow-hidden border-b border-border bg-[#f8fafc]">
      <div className="pointer-events-none absolute inset-0 aurora" />
      <div className="pointer-events-none absolute inset-0 hero-grid opacity-50" />
      <div className="pointer-events-none absolute inset-0 opacity-90">
        <NodeField />
      </div>

      <div className="relative mx-auto grid max-w-container items-center gap-14 px-6 py-20 md:py-28 lg:grid-cols-[1.05fr_.95fr]">
        <div>
          <Reveal>
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-border bg-white/85 px-3 py-1.5 text-xs font-bold uppercase tracking-[0.14em] text-secondary shadow-sm backdrop-blur">
              <span className="pulse-dot h-2 w-2 rounded-full bg-accent" />
              Sistemas · automatización · IA
            </div>
          </Reveal>

          <Reveal delay={60}>
            <h1 className="max-w-4xl text-4xl font-bold leading-[1.03] tracking-[-0.045em] text-foreground sm:text-5xl md:text-6xl xl:text-[4.25rem]">
              Conectamos procesos.{" "}
              <span className="claim-underline text-accent">Creamos ventaja.</span>
            </h1>
          </Reveal>

          <Reveal delay={120}>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-secondary md:text-xl">
              Transformamos procesos desordenados en CRM, herramientas,
              automatizaciones y experiencias digitales hechas alrededor de cada operación.
            </p>
          </Reveal>

          <Reveal delay={180}>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <a
                href="#demos"
                className="shine group inline-flex items-center justify-center gap-2 rounded-lg bg-accent px-6 py-3.5 text-base font-bold text-white shadow-lg shadow-red-900/15 transition hover:-translate-y-0.5 hover:bg-red-700 hover:shadow-xl hover:shadow-red-900/25 active:translate-y-0"
              >
                Ver demos funcionando
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
              </a>
              <a
                href="https://wa.me/542494621182?text=Hola%20Felipe%2C%20quiero%20contarte%20un%20proceso%20para%20automatizar."
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center rounded-lg border border-border bg-white px-6 py-3.5 text-base font-bold text-primary shadow-sm transition hover:-translate-y-0.5 hover:border-primary/30 hover:bg-muted hover:shadow-md active:translate-y-0"
              >
                Contarte mi proceso
              </a>
            </div>
            <p className="mt-4 text-sm text-secondary">
              Capturas reales · Flujos interactivos · Datos protegidos
            </p>
          </Reveal>

          <Reveal delay={240}>
            <div className="mt-8 grid max-w-xl grid-cols-3 gap-px overflow-hidden rounded-xl border border-border bg-border">
              {[
                ["27", "proyectos"],
                ["17", "en producción"],
                ["20+", "repos públicos"],
              ].map(([value, label]) => (
                <div
                  key={label}
                  className="group bg-white px-3 py-3.5 transition-colors duration-300 hover:bg-muted/60"
                >
                  <p className="text-lg font-bold text-foreground transition-colors duration-300 group-hover:text-accent">
                    {value}
                  </p>
                  <p className="mt-0.5 text-[9px] font-bold uppercase tracking-wider text-secondary">
                    {label}
                  </p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>

        <div className="relative hidden min-h-[430px] lg:block" aria-hidden="true">
          <Reveal delay={200} className="absolute left-10 top-0 w-[455px]">
            <div className="float-soft">
              <div className="spotlight group/shot rotate-2 overflow-hidden rounded-2xl border border-slate-700 bg-slate-950 p-2 shadow-2xl shadow-slate-900/30 transition-all duration-500 hover:rotate-0 hover:-translate-y-1.5 hover:shadow-slate-900/45">
                <div className="flex items-center justify-between px-2 py-2">
                  <div className="flex items-center gap-1.5">
                    <span className="h-2.5 w-2.5 rounded-full bg-red-400" />
                    <span className="h-2.5 w-2.5 rounded-full bg-amber-400" />
                    <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
                  </div>
                  <span className="text-[9px] font-bold uppercase tracking-[0.16em] text-slate-500">
                    CRM real · datos demo
                  </span>
                </div>
                <div className="relative h-[300px] overflow-hidden rounded-xl border border-slate-800">
                  <Image
                    src="/projects/crm-autos.png"
                    alt=""
                    fill
                    priority
                    sizes="455px"
                    className="object-cover object-top transition-transform duration-[900ms] ease-out group-hover/shot:scale-[1.03]"
                  />
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950/85 to-transparent px-4 pb-4 pt-12">
                    <p className="text-xs font-bold text-white">CRM Automotor</p>
                    <p className="mt-1 text-[10px] text-slate-300">Stock, leads y operación comercial en una sola vista.</p>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>

          <Reveal delay={340} className="absolute bottom-2 left-0 w-64">
            <div className="float-soft-alt">
              <div className="-rotate-3 rounded-2xl border border-border bg-white p-4 shadow-xl shadow-slate-900/10 transition-all duration-500 hover:rotate-0 hover:-translate-y-1.5 hover:shadow-2xl hover:shadow-slate-900/15">
                <div className="mb-4 flex items-center gap-2">
                  <span className="grid h-8 w-8 place-items-center rounded-lg bg-emerald-100 text-sm">✓</span>
                  <div>
                    <p className="text-xs font-bold text-foreground">Automatización completada</p>
                    <p className="text-[10px] text-secondary">hace 4 segundos</p>
                  </div>
                </div>
                <div className="space-y-2 text-[11px]">
                  <p className="rounded-lg bg-muted px-3 py-2 text-secondary">Lead guardado en el CRM</p>
                  <p className="rounded-lg bg-muted px-3 py-2 text-secondary">Vendedor asignado</p>
                  <p className="flex items-center gap-2 rounded-lg bg-emerald-50 px-3 py-2 font-semibold text-emerald-700">
                    <span className="pulse-dot h-1.5 w-1.5 rounded-full bg-emerald-500" />
                    WhatsApp preparado
                  </p>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>

      <div className="marquee fade-x relative overflow-hidden border-t border-border/70 bg-white/60 py-3 backdrop-blur">
        <div className="marquee-track">
          {[0, 1].map((copy) => (
            <div key={copy} className="flex shrink-0 items-center" aria-hidden={copy === 1}>
              {marqueeItems.map((item) => (
                <span
                  key={`${copy}-${item}`}
                  className="flex items-center gap-3 whitespace-nowrap px-5 text-xs font-bold uppercase tracking-[0.16em] text-secondary/70"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-accent/60" />
                  {item}
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
