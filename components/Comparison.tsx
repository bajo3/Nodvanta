import { Check, Minus, X } from "lucide-react";
import Reveal from "./Reveal";

type Mark = "yes" | "partial" | "no";

const rows: { label: string; sheets: Mark; saas: Mark; nodvanta: Mark }[] = [
  { label: "Se adapta a tu forma de trabajar", sheets: "partial", saas: "no", nodvanta: "yes" },
  { label: "WhatsApp y tus canales conectados", sheets: "no", saas: "partial", nodvanta: "yes" },
  { label: "Automatiza tareas repetidas", sheets: "no", saas: "partial", nodvanta: "yes" },
  { label: "Un solo lugar para todo el equipo", sheets: "no", saas: "yes", nodvanta: "yes" },
  { label: "Usuarios, roles y datos protegidos", sheets: "no", saas: "yes", nodvanta: "yes" },
  { label: "Agentes de IA sobre tus propios datos", sheets: "no", saas: "no", nodvanta: "yes" },
  { label: "Crece con módulos a medida", sheets: "partial", saas: "no", nodvanta: "yes" },
  { label: "Acompañamiento de quien lo construyó", sheets: "no", saas: "no", nodvanta: "yes" },
];

function Cell({ mark, highlight = false }: { mark: Mark; highlight?: boolean }) {
  if (mark === "yes")
    return (
      <span
        className={`mx-auto grid h-7 w-7 place-items-center rounded-full ${
          highlight ? "bg-accent text-white" : "bg-emerald-50 text-emerald-600"
        }`}
        aria-label="Sí"
      >
        <Check className="h-4 w-4" />
      </span>
    );
  if (mark === "partial")
    return (
      <span className="mx-auto grid h-7 w-7 place-items-center rounded-full bg-amber-50 text-amber-600" aria-label="Parcial">
        <Minus className="h-4 w-4" />
      </span>
    );
  return (
    <span className="mx-auto grid h-7 w-7 place-items-center rounded-full bg-muted text-slate-400" aria-label="No">
      <X className="h-4 w-4" />
    </span>
  );
}

export default function Comparison() {
  return (
    <section id="comparativa" className="scroll-mt-20 border-t border-border bg-white px-4 py-24 sm:px-6">
      <div className="mx-auto max-w-5xl">
        <Reveal className="mx-auto max-w-3xl text-center">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-accent">Por qué a medida</p>
          <h2 className="mt-4 text-3xl font-bold tracking-tight text-foreground md:text-5xl">
            Ni planillas eternas, ni un software que te obliga a cambiar.
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-secondary">
            Un sistema propio se adapta a tu operación, conecta lo que ya usás y
            sigue creciendo con tu negocio.
          </p>
        </Reveal>

        <Reveal className="mt-12">
          <div className="overflow-x-auto rounded-2xl border border-border">
            <table className="w-full min-w-[560px] border-collapse text-sm">
              <thead>
                <tr className="bg-background">
                  <th scope="col" className="px-5 py-4 text-left text-xs font-bold uppercase tracking-[0.12em] text-secondary">
                    Qué necesitás
                  </th>
                  <th scope="col" className="w-28 px-3 py-4 text-center text-xs font-bold text-secondary sm:w-36">
                    Planillas y WhatsApp
                  </th>
                  <th scope="col" className="w-28 px-3 py-4 text-center text-xs font-bold text-secondary sm:w-36">
                    Software enlatado
                  </th>
                  <th scope="col" className="w-28 bg-accent px-3 py-4 text-center text-xs font-bold text-white sm:w-36">
                    Nodvanta
                  </th>
                </tr>
              </thead>
              <tbody>
                {rows.map((row) => (
                  <tr key={row.label} className="border-t border-border">
                    <th scope="row" className="px-5 py-3.5 text-left font-medium text-foreground">
                      {row.label}
                    </th>
                    <td className="px-3 py-3.5"><Cell mark={row.sheets} /></td>
                    <td className="px-3 py-3.5"><Cell mark={row.saas} /></td>
                    <td className="bg-red-50/60 px-3 py-3.5"><Cell mark={row.nodvanta} highlight /></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
