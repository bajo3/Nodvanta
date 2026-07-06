import { Zap, HeartHandshake, Layers } from "lucide-react";

const values = [
  {
    icon: Zap,
    title: "Implementación rápida",
    description:
      "De la reunión inicial al primer resultado en semanas, no en meses.",
  },
  {
    icon: HeartHandshake,
    title: "Soporte cercano",
    description:
      "Un equipo que responde y acompaña, no un ticket perdido en una cola.",
  },
  {
    icon: Layers,
    title: "Stack moderno",
    description:
      "Arquitectura pensada para escalar junto a tu empresa, sin deuda técnica.",
  },
];

export default function Narrative() {
  return (
    <section id="nosotros" className="px-6 py-24">
      <div className="mx-auto max-w-container">
        <h2 className="text-center text-3xl font-bold text-foreground md:text-4xl">
          Por qué Nodvanta
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-center text-secondary">
          No vendemos software genérico: construimos las herramientas que tu
          negocio realmente necesita.
        </p>

        <div className="mt-12 grid grid-cols-1 gap-10 md:grid-cols-3">
          {values.map((value) => (
            <div key={value.title} className="text-center">
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-md bg-muted">
                <value.icon className="h-6 w-6 text-primary" strokeWidth={1.75} />
              </div>
              <h3 className="mt-4 text-lg font-bold text-foreground">
                {value.title}
              </h3>
              <p className="mt-2 text-sm text-secondary">{value.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
