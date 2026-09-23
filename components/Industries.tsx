"use client";

import Image from "next/image";
import { ArrowRight, MessageCircle, Play } from "lucide-react";
import Reveal from "./Reveal";
import { whatsappLink } from "@/lib/contact";

type Industry = {
  name: string;
  image: string;
  alt: string;
  pitch: string;
  wins: string[];
  demo?: string;
};

const industries: Industry[] = [
  {
    name: "Agencias automotoras",
    image: "/visuals/rubro-autos.webp",
    alt: "Vendedor mostrando información en una tablet a una clienta en una concesionaria",
    pitch: "Stock, leads y ventas conectados con WhatsApp y los portales.",
    wins: ["Ninguna consulta sin responder", "Stock sincronizado en todos los canales", "Alertas de VTV y documentación"],
    demo: "autos",
  },
  {
    name: "Veterinarias y salud",
    image: "/visuals/rubro-vet.webp",
    alt: "Veterinaria revisando la agenda en una tablet mientras un perro espera con su tutora",
    pitch: "Agenda, historia clínica y recordatorios automáticos.",
    wins: ["Turnos sin superposición", "Ficha única por paciente", "Recordatorios por WhatsApp"],
    demo: "vet",
  },
  {
    name: "Servicio técnico",
    image: "/visuals/rubro-tecnico.webp",
    alt: "Técnico reparando la placa de un celular en un banco de trabajo ordenado",
    pitch: "Órdenes de reparación trazables de la recepción a la entrega.",
    wins: ["Cliente informado en cada etapa", "Repuestos conectados al inventario", "Garantías con evidencia"],
    demo: "phones",
  },
  {
    name: "Industria y talleres",
    image: "/visuals/rubro-industria.webp",
    alt: "Operario midiendo un marco de aluminio en una fábrica de aberturas",
    pitch: "Del presupuesto aprobado a la orden de producción sin transcribir.",
    wins: ["Kanban de trabajos visible", "Ventas y taller con la misma info", "Caja atada a cada obra"],
    demo: "glassflow",
  },
  {
    name: "Comercios y distribuidoras",
    image: "/visuals/rubro-distribuidora.webp",
    alt: "Encargada controlando stock con una tablet en un depósito ordenado",
    pitch: "Catálogos, pedidos y stock que se actualizan solos.",
    wins: ["Catálogo online desde tu Excel", "Pedidos armados por WhatsApp", "Stock y precios al día"],
  },
];

function openDemo(key: string) {
  window.dispatchEvent(new CustomEvent("nodvanta:demo", { detail: key }));
  document.getElementById("demos")?.scrollIntoView({ behavior: "smooth" });
}

export default function Industries() {
  return (
    <section id="rubros" className="scroll-mt-20 border-b border-border bg-background px-4 py-24 sm:px-6">
      <div className="mx-auto max-w-container">
        <div className="grid gap-6 lg:grid-cols-[1fr_auto] lg:items-end">
          <Reveal className="max-w-3xl">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-accent">Soluciones por rubro</p>
            <h2 className="mt-4 text-3xl font-bold tracking-tight text-foreground md:text-5xl">
              Ya resolvimos operaciones como la tuya.
            </h2>
            <p className="mt-5 text-lg leading-relaxed text-secondary">
              No empezamos de cero: cada rubro tiene módulos probados que adaptamos a
              tu forma de trabajar.
            </p>
          </Reveal>
        </div>

        <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-6">
          {industries.map((industry, index) => (
            <Reveal
              key={industry.name}
              delay={index * 70}
              className={`h-full ${index < 2 ? "lg:col-span-3" : "lg:col-span-2"}`}
            >
              <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-white transition duration-500 hover:-translate-y-1 hover:border-accent/25 hover:shadow-2xl hover:shadow-slate-900/10">
                <div className={`relative overflow-hidden ${index < 2 ? "h-64" : "h-48"}`}>
                  <Image
                    src={industry.image}
                    alt={industry.alt}
                    fill
                    sizes="(min-width: 1024px) 50vw, (min-width: 768px) 50vw, 100vw"
                    className="object-cover transition duration-700 group-hover:scale-[1.04]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/10 to-transparent" />
                  <h3 className="absolute bottom-4 left-5 right-5 text-xl font-bold text-white">{industry.name}</h3>
                </div>
                <div className="flex flex-1 flex-col p-5">
                  <p className="text-sm font-medium leading-relaxed text-foreground">{industry.pitch}</p>
                  <ul className="mt-4 flex-1 space-y-2">
                    {industry.wins.map((win) => (
                      <li key={win} className="flex items-start gap-2 text-xs text-secondary">
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                        {win}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-5 flex flex-wrap gap-2 border-t border-border pt-4">
                    {industry.demo ? (
                      <button
                        type="button"
                        onClick={() => openDemo(industry.demo!)}
                        className="inline-flex items-center gap-1.5 rounded-lg bg-primary px-3 py-2 text-xs font-bold text-white transition hover:bg-foreground"
                      >
                        <Play className="h-3.5 w-3.5" /> Ver demo
                      </button>
                    ) : null}
                    <a
                      href={whatsappLink(`Hola Felipe, tengo un negocio de ${industry.name.toLowerCase()} y quiero ver cómo podría ayudarme Nodvanta.`)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group/link inline-flex items-center gap-1.5 rounded-lg border border-border px-3 py-2 text-xs font-bold text-primary transition hover:border-accent/40 hover:text-accent"
                    >
                      <MessageCircle className="h-3.5 w-3.5" /> Consultar
                      <ArrowRight className="h-3 w-3 transition-transform group-hover/link:translate-x-0.5" />
                    </a>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-8 text-center text-sm text-secondary">
          ¿Tu rubro no está? Si hay un proceso que se repite, se puede ordenar.{" "}
          <a href="#contacto" className="font-bold text-accent hover:underline">
            Contanos el tuyo
          </a>
          .
        </Reveal>
      </div>
    </section>
  );
}
