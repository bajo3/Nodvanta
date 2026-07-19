export default function Hero() {
  return (
    <section className="relative overflow-hidden border-b border-border bg-[#f8fafc]">
      <div className="pointer-events-none absolute inset-0 hero-grid opacity-50" />
      <div className="relative mx-auto grid max-w-container items-center gap-14 px-6 py-20 md:py-28 lg:grid-cols-[1.05fr_.95fr]">
        <div>
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-border bg-white px-3 py-1.5 text-xs font-bold uppercase tracking-[0.14em] text-secondary shadow-sm">
            <span className="h-2 w-2 rounded-full bg-accent" />
            Sistemas · automatización · IA
          </div>
          <h1 className="max-w-4xl text-4xl font-bold leading-[1.05] tracking-[-0.045em] text-foreground sm:text-5xl md:text-6xl">
            Construimos software que ordena negocios y mueve trabajo real.
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-secondary md:text-xl">
            Nodvanta transforma procesos desordenados en CRM, herramientas,
            automatizaciones y experiencias digitales hechas alrededor de cada operación.
          </p>

          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <a
              href="#soluciones"
              className="inline-flex items-center justify-center rounded-lg bg-accent px-6 py-3.5 text-base font-bold text-white shadow-lg shadow-red-900/10 transition hover:-translate-y-0.5 hover:bg-red-700"
            >
              Explorar lo que hacemos
            </a>
            <a
              href="#proyectos"
              className="inline-flex items-center justify-center rounded-lg border border-border bg-white px-6 py-3.5 text-base font-bold text-primary transition hover:border-primary/30 hover:bg-muted"
            >
              Ver los 28 proyectos
            </a>
          </div>
          <p className="mt-4 text-sm text-secondary">
            Productos propios · Casos reales · Código público
          </p>

          <div className="mt-8 grid max-w-xl grid-cols-3 gap-px overflow-hidden rounded-xl border border-border bg-border">
            {[
              ["28", "proyectos"],
              ["18", "en producción"],
              ["20+", "repos públicos"],
            ].map(([value, label]) => (
              <div key={label} className="bg-white px-3 py-3.5">
                <p className="text-lg font-bold text-foreground">{value}</p>
                <p className="mt-0.5 text-[9px] font-bold uppercase tracking-wider text-secondary">{label}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="relative hidden min-h-[430px] lg:block" aria-hidden="true">
          <div className="absolute left-10 top-0 w-[430px] rotate-2 rounded-2xl border border-slate-700 bg-slate-950 p-4 shadow-2xl">
            <div className="mb-5 flex items-center justify-between">
              <div>
                <p className="text-[10px] uppercase tracking-[0.2em] text-slate-500">Centro de acción</p>
                <p className="mt-1 text-sm font-semibold text-white">Prioridades de hoy</p>
              </div>
              <span className="rounded-full bg-red-500/15 px-2.5 py-1 text-[10px] font-bold text-red-300">3 acciones</span>
            </div>
            <div className="grid grid-cols-3 gap-2">
              {[
                ["18", "Leads activos"],
                ["7", "Seguimientos"],
                ["$42M", "Pipeline"],
              ].map(([value, label]) => (
                <div key={label} className="rounded-xl border border-slate-800 bg-slate-900 p-3">
                  <p className="text-xl font-bold text-white">{value}</p>
                  <p className="mt-1 text-[10px] text-slate-500">{label}</p>
                </div>
              ))}
            </div>
            <div className="mt-3 space-y-2">
              {[
                ["Nuevo lead", "Mariana López · Toyota Corolla", "Ahora"],
                ["Seguimiento", "Diego Martínez · Presupuesto", "11:30"],
                ["Alerta automática", "VTV por vencer · AA 123 BB", "7 días"],
              ].map(([title, detail, time], index) => (
                <div key={title} className="flex items-center gap-3 rounded-xl bg-slate-900/80 p-3">
                  <span className={`h-2.5 w-2.5 rounded-full ${index === 0 ? "bg-red-400" : index === 1 ? "bg-amber-400" : "bg-emerald-400"}`} />
                  <div className="min-w-0 flex-1">
                    <p className="text-xs font-semibold text-white">{title}</p>
                    <p className="truncate text-[10px] text-slate-500">{detail}</p>
                  </div>
                  <span className="text-[10px] text-slate-600">{time}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="absolute bottom-2 left-0 w-64 -rotate-3 rounded-2xl border border-border bg-white p-4 shadow-xl">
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
              <p className="rounded-lg bg-emerald-50 px-3 py-2 font-semibold text-emerald-700">WhatsApp preparado</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
