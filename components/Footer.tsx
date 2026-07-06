const footerLinks = [
  { href: "#soluciones", label: "Soluciones" },
  { href: "#proyectos", label: "Proyectos" },
  { href: "#nosotros", label: "Por qué Nodvanta" },
  { href: "#resultados", label: "Resultados" },
  { href: "#demo", label: "Contacto" },
];

export default function Footer() {
  return (
    <footer className="border-t border-border px-6 py-12">
      <div className="mx-auto flex max-w-container flex-col items-center justify-between gap-6 md:flex-row">
        <span className="text-lg font-bold text-primary">Nodvanta</span>

        <ul className="flex flex-wrap items-center justify-center gap-6">
          {footerLinks.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="text-sm text-secondary transition-colors hover:text-primary"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <p className="text-sm text-secondary">
          © {new Date().getFullYear()} Nodvanta. Todos los derechos reservados.
        </p>
      </div>
    </footer>
  );
}
