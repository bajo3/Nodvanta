"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import {
  ArrowRight,
  Bot,
  BriefcaseBusiness,
  Car,
  Check,
  ChevronRight,
  Clock3,
  Database,
  ExternalLink,
  Eye,
  Factory,
  Gauge,
  MessageCircle,
  PackageCheck,
  PawPrint,
  Play,
  RotateCcw,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Users,
  Workflow,
  Zap,
} from "lucide-react";
import Reveal from "./Reveal";

type DemoKey =
  | "autos"
  | "vet"
  | "glassflow"
  | "phones"
  | "gestion"
  | "jdauto"
  | "memory"
  | "hermes";

type Demo = {
  key: DemoKey;
  title: string;
  vertical: string;
  description: string;
  preview: string;
  color: string;
  icon: typeof Car;
  live?: string;
  modules: { label: string; detail: string }[];
  outcomes: { label: string; value: string }[];
  automation: {
    title: string;
    trigger: string;
    steps: { label: string; detail: string }[];
    result: string;
  };
};

const demos: Demo[] = [
  {
    key: "autos",
    title: "CRM Automotor",
    vertical: "Agencias y concesionarias",
    description:
      "Stock, leads, ventas, documentos, VTV y WhatsApp conectados en una sola operación.",
    preview: "/projects/crm-autos.png",
    color: "#dc2626",
    icon: Car,
    live: "https://crm-autos-xzwx.vercel.app",
    modules: [
      { label: "Pipeline", detail: "Cada consulta entra con origen, vehículo de interés, prioridad y responsable." },
      { label: "Stock", detail: "Unidades, documentación, precios y estado comercial disponibles para todo el equipo." },
      { label: "Ventas", detail: "Seguimiento de reservas, permutas, financiación y cierre sin planillas paralelas." },
      { label: "Alertas", detail: "VTV, documentación y seguimientos vencidos aparecen antes de convertirse en problemas." },
    ],
    outcomes: [
      { label: "Canales conectados", value: "Web + WhatsApp" },
      { label: "Carga duplicada", value: "Eliminada" },
      { label: "Próxima acción", value: "Siempre visible" },
    ],
    automation: {
      title: "Consulta → oportunidad lista",
      trigger: "Entra una consulta por un Toyota Corolla desde WhatsApp.",
      steps: [
        { label: "Lead identificado", detail: "Se registra contacto, origen e interés." },
        { label: "Stock comparado", detail: "El sistema encuentra la unidad compatible." },
        { label: "Responsable asignado", detail: "Se crea seguimiento con prioridad comercial." },
        { label: "Respuesta preparada", detail: "Ficha, precio y CTA quedan listos para enviar." },
      ],
      result: "El vendedor recibe una oportunidad ordenada y puede responder con contexto, sin volver a cargar datos.",
    },
  },
  {
    key: "vet",
    title: "Vet Simple",
    vertical: "Clínicas veterinarias",
    description:
      "Agenda, pacientes, historia clínica, recetas, presupuestos y atención por WhatsApp.",
    preview: "/projects/vet-simple.png",
    color: "#059669",
    icon: PawPrint,
    live: "https://crm-vet-three.vercel.app",
    modules: [
      { label: "Agenda", detail: "Turnos confirmados, pendientes y cancelados en una vista operativa." },
      { label: "Pacientes", detail: "Mascota, tutor, antecedentes y archivos vinculados a una ficha única." },
      { label: "Historia", detail: "Consultas, vacunas, recetas y evolución disponibles durante la atención." },
      { label: "Mensajes", detail: "Recordatorios y consultas conectados con la agenda real de la clínica." },
    ],
    outcomes: [
      { label: "Agenda", value: "Sin superposición" },
      { label: "Historia clínica", value: "Centralizada" },
      { label: "Recordatorios", value: "Automáticos" },
    ],
    automation: {
      title: "Mensaje → turno confirmado",
      trigger: "Una tutora escribe: “Necesito un control mañana para Milo”.",
      steps: [
        { label: "Intención detectada", detail: "Se interpreta que la conversación pide un turno." },
        { label: "Paciente encontrado", detail: "Milo se vincula con su ficha y su tutora." },
        { label: "Horario validado", detail: "Se consulta disponibilidad sin superponer agenda." },
        { label: "Turno confirmado", detail: "Agenda y WhatsApp quedan actualizados." },
      ],
      result: "Recepción interviene solo cuando hace falta; el turno queda trazado y el paciente identificado.",
    },
  },
  {
    key: "glassflow",
    title: "GlassFlow CRM",
    vertical: "Fábrica y taller",
    description:
      "Clientes, presupuestos, kanban de trabajos, producción, obras y caja para una operación industrial.",
    preview: "/projects/glassflow.png",
    color: "#2563eb",
    icon: Factory,
    live: "https://crm-morazzo-v2.vercel.app",
    modules: [
      { label: "Presupuestos", detail: "Cotizaciones y cambios comerciales quedan vinculados al cliente y la obra." },
      { label: "Kanban", detail: "Cada trabajo avanza por etapas visibles para ventas, taller e instalación." },
      { label: "Producción", detail: "El equipo prioriza pendientes y conoce bloqueos antes de perder tiempo." },
      { label: "Caja", detail: "Cobros, saldos y movimientos acompañan el avance real de cada trabajo." },
    ],
    outcomes: [
      { label: "Ventas y taller", value: "Misma información" },
      { label: "Trabajos", value: "Trazables" },
      { label: "Bloqueos", value: "Visibles" },
    ],
    automation: {
      title: "Presupuesto → orden de producción",
      trigger: "El cliente aprueba una abertura y confirma el anticipo.",
      steps: [
        { label: "Aprobación registrada", detail: "Se congela la versión comercial aceptada." },
        { label: "Trabajo creado", detail: "Medidas, materiales y archivos pasan a producción." },
        { label: "Prioridad calculada", detail: "Se ordena por fecha prometida y dependencias." },
        { label: "Equipo notificado", detail: "Taller ve el nuevo trabajo sin mensajes sueltos." },
      ],
      result: "La venta se convierte en trabajo ejecutable sin transcribir información entre áreas.",
    },
  },
  {
    key: "phones",
    title: "CRM Punto Técnico",
    vertical: "Servicio técnico",
    description:
      "Órdenes, diagnóstico, repuestos, presupuestos, garantías, inventario y caja de punta a punta.",
    preview: "/projects/crm-punto-tecnico.png",
    color: "#06b6d4",
    icon: Smartphone,
    modules: [
      { label: "Recepción", detail: "Equipo, estado físico, falla declarada y datos del cliente quedan documentados." },
      { label: "Taller", detail: "Diagnóstico, técnico responsable y tiempos se actualizan en una misma orden." },
      { label: "Repuestos", detail: "Consumos y faltantes se relacionan con inventario y costo de reparación." },
      { label: "Garantías", detail: "Cada entrega conserva trazabilidad para responder reclamos con evidencia." },
    ],
    outcomes: [
      { label: "Orden", value: "De punta a punta" },
      { label: "Cliente", value: "Informado" },
      { label: "Inventario", value: "Conectado" },
    ],
    automation: {
      title: "Ingreso → técnico asignado",
      trigger: "Ingresa un iPhone que no enciende y requiere diagnóstico.",
      steps: [
        { label: "Orden generada", detail: "Se crea número, comprobante y checklist de ingreso." },
        { label: "Prioridad definida", detail: "El sistema evalúa tipo de falla y compromiso." },
        { label: "Técnico asignado", detail: "Se considera especialidad y carga actual." },
        { label: "Cliente avisado", detail: "WhatsApp confirma recepción y número de seguimiento." },
      ],
      result: "La reparación comienza con información completa y el cliente recibe trazabilidad desde el primer minuto.",
    },
  },
  {
    key: "gestion",
    title: "Gestión JD",
    vertical: "Gestión comercial",
    description:
      "Clientes, agenda, alertas, documentos y seguimiento diario para una agencia automotora.",
    preview: "/projects/gestion-jd.png",
    color: "#be123c",
    icon: Users,
    live: "https://gestion-jd.vercel.app",
    modules: [
      { label: "Clientes", detail: "Historial, interés y documentación accesibles desde una ficha comercial." },
      { label: "Agenda", detail: "Llamadas, reuniones y próximos pasos ordenan la rutina del vendedor." },
      { label: "Alertas", detail: "El sistema destaca compromisos vencidos y oportunidades sin movimiento." },
      { label: "Documentos", detail: "Archivos clave quedan vinculados a la persona y la operación." },
    ],
    outcomes: [
      { label: "Seguimientos", value: "Con fecha" },
      { label: "Agenda", value: "Accionable" },
      { label: "Documentos", value: "En contexto" },
    ],
    automation: {
      title: "Alerta → seguimiento ejecutado",
      trigger: "Una oportunidad lleva 48 horas sin contacto después de recibir un presupuesto.",
      steps: [
        { label: "Inactividad detectada", detail: "La regla encuentra el seguimiento pendiente." },
        { label: "Contexto recuperado", detail: "Se reúne vehículo, propuesta y última conversación." },
        { label: "Tarea priorizada", detail: "El vendedor la recibe en su agenda del día." },
        { label: "Mensaje sugerido", detail: "WhatsApp queda redactado con datos de la operación." },
      ],
      result: "El sistema convierte oportunidades olvidadas en acciones concretas con contexto comercial.",
    },
  },
  {
    key: "jdauto",
    title: "JD Auto Multicanal",
    vertical: "Inventario conectado",
    description:
      "Un centro de control para inventario, MercadoLibre, Marketplace y catálogo de WhatsApp.",
    preview: "/projects/jd-auto.png",
    color: "#e11d48",
    icon: Workflow,
    modules: [
      { label: "Inventario", detail: "Una fuente central conserva datos, precio, fotos y disponibilidad de cada unidad." },
      { label: "Publicaciones", detail: "Los canales reciben información consistente sin volver a cargar el vehículo." },
      { label: "Consultas", detail: "Los mensajes se relacionan con la unidad y el canal que originó el lead." },
      { label: "Sincronización", detail: "Cambios críticos se propagan y dejan registro de resultado o error." },
    ],
    outcomes: [
      { label: "Fuente de datos", value: "Única" },
      { label: "Canales", value: "Sincronizados" },
      { label: "Errores", value: "Trazables" },
    ],
    automation: {
      title: "Cambio de stock → canales actualizados",
      trigger: "Una unidad cambia de precio y luego queda reservada.",
      steps: [
        { label: "Cambio validado", detail: "Se confirma precio, estado y campos obligatorios." },
        { label: "Canales encontrados", detail: "Se identifican las publicaciones vinculadas." },
        { label: "Sincronización ejecutada", detail: "Precio y disponibilidad se actualizan por API." },
        { label: "Resultado auditado", detail: "Éxitos y errores quedan listos para revisión." },
      ],
      result: "El equipo mantiene inventario coherente entre canales y evita vender una unidad desactualizada.",
    },
  },
  {
    key: "memory",
    title: "WhatsApp Memory",
    vertical: "Agente de memoria comercial",
    description:
      "Convierte conversaciones y audios en clientes, tareas, alertas y memoria contextual consultable.",
    preview: "/projects/whatsapp-memory.png",
    color: "#16a34a",
    icon: MessageCircle,
    modules: [
      { label: "Conversaciones", detail: "Los mensajes se organizan por contacto, tema y relevancia comercial." },
      { label: "Audios", detail: "Las notas de voz se transcriben para encontrar compromisos y datos clave." },
      { label: "Tareas", detail: "Promesas, vencimientos y próximos pasos se convierten en acciones visibles." },
      { label: "Memoria", detail: "El agente recupera contexto anterior antes de sugerir una respuesta o decisión." },
    ],
    outcomes: [
      { label: "Audios", value: "Transcritos" },
      { label: "Compromisos", value: "Detectados" },
      { label: "Contexto", value: "Recuperable" },
    ],
    automation: {
      title: "Audio → tarea con contexto",
      trigger: "Un cliente envía un audio largo con una consulta, un monto y una fecha.",
      steps: [
        { label: "Audio transcrito", detail: "La voz se convierte en texto estructurado." },
        { label: "Datos extraídos", detail: "Se detectan cliente, intención, monto y fecha." },
        { label: "Tarea creada", detail: "El compromiso aparece con prioridad y vencimiento." },
        { label: "Memoria actualizada", detail: "La próxima respuesta recupera el contexto completo." },
      ],
      result: "Una conversación informal se transforma en información operativa sin depender de la memoria humana.",
    },
  },
  {
    key: "hermes",
    title: "Hermes Secretario",
    vertical: "Agente operativo",
    description:
      "Clientes, proyectos, reuniones, cobros y recordatorios coordinados por un agente conectado.",
    preview: "/projects/hermes.png",
    color: "#d97706",
    icon: Bot,
    modules: [
      { label: "Clientes", detail: "Información comercial y conversaciones forman una memoria persistente." },
      { label: "Proyectos", detail: "Tareas, decisiones y bloqueos se relacionan con cada trabajo activo." },
      { label: "Reuniones", detail: "Acuerdos y próximos pasos dejan de vivir solo en notas sueltas." },
      { label: "Cobros", detail: "Vencimientos y seguimientos financieros se vuelven recordatorios accionables." },
    ],
    outcomes: [
      { label: "Memoria", value: "Persistente" },
      { label: "Recordatorios", value: "Con contexto" },
      { label: "Herramientas", value: "Conectadas" },
    ],
    automation: {
      title: "Reunión → plan de acción",
      trigger: "Termina una reunión con decisiones, responsables, fechas y un próximo cobro.",
      steps: [
        { label: "Acuerdos detectados", detail: "Se separan decisiones, dudas y compromisos." },
        { label: "Tareas creadas", detail: "Cada acción recibe responsable y fecha." },
        { label: "Proyecto actualizado", detail: "El historial incorpora el nuevo contexto." },
        { label: "Recordatorios listos", detail: "Seguimiento y cobro quedan programados." },
      ],
      result: "La reunión termina con un sistema actualizado y un próximo paso claro para cada responsable.",
    },
  },
];

