import Image from "next/image";
import { Blocks, Bot, LockKeyhole, Route } from "lucide-react";
import Reveal from "./Reveal";

const proof = [
  {
    icon: Route,
    title: "Proceso completo",
    description: "Desde el primer contacto hasta la venta, el turno o la entrega.",
  },
  {
    icon: Bot,
    title: "Automatización útil",
    description: "Alertas, asignaciones y mensajes dentro del flujo diario.",
  },
  {
    icon: LockKeyhole,
    title: "Datos protegidos",
    description: "Usuarios, roles y separación de información por empresa.",
  },
  {
    icon: Blocks,
    title: "Listo para crecer",
    description: "Módulos e integraciones que se suman sin rehacer el sistema.",
  },
];

export default function Stats() {
  return (
    <section id="resultados" className="relative overflow-hidden bg-slate-950 px-6 py-24 text-white">
      <Image
        src="/visuals/red-nodos.webp"
        alt=""
        fill
        sizes="100vw"
        className="object-cover opacity-35"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-70"
        style={{
          backgroundImage:
            "radial-gradient(40rem 22rem at 15% 0%, rgba(220,38,38,0.18), transparent 60%), radial-gradient(34rem 20rem at 85% 100%, rgba(30,64,175,0.16), transparent 62%)",
        }}
      />
      <div className="relative mx-auto max-w-container">
        <div className="grid gap-12 lg:grid-cols-[.85fr_1.15fr] lg:items-start">
          <Reveal>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-red-400">Qué hay detrás</p>
            <h2 className="mt-4 text-3xl font-bold tracking-tight md:text-4xl">
              Software preparado para operar, no solo para verse bien.
            </h2>
            <p className="mt-5 max-w-xl leading-relaxed text-slate-400">
              Cada demo representa decisiones de producto que ya existen en nuestros
              CRM: permisos, trazabilidad, reglas de negocio y automatizaciones.
            </p>
          </Reveal>

          <div className="grid gap-px overflow-hidden rounded-2xl border border-slate-800 bg-slate-800 sm:grid-cols-2">
            {proof.map((item, index) => (
              <Reveal key={item.title} delay={index * 80} className="h-full bg-slate-900">
                <article
                  className="spotlight group h-full bg-slate-900 p-6 transition-colors hover:bg-slate-900/60"
                  style={{ ["--spot" as string]: "rgba(248,113,113,0.16)" }}
                >
                  <item.icon className="h-5 w-5 text-red-400 transition-transform duration-300 group-hover:scale-110" />
                  <h3 className="mt-5 font-bold text-white">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-400">{item.description}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
