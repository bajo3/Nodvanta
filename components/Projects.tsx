"use client";

import { useState } from "react";
import {
  ArrowUpRight,
  Bot,
  Boxes,
  BriefcaseBusiness,
  Car,
  ChefHat,
  CircleDollarSign,
  Code2,
  Cpu,
  FileSpreadsheet,
  Github,
  Globe2,
  HeartPulse,
  LayoutDashboard,
  ListChecks,
  MessageCircleMore,
  MonitorSmartphone,
  PackageSearch,
  PawPrint,
  Printer,
  Search,
  ShieldCheck,
  ShoppingCart,
  Smartphone,
  Sparkles,
  Target,
  Users,
  WalletCards,
  WandSparkles,
  Workflow,
} from "lucide-react";

type Category = "Sistemas" | "Automatización e IA" | "Webs" | "Herramientas";
type IconName =
  | "bot"
  | "boxes"
  | "briefcase"
  | "car"
  | "chef"
  | "code"
  | "cpu"
  | "file"
  | "globe"
  | "heart"
  | "layout"
  | "list"
  | "message"
  | "monitor"
  | "package"
  | "paw"
  | "printer"
  | "search"
  | "shield"
  | "shop"
  | "smartphone"
  | "sparkles"
  | "target"
  | "users"
  | "wallet"
  | "wand"
  | "workflow";

type Project = {
  id: string;
  title: string;
  eyebrow: string;
  category: Category;
  description: string;
  tags: string[];
  icon: IconName;
  tone: string;
  live?: string;
  github?: string;
  featured?: boolean;
  spotlight?: boolean;
};

const iconMap = {
  bot: Bot,
  boxes: Boxes,
  briefcase: BriefcaseBusiness,
  car: Car,
  chef: ChefHat,
  code: Code2,
  cpu: Cpu,
  file: FileSpreadsheet,
  globe: Globe2,
  heart: HeartPulse,
  layout: LayoutDashboard,
  list: ListChecks,
  message: MessageCircleMore,
  monitor: MonitorSmartphone,
  package: PackageSearch,
  paw: PawPrint,
  printer: Printer,
  search: Search,
  shield: ShieldCheck,
  shop: ShoppingCart,
  smartphone: Smartphone,
  sparkles: Sparkles,
  target: Target,
  users: Users,
  wallet: WalletCards,
  wand: WandSparkles,
  workflow: Workflow,
} as const;

