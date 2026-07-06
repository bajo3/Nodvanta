export default function CtaFinal() {
  return (
    <section id="demo" className="bg-primary px-6 py-24">
      <div className="mx-auto max-w-container text-center">
        <h2 className="text-3xl font-bold text-on-primary md:text-4xl">
          ¿Listo para escalar con el software correcto?
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-on-primary/80 md:text-lg">
          Agenda una demo y te mostramos cómo Nodvanta se adapta a tu operación.
        </p>

        <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <a
            href="mailto:contacto@nodvanta.com"
            className="cursor-pointer rounded-md bg-accent px-6 py-3 text-base font-medium text-on-primary transition-colors hover:bg-accent/90"
          >
            Solicitar demo
          </a>
          <a
            href="mailto:contacto@nodvanta.com"
            className="cursor-pointer text-base font-medium text-on-primary/90 underline-offset-4 transition-colors hover:underline"
          >
            contacto@nodvanta.com
          </a>
        </div>
      </div>
    </section>
  );
}
