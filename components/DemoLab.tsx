"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import {
  ArrowRight,
  CalendarDays,
  Car,
  Check,
  ChevronRight,
  CircleDollarSign,
  Clock3,
  MessageCircle,
  PackageCheck,
  PawPrint,
  Play,
  RotateCcw,
  Smartphone,
  Sparkles,
  Wrench,
  Zap,
} from "lucide-react";

type DemoKey = "autos" | "phones" | "vet";

type Demo = {
  key: DemoKey;
  kicker: string;
  title: string;
  description: string;
  color: string;
  soft: string;
  icon: typeof Car;
  preview: string;
  metrics: { label: string; value: string; hint: string }[];
  activityTitle: string;
  activities: { title: string; detail: string; tag: string }[];
  automation: {
    title: string;
    description: string;
    steps: { label: string; detail: string }[];
    result: string;
  };
};

const demos: Demo[] = [
  {
    key: "autos",
    kicker: "Agencias automotoras",
    title: "CRM Automotor",
    description: "Stock, leads, ventas, VTV, documentos y WhatsApp conectados en una sola operación.",
    color: "#dc2626",
    soft: "#fef2f2",
    icon: Car,
    preview: "/projects/crm-autos.png",
    metrics: [
      { label: "Autos disponibles", value: "18", hint: "3 recién ingresados" },
      { label: "Leads activos", value: "27", hint: "8 para contactar hoy" },
      { label: "Ventas del mes", value: "$84M", hint: "+12% vs. mes anterior" },
    ],
    activityTitle: "Centro de acción comercial",
    activities: [
      { title: "Mariana López", detail: "Consulta por Toyota Corolla 2022", tag: "Nuevo lead" },
      { title: "Diego Martínez", detail: "Presupuesto enviado hace 2 días", tag: "Seguimiento" },
      { title: "Ford Ranger AA 123 BB", detail: "VTV vence en 7 días", tag: "Alerta" },
    ],
    automation: {
      title: "Lead → oportunidad lista",
      description: "Simulá qué ocurre cuando entra una consulta desde la web o WhatsApp.",
      steps: [
        { label: "Lead recibido", detail: "Mariana busca un Toyota Corolla" },
        { label: "Stock analizado", detail: "Se encontró 1 unidad compatible" },
        { label: "Seguimiento creado", detail: "Asignado a Lucas para hoy" },
        { label: "WhatsApp preparado", detail: "Ficha y precio listos para enviar" },
      ],
      result: "En 4 segundos el lead quedó registrado, asignado y con una respuesta lista.",
    },
  },
  {
    key: "phones",
    kicker: "Servicio técnico y retail",
    title: "CRM para celulares",
    description: "Órdenes, diagnóstico, presupuesto, repuestos, caja y garantías sin papeles sueltos.",
    color: "#2563eb",
    soft: "#eff6ff",
    icon: Smartphone,
    preview: "/projects/crm-punto-tecnico.png",
    metrics: [
      { label: "Ingresos de hoy", value: "12", hint: "2 con prioridad alta" },
      { label: "En reparación", value: "9", hint: "4 técnicos activos" },
      { label: "Listos para retirar", value: "6", hint: "Clientes por avisar" },
    ],
    activityTitle: "Operación del taller",
    activities: [
      { title: "Orden #1842", detail: "iPhone 13 · Cambio de módulo", tag: "En reparación" },
      { title: "Orden #1840", detail: "Samsung S23 · Diagnóstico listo", tag: "Presupuesto" },
      { title: "Stock de pantallas A54", detail: "Quedan 2 unidades", tag: "Stock bajo" },
    ],
    automation: {
      title: "Ingreso → técnico asignado",
      description: "Simulá la recepción de un equipo y el circuito automático del taller.",
      steps: [
        { label: "Equipo ingresado", detail: "iPhone 13 · No enciende" },
        { label: "Orden generada", detail: "Número #1843 y prioridad normal" },
        { label: "Técnico asignado", detail: "Martín · carga actual disponible" },
        { label: "Cliente notificado", detail: "Comprobante enviado por WhatsApp" },
      ],
      result: "La orden quedó trazada y el cliente recibió su comprobante sin carga duplicada.",
    },
  },
  {
    key: "vet",
    kicker: "Clínicas veterinarias",
    title: "CRM Veterinario",
    description: "Agenda, fichas clínicas, mascotas, recordatorios y atención por WhatsApp.",
    color: "#059669",
    soft: "#ecfdf5",
    icon: PawPrint,
    preview: "/projects/vet-simple.png",
    metrics: [
      { label: "Turnos de hoy", value: "14", hint: "3 por confirmar" },
      { label: "Próximos controles", value: "8", hint: "En los próximos 7 días" },
      { label: "Mensajes", value: "3", hint: "Requieren atención humana" },
    ],
    activityTitle: "Agenda de hoy",
    activities: [
      { title: "09:30 · Milo", detail: "Vacunación · Dra. Ana Torres", tag: "Confirmado" },
      { title: "10:15 · Mora", detail: "Control posoperatorio · Dr. Martín", tag: "Próximo" },
      { title: "11:00 · Bruno", detail: "Consulta general · Sin confirmar", tag: "Pendiente" },
    ],
    automation: {
      title: "WhatsApp → turno confirmado",
      description: "Simulá cómo el sistema interpreta un pedido y reserva un horario real.",
      steps: [
        { label: "Mensaje recibido", detail: "“Quiero un turno mañana para Milo”" },
        { label: "Mascota identificada", detail: "Milo · paciente de Carolina" },
        { label: "Horario validado", detail: "10:30 con Dra. Ana Torres" },
        { label: "Turno confirmado", detail: "Agenda y WhatsApp actualizados" },
      ],
      result: "El turno quedó reservado sin intervención de recepción y sin riesgo de superposición.",
    },
  },
];