const projects: Project[] = [
  {
    id: "crm-autos",
    title: "CRM Automotor",
    eyebrow: "Producto vertical",
    category: "Sistemas",
    description:
      "Plataforma multiempresa para agencias: stock, leads, ventas, crédito, permutas, documentos, VTV, catálogos y WhatsApp.",
    tags: ["Next.js", "Supabase", "WhatsApp", "Multiempresa"],
    icon: "car",
    tone: "#dc2626",
    live: "https://crm-autos-xzwx.vercel.app",
    github: "https://github.com/bajo3/CRM-Autos",
    featured: true,
    spotlight: true,
  },
  {
    id: "vet-simple",
    title: "Vet Simple",
    eyebrow: "CRM veterinario",
    category: "Sistemas",
    description:
      "Agenda clínica, fichas de mascotas, historia médica, recetas, presupuestos y turnos conversacionales por WhatsApp.",
    tags: ["Next.js", "Prisma", "PostgreSQL", "WhatsApp"],
    icon: "paw",
    tone: "#059669",
    live: "https://crm-vet-three.vercel.app",
    github: "https://github.com/bajo3/CRM-Vet",
    featured: true,
  },
  {
    id: "glassflow",
    title: "GlassFlow CRM",
    eyebrow: "Industria y taller",
    category: "Sistemas",
    description:
      "Clientes, presupuestos, kanban de trabajos, monitor de producción, caja y control de obras para una fábrica de aberturas.",
    tags: ["React", "Supabase", "Kanban", "Operaciones"],
    icon: "layout",
    tone: "#2563eb",
    live: "https://crm-morazzo-v2.vercel.app",
    github: "https://github.com/bajo3/CRM-MorazzoV2",
    featured: true,
  },
  {
    id: "emme-crm",
    title: "Emme CRM",
    eyebrow: "Control administrativo",
    category: "Sistemas",
    description:
      "Panel operativo para registrar movimientos, consolidar gastos, analizar categorías y trabajar sobre datos de Google Sheets.",
    tags: ["Dashboard", "Google Sheets", "Reportes", "Apps Script"],
    icon: "wallet",
    tone: "#7c3aed",
    live: "https://emme-crm.vercel.app",
    github: "https://github.com/bajo3/Emme-Crm",
    featured: true,
  },
  {
    id: "hermes",
    title: "Hermes Secretario",
    eyebrow: "Agente personal",
    category: "Automatización e IA",
    description:
      "Agente para administrar clientes, proyectos, reuniones, cobros y recordatorios, conectado con WhatsApp y una PC Windows.",
    tags: ["FastAPI", "PostgreSQL", "Agentes IA", "WhatsApp"],
    icon: "bot",
    tone: "#d97706",
    live: "https://hermes-secretario.vercel.app",
    github: "https://github.com/bajo3/hermes-agent",
    featured: true,
  },
  {
    id: "que-cocino",
    title: "Qué Cocino",
    eyebrow: "Producto con IA",
    category: "Automatización e IA",
    description:
      "Convierte la despensa real de un hogar en recetas posibles, prioriza vencimientos y descuenta ingredientes al cocinar.",
    tags: ["Next.js", "AI SDK", "Prisma", "Auth.js"],
    icon: "chef",
    tone: "#ea580c",
    live: "https://que-cocino-eta.vercel.app",
    github: "https://github.com/bajo3/Que-cocino",
    featured: true,
  },
  {
    id: "crm-punto-tecnico",
    title: "CRM Punto Técnico",
    eyebrow: "Servicio técnico",
    category: "Sistemas",
    description:
      "Órdenes, equipos, diagnóstico, presupuesto público, repuestos, garantías, caja, inventario y control técnico de punta a punta.",
    tags: ["Next.js", "Supabase", "RLS", "Operaciones"],
    icon: "smartphone",
    tone: "#16a34a",
    live: "#demos",
  },
  {
    id: "gestion-jd",
    title: "Gestión JD",
    eyebrow: "Gestión comercial",
    category: "Sistemas",
    description:
      "Seguimiento de clientes, agenda, alertas y documentos para organizar el trabajo diario de una agencia automotora.",
    tags: ["React", "Supabase", "PDF", "Agenda"],
    icon: "users",
    tone: "#be123c",
    live: "https://gestion-jd.vercel.app",
    github: "https://github.com/bajo3/gestion_jd",
  },
  {
    id: "jd-auto",
    title: "JD Auto",
    eyebrow: "Integración multicanal",
    category: "Automatización e IA",
    description:
      "Centro de control que unifica inventario, MercadoLibre, Facebook Marketplace y catálogo de WhatsApp para una agencia.",
    tags: ["React", "Express", "Workers", "Supabase"],
    icon: "workflow",
    tone: "#dc2626",
    github: "https://github.com/bajo3/jda-auto",
  },
  {
    id: "autos-tandil",
    title: "Autos Tandil",
    eyebrow: "Marketplace automotor",
    category: "Sistemas",
    description:
      "Marketplace de autos en consignación con catálogo público, fichas de unidades, subastas, analítica y panel administrador.",
    tags: ["React", "Supabase", "Analytics", "Marketplace"],
    icon: "car",
    tone: "#0f766e",
    live: "https://autos-tandil.vercel.app",
    github: "https://github.com/bajo3/Autos-Tandil",
  },
  {
    id: "dolphin",
    title: "BYD Dolphin Mini",
    eyebrow: "Experiencia de producto",
    category: "Webs",
    description:
      "Micrositio inmersivo para presentar un vehículo eléctrico, con narrativa visual, especificaciones y recorrido de producto.",
    tags: ["React", "Vite", "Storytelling", "Automotriz"],
    icon: "sparkles",
    tone: "#0891b2",
    live: "https://dolphin-flax-one.vercel.app",
    github: "https://github.com/bajo3/dolphin",
  },
  {
    id: "catalogo-jd",
    title: "Catálogo JD",
    eyebrow: "Catálogo conectado",
    category: "Webs",
    description:
      "Catálogo automotor sincronizado con inventario real, buscador, fichas de unidades y contacto directo por WhatsApp.",
    tags: ["Next.js", "Supabase", "Catálogo", "SEO"],
    icon: "package",
    tone: "#b91c1c",
    live: "https://catalogo-jd.vercel.app",
    github: "https://github.com/bajo3/jda-meli-catalog",
  },
  {
    id: "la-previa",
    title: "La Previa",
    eyebrow: "Catálogo mayorista",
    category: "Webs",
    description:
      "Catálogo para distribuidora con productos importados desde Excel, carrito y armado automático del pedido por WhatsApp.",
    tags: ["React", "Excel", "E-commerce", "WhatsApp"],
    icon: "shop",
    tone: "#db2777",
  },
  {
    id: "impresora-morazzo",
    title: "Etiquetas DVH",
    eyebrow: "Herramienta industrial",
    category: "Herramientas",
    description:
      "Importa planillas de producción, genera etiquetas 100 × 150 mm y produce ZPL listo para impresoras Zebra.",
    tags: ["React", "Excel", "ZPL", "Zebra"],
    icon: "printer",
    tone: "#334155",
    live: "https://impresora-morazzo.vercel.app",
    github: "https://github.com/bajo3/impresora-morazzo",
  },
  {
    id: "presupuestos-romero",
    title: "Presupuestos Romero",
    eyebrow: "Cotización comercial",
    category: "Herramientas",
    description:
      "Generador de presupuestos con clientes, ítems, cálculo de totales, persistencia y exportación profesional a PDF.",
    tags: ["React", "Supabase", "PDF", "Cotizaciones"],
    icon: "file",
    tone: "#4f46e5",
    live: "https://p-resupuestos-romero.vercel.app",
    github: "https://github.com/bajo3/PResupuestos-Romero",
  },
  {
    id: "vaxa-presu",
    title: "VAXA Presupuestos",
    eyebrow: "Operación en campo",
    category: "Herramientas",
    description:
      "Cotizador para servicios de fumigación con cálculo de ítems y generación de documentos listos para enviar al cliente.",
    tags: ["Vite", "PDF", "Servicios", "Cotizaciones"],
    icon: "file",
    tone: "#15803d",
    live: "https://vaxa-presu.vercel.app",
    github: "https://github.com/bajo3/vaxa-presu",
  },
  {
    id: "cuentas-claras",
    title: "Cuentas Claras",
    eyebrow: "Finanzas personales",
    category: "Sistemas",
    description:
      "Finanzas personales y grupales con gastos compartidos, compras en cuotas, liquidación de deudas y privacidad con RLS.",
    tags: ["React", "Supabase", "Finanzas", "RLS"],
    icon: "wallet",
    tone: "#2563eb",
    github: "https://github.com/bajo3/Cuentas-Claras",
  },
  {
    id: "foco-proyectos",
    title: "FocoProyectos",
    eyebrow: "Productividad",
    category: "Sistemas",
    description:
      "Sistema para priorizar ideas y proyectos por impacto, definir el foco semanal y convertir decisiones en tareas concretas.",
    tags: ["React", "Zustand", "Scoring", "Productividad"],
    icon: "target",
    tone: "#7c3aed",
    github: "https://github.com/bajo3/Focoproyecto",
  },
  {
    id: "facturate",
    title: "Facturate",
    eyebrow: "Administración",
    category: "Herramientas",
    description:
      "Aplicación para crear presupuestos y comprobantes comerciales, administrar clientes e imprimir documentos profesionales.",
    tags: ["Next.js", "Documentos", "Clientes", "PDF"],
    icon: "file",
    tone: "#0284c7",
  },
  {
    id: "codigos-medicos",
    title: "Códigos Médicos",
    eyebrow: "Consulta profesional",
    category: "Herramientas",
    description:
      "Buscador mobile-first de prácticas y códigos médicos, conectado a Google Sheets con favoritos y consultas recientes.",
    tags: ["React", "Google Sheets", "Búsqueda", "Mobile"],
    icon: "heart",
    tone: "#e11d48",
    live: "https://obrasocialcodigos.vercel.app",
    github: "https://github.com/bajo3/obrasocialcodigos",
  },
  {
    id: "vaxa-web",
    title: "VAXA Fumigaciones",
    eyebrow: "Web comercial",
    category: "Webs",
    description:
      "Sitio de servicios para control de plagas, limpieza de tanques y análisis de agua, optimizado para conversión y SEO local.",
    tags: ["SEO", "JavaScript", "Performance", "Conversión"],
    icon: "shield",
    tone: "#16a34a",
    live: "https://vaxa-fumigaciones.vercel.app",
    github: "https://github.com/bajo3/vaxa",
  },
  {
    id: "punto-tecnico-web",
    title: "Punto Técnico",
    eyebrow: "Web de marca",
    category: "Webs",
    description:
      "Experiencia digital para un laboratorio de microelectrónica y remanufactura, con servicios, reputación y contacto directo.",
    tags: ["Branding", "SEO local", "Responsive", "Conversión"],
    icon: "smartphone",
    tone: "#22c55e",
    live: "https://puntotecnico.vercel.app",
    github: "https://github.com/bajo3/Punto.tecnico",
  },
  {
    id: "impulso-digital",
    title: "Impulso Digital",
    eyebrow: "Landing narrativa",
    category: "Webs",
    description:
      "Landing cinematográfica para una agencia de marketing con IA, con video, storytelling de scroll y escenas interactivas.",
    tags: ["GSAP", "Motion", "Video", "Storytelling"],
    icon: "wand",
    tone: "#7c3aed",
    live: "https://impulso-digital-rouge.vercel.app",
    github: "https://github.com/bajo3/Impulso-Digital",
  },
  {
    id: "leo-gianne",
    title: "Leo & Gianne",
    eyebrow: "Invitación digital",
    category: "Webs",
    description:
      "Invitación de casamiento interactiva con identidad propia, recorrido narrativo, información del evento y confirmación.",
    tags: ["React", "Diseño editorial", "Responsive", "Eventos"],
    icon: "heart",
    tone: "#b0734a",
    live: "https://leo-gianne.vercel.app",
    github: "https://github.com/bajo3/leo-gianne",
  },
  {
    id: "autostandil-studio",
    title: "AutosTandil Studio",
    eyebrow: "Contenido automotor",
    category: "Herramientas",
    description:
      "Generador visual para crear piezas de inventario automotor con composición, datos de la unidad y exportación para redes.",
    tags: ["React", "Canvas", "Diseño", "Automotriz"],
    icon: "sparkles",
    tone: "#0f766e",
  },
  {
    id: "whatsapp-memory",
    title: "WhatsApp Memory Assistant",
    eyebrow: "Agente de memoria",
    category: "Automatización e IA",
    description:
      "Escucha y organiza conversaciones, detecta tareas y clientes calientes, transcribe audios y genera memoria contextual.",
    tags: ["Baileys", "OpenAI", "BullMQ", "pgvector"],
    icon: "message",
    tone: "#16a34a",
  },
  {
    id: "l2farm",
    title: "L2Farm Vision",
    eyebrow: "I+D visión artificial",
    category: "Automatización e IA",
    description:
      "Arquitectura experimental con captura de pantalla, OpenCV, detección YOLO, máquina de estados y salida HID por Arduino.",
    tags: ["Python", "OpenCV", "YOLO", "Arduino"],
    icon: "cpu",
    tone: "#ca8a04",
    github: "https://github.com/bajo3/l2farm_cv_arduino",
  },
  {
    id: "romero-carousel",
    title: "Romero Carousel Generator",
    eyebrow: "Contenido para redes",
    category: "Herramientas",
    description:
      "Generador de carruseles para producir placas consistentes, acelerar el trabajo de contenido y mantener una identidad visual.",
    tags: ["JavaScript", "Contenido", "Diseño", "Exportación"],
    icon: "boxes",
    tone: "#ea580c",
  },
];

