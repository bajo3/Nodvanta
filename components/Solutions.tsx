import { Users, Workflow, Globe, Plug } from "lucide-react";

const solutions = [
  {
    icon: Users,
    title: "CRM",
    description:
      "Gestiona clientes, oportunidades y ventas en un solo lugar, adaptado a tu proceso comercial.",
  },
  {
    icon: Workflow,
    title: "Automatizaciones",
    description:
      "Elimina tareas repetitivas conectando tus herramientas y flujos de trabajo internos.",
  },
  {
    icon: Globe,
    title: "Webs premium",
    description:
      "Sitios institucionales y landing pages de alto rendimiento, pensados para convertir.",
  },
  {
    icon: Plug,
    title: "Integraciones",
    description:
      "Conecta tus sistemas existentes con APIs y servicios de terceros sin fricción.",
  },
];

export default function Solutions() {
  return (
    <section id="soluciones" className="bg-muted px-6 py-24">
      <div className="mx-auto max-w-container">
        <h2 className="text-center text-3xl font-bold text-foreground md:text-4xl">
          Nuestras soluciones
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-center text-secondary">
          Productos propios listos para adaptarse a tu operación.
        </p>

        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {solutions.map((solution) => (
            <div
              key={solution.title}
              className="rounded-lg border border-border bg-background p-6 transition-colors hover:border-primary"
            >
              <solution.icon className="h-8 w-8 text-accent" strokeWidth={1.75} />
              <h3 className="mt-4 text-lg font-bold text-foreground">
                {solution.title}
              </h3>
              <p className="mt-2 text-sm text-secondary">{solution.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
