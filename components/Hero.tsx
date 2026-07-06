export default function Hero() {
  return (
    <section className="mx-auto max-w-container px-6 py-24 text-center md:py-32">
      <p className="mb-4 text-sm font-medium uppercase tracking-wide text-accent">
        Software a medida para empresas
      </p>
      <h1 className="mx-auto max-w-3xl text-4xl font-bold leading-tight text-foreground md:text-6xl">
        Soluciones de software que escalan tu negocio
      </h1>
      <p className="mx-auto mt-6 max-w-2xl text-lg text-secondary md:text-xl">
        CRM, automatizaciones, webs premium e integraciones diseñadas para que tu
        operación crezca sin fricción.
      </p>

      <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
        <a
          href="#demo"
          className="cursor-pointer rounded-md bg-accent px-6 py-3 text-base font-medium text-on-primary transition-colors hover:bg-accent/90"
        >
          Solicitar demo
        </a>
        <a
          href="#soluciones"
          className="cursor-pointer rounded-md border border-border px-6 py-3 text-base font-medium text-primary transition-colors hover:bg-muted"
        >
          Ver soluciones
        </a>
      </div>
    </section>
  );
}