const filters: Array<"Todos" | Category> = [
  "Todos",
  "Sistemas",
  "Automatización e IA",
  "Webs",
  "Herramientas",
];

function LinkButton({
  href,
  children,
  subtle = false,
}: {
  href: string;
  children: React.ReactNode;
  subtle?: boolean;
}) {
  const external = href.startsWith("http");

  return (
    <a
      href={href}
      target={external ? "_blank" : undefined}
      rel={external ? "noopener noreferrer" : undefined}
      className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-2 text-xs font-bold transition ${
        subtle
          ? "border border-border bg-white text-secondary hover:border-primary/30 hover:text-primary"
          : "bg-primary text-white hover:bg-slate-700"
      }`}
    >
      {children}
    </a>
  );
}

function ProjectVisual({ project }: { project: Project }) {
  const Icon = iconMap[project.icon];

  return (
    <div
      className="relative min-h-48 overflow-hidden border-b border-white/10 p-6 text-white"
      style={{ backgroundColor: project.tone }}
    >
      <div className="absolute -right-14 -top-16 h-48 w-48 rounded-full border border-white/15" />
      <div className="absolute -bottom-20 right-8 h-40 w-40 rounded-full bg-black/10" />
      <div className="relative flex items-start justify-between">
        <span className="grid h-11 w-11 place-items-center rounded-xl bg-white/15 backdrop-blur-sm">
          <Icon className="h-5 w-5" />
        </span>
        <span className="rounded-full border border-white/20 bg-black/10 px-2.5 py-1 text-[9px] font-bold uppercase tracking-[0.14em]">
          {project.category}
        </span>
      </div>

      {project.category === "Sistemas" ? (
        <div className="relative mt-7 grid grid-cols-[.75fr_1.25fr] gap-2">
          <div className="space-y-2">
            <span className="block h-2 w-14 rounded-full bg-white/25" />
            <span className="block h-2 w-10 rounded-full bg-white/15" />
            <span className="block h-2 w-12 rounded-full bg-white/15" />
          </div>
          <div className="grid grid-cols-3 gap-1.5">
            <span className="h-12 rounded-lg bg-white/15" />
            <span className="h-12 rounded-lg bg-white/15" />
            <span className="h-12 rounded-lg bg-white/25" />
            <span className="col-span-3 h-9 rounded-lg bg-black/10" />
          </div>
        </div>
      ) : project.category === "Automatización e IA" ? (
        <div className="relative mt-7 flex items-center gap-2">
          {[1, 2, 3].map((step) => (
            <div key={step} className="contents">
              <span className="grid h-10 w-10 place-items-center rounded-full border border-white/25 bg-white/15 text-xs font-bold">
                {step}
              </span>
              {step < 3 ? <span className="h-px flex-1 bg-white/25" /> : null}
            </div>
          ))}
        </div>
      ) : project.category === "Webs" ? (
        <div className="relative mt-8">
          <span className="block h-2 w-20 rounded-full bg-white/25" />
          <span className="mt-3 block h-6 w-4/5 rounded-md bg-white/85" />
          <span className="mt-2 block h-6 w-3/5 rounded-md bg-white/85" />
          <span className="mt-4 block h-8 w-24 rounded-lg bg-black/20" />
        </div>
      ) : (
        <div className="relative mt-7 flex items-center justify-center gap-4">
          <span className="grid h-14 w-14 place-items-center rounded-xl border border-white/20 bg-white/15">
            <FileSpreadsheet className="h-6 w-6" />
          </span>
          <ArrowUpRight className="h-5 w-5" />
          <span className="grid h-14 w-14 place-items-center rounded-xl bg-white text-slate-900">
            <Icon className="h-6 w-6" />
          </span>
        </div>
      )}
    </div>
  );
}

export default function Projects() {
  const [activeFilter, setActiveFilter] = useState<(typeof filters)[number]>("Todos");
  const featured = projects.filter((project) => project.featured);
  const filtered =
    activeFilter === "Todos"
      ? projects
      : projects.filter((project) => project.category === activeFilter);

  return (
    <section id="proyectos" className="scroll-mt-20 border-t border-border bg-white px-4 py-24 sm:px-6">
      <div className="mx-auto max-w-container">
        <div className="grid gap-8 lg:grid-cols-[1fr_auto] lg:items-end">
          <div className="max-w-3xl">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-accent">
              Portfolio verificado
            </p>
            <h2 className="mt-4 text-3xl font-bold tracking-tight text-foreground md:text-5xl">
              Del CRM a la IA. Del problema al producto.
            </h2>
            <p className="mt-5 text-lg leading-relaxed text-secondary">
              Una selección completa de sistemas, automatizaciones, herramientas y
              experiencias web construidas para operaciones reales.
            </p>
          </div>

          <div className="grid grid-cols-3 overflow-hidden rounded-2xl border border-border bg-muted">
            {[
              ["28", "proyectos"],
              ["18", "deploys"],
              ["4", "especialidades"],
            ].map(([value, label]) => (
              <div key={label} className="min-w-24 border-r border-border bg-white px-4 py-4 text-center last:border-r-0">
                <p className="text-2xl font-bold text-foreground">{value}</p>
                <p className="mt-1 text-[9px] font-bold uppercase tracking-wider text-secondary">{label}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-14 grid gap-5 lg:grid-cols-2">
          {featured.map((project) => {
            const Icon = iconMap[project.icon];
            return (
              <article
                key={project.id}
                className={`group overflow-hidden rounded-[22px] border border-border bg-background transition hover:-translate-y-1 hover:border-primary/20 hover:shadow-2xl hover:shadow-slate-900/10 ${
                  project.spotlight ? "lg:col-span-2 lg:grid lg:grid-cols-[.9fr_1.1fr]" : ""
                }`}
              >
                <ProjectVisual project={project} />
                <div className="flex min-h-64 flex-col p-6 sm:p-7">
                  <div className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.15em] text-secondary">
                    <Icon className="h-3.5 w-3.5" style={{ color: project.tone }} />
                    {project.eyebrow}
                  </div>
                  <h3 className="mt-4 text-2xl font-bold tracking-tight text-foreground">{project.title}</h3>
                  <p className="mt-3 flex-1 text-sm leading-relaxed text-secondary">{project.description}</p>
                  <div className="mt-5 flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <span key={tag} className="rounded-full border border-border bg-white px-2.5 py-1 text-[10px] font-bold text-secondary">
                        {tag}
                      </span>
                    ))}
                  </div>
                  <div className="mt-6 flex flex-wrap gap-2">
                    {project.live ? (
                      <LinkButton href={project.live}>
                        Ver proyecto
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </LinkButton>
                    ) : null}
                    {project.github ? (
                      <LinkButton href={project.github} subtle>
                        <Github className="h-3.5 w-3.5" />
                        Código
                      </LinkButton>
                    ) : null}
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        <div className="mt-20 flex flex-col justify-between gap-5 border-t border-border pt-12 lg:flex-row lg:items-end">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-secondary">Archivo completo</p>
            <h3 className="mt-3 text-2xl font-bold text-foreground md:text-3xl">Todos los proyectos</h3>
          </div>
          <div className="flex max-w-full gap-2 overflow-x-auto pb-1" role="group" aria-label="Filtrar proyectos">
            {filters.map((filter) => (
              <button
                key={filter}
                type="button"
                onClick={() => setActiveFilter(filter)}
                aria-pressed={activeFilter === filter}
                className={`shrink-0 rounded-full px-4 py-2 text-xs font-bold transition ${
                  activeFilter === filter
                    ? "bg-primary text-white"
                    : "border border-border bg-white text-secondary hover:border-primary/30 hover:text-primary"
                }`}
              >
                {filter}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((project) => {
            const Icon = iconMap[project.icon];
            return (
              <article
                key={project.id}
                className="flex min-h-[285px] flex-col rounded-2xl border border-border bg-background p-5 transition hover:-translate-y-0.5 hover:border-primary/25 hover:bg-white hover:shadow-xl hover:shadow-slate-900/5"
              >
                <div className="flex items-start justify-between gap-4">
                  <span
                    className="grid h-10 w-10 shrink-0 place-items-center rounded-xl text-white"
                    style={{ backgroundColor: project.tone }}
                  >
                    <Icon className="h-[18px] w-[18px]" />
                  </span>
                  <span className="text-right text-[9px] font-bold uppercase tracking-[0.14em] text-secondary">
                    {project.category}
                  </span>
                </div>
                <p className="mt-5 text-[9px] font-bold uppercase tracking-[0.15em]" style={{ color: project.tone }}>
                  {project.eyebrow}
                </p>
                <h4 className="mt-2 text-lg font-bold text-foreground">{project.title}</h4>
                <p className="mt-2 flex-1 text-xs leading-relaxed text-secondary">{project.description}</p>
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {project.tags.slice(0, 3).map((tag) => (
                    <span key={tag} className="rounded-full bg-muted px-2 py-1 text-[9px] font-bold text-secondary">
                      {tag}
                    </span>
                  ))}
                </div>
                <div className="mt-5 flex items-center gap-4 border-t border-border pt-4">
                  {project.live ? (
                    <a
                      href={project.live}
                      target={project.live.startsWith("http") ? "_blank" : undefined}
                      rel={project.live.startsWith("http") ? "noopener noreferrer" : undefined}
                      className="inline-flex items-center gap-1 text-xs font-bold text-primary hover:underline"
                    >
                      Abrir
                      <ArrowUpRight className="h-3 w-3" />
                    </a>
                  ) : null}
                  {project.github ? (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-bold text-secondary hover:text-primary"
                    >
                      <Github className="h-3 w-3" />
                      GitHub
                    </a>
                  ) : null}
                  {!project.live && !project.github ? (
                    <span className="inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider text-slate-400">
                      <CircleDollarSign className="h-3 w-3" />
                      Proyecto local
                    </span>
                  ) : null}
                </div>
              </article>
            );
          })}
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-4 rounded-2xl bg-slate-950 px-6 py-6 text-white sm:flex-row">
          <div>
            <p className="font-bold">Código público y demos funcionando.</p>
            <p className="mt-1 text-xs text-slate-400">
              Podés explorar el perfil completo o hablar sobre un proyecto similar.
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <a
              href="https://github.com/bajo3"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg border border-slate-700 px-4 py-2.5 text-xs font-bold hover:bg-slate-800"
            >
              <Github className="h-4 w-4" />
              Ver GitHub
            </a>
            <a
              href="#demo"
              className="inline-flex items-center gap-2 rounded-lg bg-accent px-4 py-2.5 text-xs font-bold text-white hover:bg-red-700"
            >
              Quiero algo así
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