export default function DemoLab() {
  const [activeKey, setActiveKey] = useState<DemoKey>("autos");
  const [activeModule, setActiveModule] = useState(0);
  const [runningStep, setRunningStep] = useState(-1);
  const active = demos.find((demo) => demo.key === activeKey) ?? demos[0];
  const ActiveIcon = active.icon;
  const completed = runningStep >= active.automation.steps.length;

  useEffect(() => {
    if (runningStep < 0 || runningStep >= active.automation.steps.length) return;
    const timeout = window.setTimeout(() => setRunningStep((step) => step + 1), 720);
    return () => window.clearTimeout(timeout);
  }, [runningStep, active.automation.steps.length]);

  const selectDemo = (key: DemoKey) => {
    setActiveKey(key);
    setActiveModule(0);
    setRunningStep(-1);
  };

  // Otras secciones (p. ej. "Soluciones por rubro") abren una demo puntual.
  useEffect(() => {
    const onOpen = (event: Event) => {
      const key = (event as CustomEvent<string>).detail;
      if (!demos.some((demo) => demo.key === key)) return;
      setActiveKey(key as DemoKey);
      setActiveModule(0);
      setRunningStep(-1);
    };
    window.addEventListener("nodvanta:demo", onOpen);
    return () => window.removeEventListener("nodvanta:demo", onOpen);
  }, []);

  return (
    <section
      id="demos"
      className="relative scroll-mt-20 overflow-hidden border-b border-border bg-gradient-to-b from-white via-background to-white px-4 py-24 text-foreground sm:px-6"
    >
      <div className="pointer-events-none absolute inset-0 aurora opacity-70" />
      <div className="relative mx-auto max-w-container">
        <Reveal>
          <div className="grid gap-8 lg:grid-cols-[1fr_auto] lg:items-end">
            <div className="max-w-3xl">
              <div className="inline-flex items-center gap-2 rounded-full border border-accent/20 bg-white px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.18em] text-accent shadow-sm">
                <Eye className="h-3.5 w-3.5" />
                Capturas reales · datos protegidos
              </div>
              <h2 className="mt-5 text-3xl font-bold tracking-tight sm:text-4xl md:text-6xl">
                Mirá el sistema real.{" "}
                <span className="text-accent">Ejecutá el flujo.</span>
              </h2>
              <p className="mt-5 max-w-2xl text-base leading-relaxed text-secondary sm:text-lg">
                Elegí una operación, recorré sus módulos y activá una automatización basada en productos que ya construimos.
              </p>
            </div>
            <div className="grid grid-cols-3 overflow-hidden rounded-2xl border border-border bg-white shadow-sm">
              {[
                ["8", "demos"],
                ["32", "módulos"],
                ["8", "flujos"],
              ].map(([value, label]) => (
                <div key={label} className="min-w-20 border-r border-border px-4 py-4 text-center last:border-r-0">
                  <p className="text-2xl font-bold">{value}</p>
                  <p className="mt-1 text-[9px] font-bold uppercase tracking-wider text-secondary">{label}</p>
                </div>
              ))}
            </div>
          </div>
        </Reveal>

        <div className="mt-10 grid grid-cols-2 gap-3 lg:grid-cols-4">
          {demos.map((demo) => {
            const Icon = demo.icon;
            const selected = demo.key === activeKey;
            return (
              <button
                key={demo.key}
                type="button"
                onClick={() => selectDemo(demo.key)}
                aria-pressed={selected}
                className={`group lift overflow-hidden rounded-2xl border text-left ${
                  selected
                    ? "ring-brand -translate-y-1 border-accent/40 bg-white"
                    : "border-border bg-white/70 hover:border-accent/25 hover:bg-white"
                }`}
              >
                <span className="relative block h-20 overflow-hidden bg-muted sm:h-24">
                  <Image
                    src={demo.preview}
                    alt=""
                    fill
                    priority={demo.key === "autos"}
                    sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                    className={`object-cover object-top transition duration-500 ${selected ? "scale-[1.03]" : "group-hover:scale-[1.03]"}`}
                  />
                  <span className="absolute inset-0 bg-gradient-to-t from-white via-white/25 to-transparent" />
                  <span
                    className="absolute bottom-2 left-2 grid h-7 w-7 place-items-center rounded-lg text-white shadow-lg transition-transform duration-300 group-hover:scale-110"
                    style={{ backgroundColor: demo.color }}
                  >
                    <Icon className="h-3.5 w-3.5" />
                  </span>
                  {selected ? (
                    <span className="absolute right-2 top-2 inline-flex items-center gap-1 rounded-full bg-emerald-400 px-2 py-1 text-[8px] font-black uppercase tracking-wider text-emerald-950">
                      <span className="pulse-dot h-1.5 w-1.5 rounded-full bg-emerald-900" />
                      Activo
                    </span>
                  ) : null}
                </span>
                <span className="block p-3.5">
                  <span className="block text-[9px] font-bold uppercase tracking-[0.13em] text-secondary">{demo.vertical}</span>
                  <span className="mt-1 block text-sm font-bold text-foreground">{demo.title}</span>
                </span>
                <span
                  aria-hidden="true"
                  className={`block h-0.5 origin-left transition-transform duration-500 ${selected ? "scale-x-100" : "scale-x-0"}`}
                  style={{ backgroundColor: demo.color }}
                />
              </button>
            );
          })}
        </div>

        <div className="mt-7 overflow-hidden rounded-[26px] border border-border bg-white shadow-2xl shadow-slate-900/10">
          <div className="flex items-center justify-between gap-3 border-b border-border bg-muted/50 px-4 py-3 sm:px-5">
            <div className="flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-full bg-red-400" />
              <span className="h-2.5 w-2.5 rounded-full bg-amber-400" />
              <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
            </div>
            <div className="hidden rounded-md border border-border bg-white px-4 py-1.5 text-[10px] text-secondary sm:block">
              demo.nodvanta.com/{active.key}
            </div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-2.5 py-1 text-[9px] font-bold uppercase tracking-wider text-emerald-700">
              <ShieldCheck className="h-3 w-3" /> Datos demo
            </span>
          </div>

          <div className="grid xl:grid-cols-[minmax(0,1fr)_390px]">
            <div className="min-w-0 border-b border-border bg-white p-4 sm:p-6 xl:border-b-0 xl:border-r">
              <div className="mb-5 flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
                <div className="flex items-start gap-3">
                  <span
                    className="grid h-11 w-11 shrink-0 place-items-center rounded-xl text-white"
                    style={{ backgroundColor: active.color }}
                  >
                    <ActiveIcon className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-secondary">{active.vertical}</p>
                    <h3 className="mt-1 text-2xl font-bold">{active.title}</h3>
                    <p className="mt-1 max-w-2xl text-xs leading-relaxed text-secondary">{active.description}</p>
                  </div>
                </div>
                <div className="flex shrink-0 gap-2">
                  <a
                    href={active.preview}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-lg border border-border px-3 py-2 text-[10px] font-bold text-secondary transition hover:border-primary/25 hover:bg-muted"
                  >
                    Captura completa <ExternalLink className="h-3 w-3" />
                  </a>
                  {active.live ? (
                    <a
                      href={active.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="shine inline-flex items-center gap-1.5 rounded-lg bg-primary px-3 py-2 text-[10px] font-bold text-white transition hover:bg-foreground"
                    >
                      Abrir sistema <ExternalLink className="h-3 w-3" />
                    </a>
                  ) : null}
                </div>
              </div>

              <figure className="group/shot overflow-hidden rounded-2xl border border-border bg-muted shadow-sm transition-shadow duration-500 hover:shadow-xl hover:shadow-slate-900/10">
                <div key={active.key} className="step-in relative aspect-[16/9] min-h-[260px] overflow-hidden sm:min-h-[390px]">
                  <Image
                    key={active.preview}
                    src={active.preview}
                    alt={`Captura real de ${active.title}`}
                    fill
                    priority={active.key === "autos"}
                    sizes="(min-width: 1280px) 70vw, 100vw"
                    className="object-cover object-top transition-transform duration-[900ms] ease-out group-hover/shot:scale-[1.02]"
                  />
                  <div className="absolute inset-x-0 top-0 flex items-center justify-between bg-gradient-to-b from-slate-950/70 to-transparent p-4">
                    <span className="rounded-full border border-white/20 bg-slate-950/70 px-3 py-1.5 text-[9px] font-bold uppercase tracking-[0.14em] text-white backdrop-blur-md">
                      Pantalla real
                    </span>
                    <span className="rounded-full border border-white/20 bg-slate-950/70 px-3 py-1.5 text-[9px] font-bold uppercase tracking-[0.14em] text-emerald-300 backdrop-blur-md">
                      Información segura
                    </span>
                  </div>
                </div>
                <figcaption className="grid border-t border-border bg-white sm:grid-cols-4" aria-label="Módulos del sistema">
                  {active.modules.map((module, index) => (
                    <button
                      key={module.label}
                      type="button"
                      onClick={() => setActiveModule(index)}
                      aria-pressed={activeModule === index}
                      className={`group flex items-center justify-between border-b border-border px-4 py-3 text-left text-[11px] font-bold transition-colors duration-300 last:border-b-0 sm:border-b-0 sm:border-r sm:last:border-r-0 ${
                        activeModule === index
                          ? "text-white"
                          : "text-secondary hover:bg-muted hover:text-foreground"
                      }`}
                      style={
                        activeModule === index
                          ? { backgroundColor: active.color }
                          : undefined
                      }
                    >
                      {module.label}
                      <ChevronRight
                        className={`h-3.5 w-3.5 transition-transform duration-300 ${
                          activeModule === index ? "translate-x-0.5" : "group-hover:translate-x-0.5"
                        }`}
                      />
                    </button>
                  ))}
                </figcaption>
              </figure>

              <div
                key={`${active.key}-${activeModule}`}
                className="step-in mt-4 flex items-start gap-3 rounded-xl border border-border bg-muted/50 p-4"
              >
                <Eye className="mt-0.5 h-4 w-4 shrink-0" style={{ color: active.color }} />
                <div>
                  <p className="text-xs font-bold">{active.modules[activeModule].label}</p>
                  <p className="mt-1 text-xs leading-relaxed text-secondary">{active.modules[activeModule].detail}</p>
                </div>
              </div>
            </div>

            <aside className="bg-muted/40 p-5 sm:p-6">
              <div className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.16em] text-secondary">
                <Zap className="h-3.5 w-3.5" />
                Automatización interactiva
              </div>
              <h4 className="mt-4 text-2xl font-bold">{active.automation.title}</h4>
              <div className="mt-4 rounded-xl border border-amber-300/60 bg-amber-50 p-3.5">
                <p className="text-[9px] font-bold uppercase tracking-[0.14em] text-amber-700">Disparador</p>
                <p className="mt-1.5 text-[11px] leading-relaxed text-amber-950/80">{active.automation.trigger}</p>
              </div>

              <div className="mt-5 space-y-2">
                {active.automation.steps.map((step, index) => {
                  const isDone = runningStep > index || completed;
                  const isActive = runningStep === index;
                  return (
                    <div
                      key={step.label}
                      className={`flex items-start gap-3 rounded-xl border p-3 transition-all duration-300 ${
                        isActive
                          ? "scale-[1.025] border-accent/40 bg-white shadow-lg shadow-red-900/10"
                          : isDone
                            ? "border-emerald-200 bg-emerald-50"
                            : "border-border bg-white/70"
                      }`}
                    >
                      <span
                        className={`grid h-7 w-7 shrink-0 place-items-center rounded-full text-[10px] font-bold ${
                          isDone
                            ? "bg-emerald-500 text-white"
                            : isActive
                              ? "animate-pulse bg-accent text-white"
                              : "bg-muted text-secondary"
                        }`}
                      >
                        {isDone ? <Check className="h-3.5 w-3.5" /> : index + 1}
                      </span>
                      <div>
                        <p className={`text-xs font-bold ${isDone || isActive ? "text-foreground" : "text-secondary"}`}>{step.label}</p>
                        <p className="mt-0.5 text-[10px] leading-relaxed text-secondary">{step.detail}</p>
                      </div>
                    </div>
                  );
                })}
              </div>

              {completed ? (
                <div className="step-in mt-4 rounded-xl border border-emerald-200 bg-emerald-50 p-4">
                  <div className="flex items-center gap-2 text-xs font-bold text-emerald-700">
                    <Check className="h-4 w-4" /> Flujo completado
                  </div>
                  <p className="mt-2 text-[10px] leading-relaxed text-emerald-900/70">{active.automation.result}</p>
                </div>
              ) : null}

              <button
                type="button"
                onClick={() => setRunningStep(completed || runningStep >= 0 ? -1 : 0)}
                disabled={runningStep >= 0 && !completed}
                className="shine mt-5 flex w-full items-center justify-center gap-2 rounded-xl px-4 py-3 text-xs font-bold text-white shadow-lg shadow-slate-900/10 transition hover:-translate-y-0.5 hover:brightness-110 disabled:cursor-wait disabled:opacity-60"
                style={{ backgroundColor: active.color }}
              >
                {completed ? <RotateCcw className="h-4 w-4" /> : <Play className="h-4 w-4 fill-current" />}
                {completed ? "Repetir automatización" : runningStep >= 0 ? "Ejecutando flujo..." : "Ejecutar automatización"}
              </button>
              <p className="mt-3 text-center text-[9px] text-secondary">Simulación segura · no modifica información real</p>

              <div className="mt-6 grid gap-2">
                {active.outcomes.map((outcome, index) => {
                  const icons = [Gauge, Clock3, PackageCheck];
                  const OutcomeIcon = icons[index];
                  return (
                    <div key={outcome.label} className="flex items-center gap-3 rounded-xl border border-border bg-white px-3 py-2.5">
                      <OutcomeIcon className="h-4 w-4 text-secondary" />
                      <div className="flex min-w-0 flex-1 items-center justify-between gap-3">
                        <span className="text-[10px] text-secondary">{outcome.label}</span>
                        <span className="text-right text-[10px] font-bold text-foreground">{outcome.value}</span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </aside>
          </div>
        </div>

        <div className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {[
            { icon: Database, title: "Una fuente de verdad", text: "CRM, planillas, APIs y mensajes dejan de competir entre sí." },
            { icon: Workflow, title: "Procesos ejecutables", text: "Cada estado dispara la próxima acción sin depender de memoria." },
            { icon: BriefcaseBusiness, title: "Equipo coordinado", text: "Ventas, operación y administración trabajan sobre el mismo contexto." },
            { icon: Sparkles, title: "IA con propósito", text: "Clasifica, resume y propone; tu equipo conserva el control final." },
          ].map(({ icon: Icon, title, text }, index) => (
            <Reveal key={title} delay={index * 70} className="h-full">
              <article className="spotlight edge-glow h-full rounded-2xl border border-border bg-white p-5">
                <Icon className="h-5 w-5 text-accent" />
                <h3 className="mt-4 text-sm font-bold">{title}</h3>
                <p className="mt-2 text-xs leading-relaxed text-secondary">{text}</p>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal>
          <div className="spotlight relative mt-8 flex flex-col items-start justify-between gap-5 overflow-hidden rounded-2xl border border-border bg-white p-6 text-foreground shadow-lg shadow-slate-900/5 sm:flex-row sm:items-center">
            <div
              aria-hidden="true"
              className="dot-grid pointer-events-none absolute inset-y-0 right-0 w-1/2 opacity-[0.18] [mask-image:linear-gradient(to_left,black,transparent)]"
            />
            <div className="relative">
              <p className="text-lg font-bold">Tu proceso también puede tener una demo así.</p>
              <p className="mt-1 text-sm text-secondary">Mapeamos el recorrido, detectamos qué automatizar primero y te mostramos una propuesta concreta.</p>
            </div>
            <a
              href="https://wa.me/542494621182?text=Hola%20Felipe%2C%20vi%20las%20demos%20de%20Nodvanta%20y%20quiero%20automatizar%20mi%20proceso."
              target="_blank"
              rel="noopener noreferrer"
              className="shine group relative inline-flex shrink-0 items-center gap-2 rounded-xl bg-accent px-5 py-3 text-sm font-bold text-white shadow-lg shadow-red-900/15 transition hover:-translate-y-0.5 hover:bg-red-700 hover:shadow-xl hover:shadow-red-900/25 active:translate-y-0"
            >
              Contarte mi proceso
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
