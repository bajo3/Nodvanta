import { Github } from "lucide-react";
import Link from "next/link";
import BrandLogo from "./BrandLogo";

const links = [
  { href: "#demos", label: "Demos reales" },
  { href: "#soluciones", label: "Qué hacemos" },
  { href: "#proyectos", label: "Proyectos" },
  { href: "#nosotros", label: "Cómo trabajamos" },
];

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-border/80 bg-background/90 backdrop-blur-xl">
      <nav className="mx-auto flex max-w-container items-center justify-between px-4 py-3.5 sm:px-6">
        <Link
          href="#"
          aria-label="Nodvanta, inicio"
          className="rounded-lg transition-transform duration-300 hover:scale-[1.03] active:scale-100"
        >
          <BrandLogo className="h-10 w-40 sm:w-44" priority />
        </Link>

        <ul className="hidden items-center gap-7 lg:flex">
          {links.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="relative text-sm font-medium text-secondary transition-colors after:absolute after:-bottom-1.5 after:left-0 after:h-0.5 after:w-0 after:rounded-full after:bg-accent after:transition-all after:duration-300 hover:text-primary hover:after:w-full"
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
            aria-label="Perfil de GitHub de Nodvanta"
            className="hidden h-9 w-9 items-center justify-center rounded-lg border border-border bg-white text-secondary transition hover:-translate-y-0.5 hover:border-primary/25 hover:text-primary hover:shadow-sm active:translate-y-0 sm:flex"
          >
            <Github className="h-4 w-4" />
          </a>
          <a
            href="https://wa.me/542494621182?text=Hola%20Felipe%2C%20vi%20la%20web%20de%20Nodvanta%20y%20quiero%20hacerte%20una%20consulta."
            target="_blank"
            rel="noopener noreferrer"
            className="shine rounded-lg bg-accent px-4 py-2.5 text-sm font-bold text-white shadow-sm shadow-red-900/10 transition hover:-translate-y-0.5 hover:bg-red-700 hover:shadow-md hover:shadow-red-900/20 active:translate-y-0"
          >
            WhatsApp
          </a>
        </div>
      </nav>
    </header>
  );
}