const sidebarItems: Record<DemoKey, string[]> = {
  autos: ["Inicio", "Stock", "Clientes", "Ventas", "VTV"],
  phones: ["Panel", "Órdenes", "Taller", "Inventario", "Caja"],
  vet: ["Inicio", "Agenda", "Clientes", "Mensajes", "Controles"],
};

export default function DemoLab() {
  const [activeKey, setActiveKey] = useState<DemoKey>("autos");
  const [runningStep, setRunningStep] = useState(-1);
  const active = demos.find((demo) => demo.key === activeKey) ?? demos[0];
  const ActiveIcon = active.icon;

  useEffect(() => {
    if (runningStep < 0 || runningStep >= active.automation.steps.length) return;
    const timeout = window.setTimeout(() => setRunningStep((step) => step + 1), 650);
    return () => window.clearTimeout(timeout);
  }, [runningStep, active.automation.steps.length]);

  const completed = runningStep >= active.automation.steps.length;

  return (
    <section id="demos" className="scroll-mt-20 bg-white px-4 py-24 sm:px-6">
      <div className="mx-auto max-w-container">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-accent">Demo Lab</p>
          <h2 className="mt-4 text-3xl font-bold tracking-tight text-foreground md:text-5xl">
            No te lo contamos. Probalo.
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-secondary">
            Elegí un negocio y ejecutá una automatización. Son recorridos breves basados
            en los sistemas reales que construimos.
          </p>
        </div>

        <div className="mx-auto mt-10 grid max-w-4xl gap-3 sm:grid-cols-3">
          {demos.map((demo) => {
            const Icon = demo.icon;
            const selected = demo.key === activeKey;
            return (
              <button
                key={demo.key}
                type="button"
                onClick={() => {
                  setActiveKey(demo.key);
                  setRunningStep(-1);
                }}
                aria-pressed={selected}
                className={`flex items-center gap-3 rounded-xl border p-4 text-left transition ${
                  selected ? "border-primary bg-primary text-white shadow-lg" : "border-border bg-white text-foreground hover:border-primary/30 hover:bg-muted/60"
                }`}
              >
                <span className="relative h-12 w-16 shrink-0 overflow-hidden rounded-lg border border-black/5 bg-slate-100">
                  <Image
                    src={demo.preview}
                    alt=""
                    fill
                    sizes="64px"
                    className="object-cover object-top"
                  />
                  <span
                    className="absolute bottom-1 left-1 grid h-5 w-5 place-items-center rounded-md text-white shadow"
                    style={{ backgroundColor: demo.color }}
                  >
                    <Icon className="h-3 w-3" />
                  </span>
                </span>
                <span>
                  <span className={`block text-[10px] font-bold uppercase tracking-wider ${selected ? "text-white/55" : "text-secondary"}`}>
                    {demo.kicker}
                  </span>
                  <span className="mt-0.5 block text-sm font-bold">{demo.title}</span>
                </span>
              </button>
            );
          })}
        </div>

        <div className="mt-8 overflow-hidden rounded-[24px] border border-slate-800 bg-slate-950 shadow-2xl shadow-slate-900/15">
          <div className="flex items-center justify-between border-b border-slate-800 px-4 py-3 sm:px-5">
            <div className="flex items-center gap-2">
              <span className="h-2.5 w-2.5 rounded-full bg-red-400" />
              <span className="h-2.5 w-2.5 rounded-full bg-amber-400" />
              <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
            </div>
            <div className="rounded-md border border-slate-800 bg-slate-900 px-4 py-1.5 text-[10px] text-slate-500">
              demo.nodvanta.com/{activeKey}
            </div>
            <span className="rounded-full bg-emerald-400/10 px-2.5 py-1 text-[10px] font-bold text-emerald-300">
              DEMO
            </span>
          </div>

          <div className="grid min-h-[590px] lg:grid-cols-[180px_1fr_360px]">
            <aside className="hidden border-r border-slate-800 bg-slate-950 p-4 lg:block">
              <div className="mb-7 flex items-center gap-2 px-2">
                <span className="grid h-8 w-8 place-items-center rounded-lg text-white" style={{ backgroundColor: active.color }}>
                  <ActiveIcon className="h-4 w-4" />
                </span>
                <div>
                  <p className="text-xs font-bold text-white">{active.title}</p>
                  <p className="text-[9px] text-slate-600">por Nodvanta</p>
                </div>
              </div>
              <nav className="space-y-1">
                {sidebarItems[active.key].map((item, index) => (
                  <div
                    key={item}
                    className={`flex items-center justify-between rounded-lg px-3 py-2.5 text-xs ${
                      index === 0 ? "bg-slate-800 font-semibold text-white" : "text-slate-500"
                    }`}
                  >
                    {item}
                    {index === 0 && <ChevronRight className="h-3 w-3" />}
                  </div>
                ))}
              </nav>
            </aside>

            <div className="min-w-0 bg-slate-100 p-4 sm:p-6">
              <div className="mb-5">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-[0.16em]" style={{ color: active.color }}>
                      Panel operativo
                    </p>
                    <h3 className="mt-1 text-xl font-bold text-slate-950">{active.title}</h3>
                  </div>
                  <span className="hidden rounded-lg bg-white px-3 py-2 text-[10px] font-medium text-slate-500 shadow-sm sm:block">
                    Datos de ejemplo
                  </span>
                </div>
                <p className="mt-2 max-w-xl text-xs leading-relaxed text-slate-500">{active.description}</p>
              </div>

              <div className="grid gap-3 sm:grid-cols-3">
                {active.metrics.map((metric, index) => (
                  <article key={metric.label} className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
                    <div className="mb-3 flex items-center justify-between">
                      {index === 0 ? <PackageCheck className="h-4 w-4 text-slate-400" /> : index === 1 ? <Clock3 className="h-4 w-4 text-slate-400" /> : <CircleDollarSign className="h-4 w-4 text-slate-400" />}
                      <span className="h-1.5 w-1.5 rounded-full" style={{ backgroundColor: active.color }} />
                    </div>
                    <p className="text-2xl font-bold tracking-tight text-slate-950">{metric.value}</p>
                    <p className="mt-1 text-[11px] font-semibold text-slate-700">{metric.label}</p>
                    <p className="mt-1 text-[9px] text-slate-400">{metric.hint}</p>
                  </article>
                ))}
              </div>

              <article className="mt-4 overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
                <div className="flex items-center justify-between border-b border-slate-100 px-4 py-3.5">
                  <div>
                    <h4 className="text-xs font-bold text-slate-900">{active.activityTitle}</h4>
                    <p className="mt-0.5 text-[9px] text-slate-400">Información que necesita atención</p>
                  </div>
                  <span className="text-[9px] font-bold" style={{ color: active.color }}>Ver todo</span>
                </div>
                <div className="divide-y divide-slate-100">
                  {active.activities.map((activity, index) => (
                    <div key={activity.title} className="flex items-center gap-3 p-3.5">
                      <span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg" style={{ backgroundColor: active.soft, color: active.color }}>
                        {active.key === "autos" ? <Car className="h-4 w-4" /> : active.key === "phones" ? <Wrench className="h-4 w-4" /> : index === 0 ? <CalendarDays className="h-4 w-4" /> : <PawPrint className="h-4 w-4" />}
                      </span>
                      <div className="min-w-0 flex-1">
                        <p className="truncate text-[11px] font-bold text-slate-800">{activity.title}</p>
                        <p className="truncate text-[9px] text-slate-400">{activity.detail}</p>
                      </div>
                      <span className="rounded-full px-2 py-1 text-[8px] font-bold" style={{ backgroundColor: active.soft, color: active.color }}>
                        {activity.tag}
                      </span>
                    </div>
                  ))}
                </div>
              </article>

              <div className="mt-4 grid grid-cols-3 gap-2">
                {[
                  [Zap, "Automatizaciones"],
                  [MessageCircle, "WhatsApp"],
                  [Sparkles, "Reportes"],
                ].map(([Icon, label]) => {
                  const FeatureIcon = Icon as typeof Zap;
                  return (
                    <div key={label as string} className="flex items-center justify-center gap-1.5 rounded-lg border border-slate-200 bg-white py-2.5 text-[9px] font-semibold text-slate-500">
                      <FeatureIcon className="h-3 w-3" />
                      <span className="hidden sm:inline">{label as string}</span>
                    </div>
                  );
                })}
              </div>
            </div>

            <aside className="border-t border-slate-800 bg-slate-900 p-5 lg:border-l lg:border-t-0 lg:p-6">
              <div className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.16em] text-slate-500">
                <Zap className="h-3.5 w-3.5" />
                Automatización en vivo
              </div>
              <h4 className="mt-4 text-xl font-bold text-white">{active.automation.title}</h4>
              <p className="mt-2 text-xs leading-relaxed text-slate-400">{active.automation.description}</p>

              <div className="mt-6 space-y-2">
                {active.automation.steps.map((step, index) => {
                  const isDone = runningStep > index || completed;
                  const isActive = runningStep === index;
                  return (
                    <div
                      key={step.label}
                      className={`relative flex items-start gap-3 rounded-xl border p-3 transition-all duration-300 ${
                        isActive ? "border-white/20 bg-white/10" : isDone ? "border-emerald-400/20 bg-emerald-400/5" : "border-slate-800 bg-slate-950/40"
                      }`}
                    >
                      <span
                        className={`grid h-7 w-7 shrink-0 place-items-center rounded-full text-[10px] font-bold ${
                          isDone ? "bg-emerald-500 text-white" : isActive ? "animate-pulse bg-white text-slate-950" : "bg-slate-800 text-slate-500"
                        }`}
                      >
                        {isDone ? <Check className="h-3.5 w-3.5" /> : index + 1}
                      </span>
                      <div>
                        <p className={`text-xs font-bold ${isDone || isActive ? "text-white" : "text-slate-500"}`}>{step.label}</p>
                        <p className="mt-0.5 text-[10px] leading-relaxed text-slate-500">{step.detail}</p>
                      </div>
                    </div>
                  );
                })}
              </div>

              {completed ? (
                <div className="mt-5 rounded-xl border border-emerald-400/20 bg-emerald-400/10 p-4">
                  <div className="flex items-center gap-2 text-xs font-bold text-emerald-300">
                    <Check className="h-4 w-4" />
                    Flujo completado
                  </div>
                  <p className="mt-2 text-[10px] leading-relaxed text-emerald-100/70">{active.automation.result}</p>
                </div>
              ) : null}

              <button
                type="button"
                onClick={() => setRunningStep(completed || runningStep >= 0 ? -1 : 0)}
                className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl px-4 py-3 text-xs font-bold text-white transition hover:brightness-110 disabled:cursor-wait disabled:opacity-60"
                style={{ backgroundColor: active.color }}
                disabled={runningStep >= 0 && !completed}
              >
                {completed ? <RotateCcw className="h-4 w-4" /> : <Play className="h-4 w-4 fill-current" />}
                {completed ? "Repetir automatización" : runningStep >= 0 ? "Ejecutando..." : "Ejecutar automatización"}
              </button>
              <p className="mt-3 text-center text-[9px] text-slate-600">No modifica datos reales</p>
            </aside>
          </div>
        </div>

        <div className="mt-8 flex flex-col items-center justify-between gap-4 rounded-2xl border border-border bg-muted/50 px-6 py-5 sm:flex-row">
          <div>
            <p className="text-sm font-bold text-foreground">¿Querés ver uno aplicado a tu negocio?</p>
            <p className="mt-1 text-xs text-secondary">En una llamada corta mapeamos tu proceso y te mostramos el siguiente paso.</p>
          </div>
          <a href="#demo" className="inline-flex shrink-0 items-center gap-2 rounded-lg bg-primary px-5 py-3 text-sm font-bold text-white transition hover:bg-slate-700">
            Pedir una demo personalizada
            <ArrowRight className="h-4 w-4" />
          </a>
        </div>
      </div>
    </section>
  );
}
