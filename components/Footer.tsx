import { Github, Mail, MessageCircle } from "lucide-react";
import BrandLogo from "./BrandLogo";

const footerLinks = [
  { href: "#soluciones", label: "Qué hacemos" },
  { href: "#demos", label: "Demos" },
  { href: "#proyectos", label: "27 proyectos" },
  { href: "#nosotros", label: "Cómo trabajamos" },
  { href: "#planes", label: "Cómo empezar" },
  { href: "#preguntas", label: "Preguntas" },
  { href: "#contacto", label: "Contacto" },
];

export default function Footer() {
  return (
    <footer className="border-t border-border bg-white px-6 py-10">
      <div className="mx-auto max-w-container">
        <div className="flex flex-col items-center justify-between gap-7 md:flex-row">
          <div>
            <BrandLogo className="h-12 w-48" />
            <p className="mt-2 text-xs font-medium text-secondary">
              Conectamos procesos. Creamos ventaja.
            </p>
            <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs font-medium">
              <a
                href="https://wa.me/542494621182?text=Hola%20Felipe%2C%20quiero%20hacerte%20una%20consulta."
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-secondary transition-colors hover:text-accent"
              >
                <MessageCircle className="h-3.5 w-3.5" />
                +54 249 462 1182
              </a>
              <a
                href="mailto:nodvanta@gmail.com"
                className="inline-flex items-center gap-1.5 text-secondary transition-colors hover:text-accent"
              >
                <Mail className="h-3.5 w-3.5" />
                nodvanta@gmail.com
              </a>
            </div>
          </div>

          <ul className="flex flex-wrap items-center justify-center gap-x-6 gap-y-3">
            {footerLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="text-xs font-medium text-secondary transition-colors hover:text-primary"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-2">
            <a
              href="https://github.com/bajo3"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="grid h-9 w-9 place-items-center rounded-lg border border-border text-secondary transition hover:border-primary/25 hover:text-primary"
            >
              <Github className="h-4 w-4" />
            </a>
            <a
              href="mailto:nodvanta@gmail.com"
              aria-label="Enviar email"
              className="grid h-9 w-9 place-items-center rounded-lg border border-border text-secondary transition hover:border-primary/25 hover:text-primary"
            >
              <Mail className="h-4 w-4" />
            </a>
          </div>
        </div>

        <div className="mt-8 flex flex-col items-center justify-between gap-2 border-t border-border pt-5 text-[10px] text-secondary sm:flex-row">
          <p>© {new Date().getFullYear()} Nodvanta</p>
          <p>27 proyectos · 17 deploys verificados · Buenos Aires, Argentina</p>
        </div>
      </div>
    </footer>
  );
}
