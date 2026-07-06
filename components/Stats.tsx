const stats = [
  { value: "+40", label: "proyectos entregados" },
  { value: "98%", label: "clientes que renuevan" },
  { value: "-30%", label: "tiempo operativo promedio" },
  { value: "24/7", label: "monitoreo de integraciones" },
];

export default function Stats() {
  return (
    <section id="resultados" className="bg-muted px-6 py-24">
      <div className="mx-auto max-w-container">
        <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
          {stats.map((stat) => (
            <div key={stat.label} className="text-center">
              <p className="text-3xl font-bold text-primary md:text-4xl">
                {stat.value}
              </p>
              <p className="mt-2 text-sm text-secondary">{stat.label}</p>
            </div>
          ))}
        </div>

        <blockquote className="mx-auto mt-16 max-w-2xl text-center">
          <p className="text-xl font-medium text-foreground">
            &ldquo;Nodvanta reorganizó nuestro proceso comercial completo en menos
            de un mes. Hoy no podríamos operar sin su CRM.&rdquo;
          </p>
          <footer className="mt-4 text-sm text-secondary">
            Cliente Nodvanta — Operaciones
          </footer>
        </blockquote>
      </div>
    </section>
  );
}
