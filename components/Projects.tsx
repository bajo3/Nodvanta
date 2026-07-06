import { ExternalLink, Car, LayoutGrid, ShoppingBag, ClipboardList, Rocket } from "lucide-react";

const projects = [
  {
    icon: Car,
    title: "CRM para agencias automotoras",
    description:
      "CRM SaaS multi-tenant a medida: stock con rentabilidad, leads, ventas con crédito y permuta, VTV y WhatsApp en un solo lugar.",
    stack: ["Next.js", "Supabase", "TypeScript"],
    href: "https://crm-autos-xzwx.vercel.app",
  },
  {
    icon: LayoutGrid,
    title: "CRM a medida para taller de aberturas",
    description:
      "Gestión de clientes, presupuestos, kanban de trabajos, monitor de taller, caja y control de obras en un solo sistema.",
    stack: ["React", "Vite", "Google Sheets"],
    href: "https://crm-morazzo-v2.vercel.app",
  },
  {
    icon: ShoppingBag,
    title: "Catálogo de productos para ecommerce",
    description:
      "Extracción y presentación de catálogo de productos para una agencia automotora, con inventario siempre actualizado.",
    stack: ["TypeScript"],
    href: "https://www.jesusdiazautomotores.com.ar/",
  },
  {
    icon: ClipboardList,
    title: "Gestión de clientes para agencia de autos",
    description:
      "Seguimiento de clientes, agenda y notificaciones para el equipo comercial de una agencia automotora.",
    stack: ["Google Sheets", "Glide"],
    href: "https://gestion-jd.vercel.app",
  },
  {
    icon: Rocket,
    title: "Landing premium para agencia de marketing",
    description:
      "Landing cinemática con scroll storytelling y efectos de animación para una agencia de marketing con IA.",
    stack: ["Vite", "GSAP", "JavaScript"],
    href: "https://impulso-digital-rouge.vercel.app",
  },
];

export default function Projects() {
  return (
    <section id="proyectos" className="border-t border-border px-6 py-24">
      <div className="mx-auto max-w-container">
        <h2 className="text-center text-3xl font-bold text-foreground md:text-4xl">
          Proyectos
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-center text-secondary">
          Casos reales que ya construimos para clientes.
        </p>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project) => (
            <a
              key={project.title}
              href={project.href}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex flex-col rounded-lg border border-border bg-background p-6 transition-colors hover:border-primary"
            >
              <project.icon className="h-8 w-8 text-accent" strokeWidth={1.75} />
              <h3 className="mt-4 text-lg font-bold text-foreground">
                {project.title}
              </h3>
              <p className="mt-2 flex-1 text-sm text-secondary">
                {project.description}
              </p>

              <div className="mt-4 flex flex-wrap gap-2">
                {project.stack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-md bg-muted px-2 py-1 text-xs font-medium text-secondary"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <span className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-primary group-hover:underline">
                Ver proyecto
                <ExternalLink className="h-4 w-4" strokeWidth={1.75} />
              </span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
