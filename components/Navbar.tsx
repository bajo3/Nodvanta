import { Github } from "lucide-react";
import Link from "next/link";

const links = [
  { href: "#soluciones", label: "Qué hacemos" },
  { href: "#demos", label: "Demos" },
  { href: "#proyectos", label: "Proyectos" },
  { href: "#nosotros", label: "Cómo trabajamos" },
];

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-border/80 bg-background/90 backdrop-blur-xl">
      <nav className="mx-auto flex max-w-container items-center justify-between px-4 py-3.5 sm:px-6">
        <Link href="#" className="flex items-center gap-2 text-lg font-bold tracking-tight text-primary">
          <span className="grid h-8 w-8 place-items-center rounded-lg bg-primary text-xs text-white">N</span>
          <span>
            nod<span className="text-accent">vanta</span>
          </span>
        </Link>

        <ul className="hidden items-center gap-7 lg:flex">
          {links.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="text-sm font-medium text-secondary transition-colors hover:text-primary"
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
            className="hidden h-9 w-9 items-center justify-center rounded-lg border border-border bg-white text-secondary transition hover:border-primary/25 hover:text-primary sm:flex"
          >
            <Github className="h-4 w-4" />
          </a>
          <a
            href="#demo"
            className="rounded-lg bg-accent px-4 py-2.5 text-sm font-bold text-white transition-colors hover:bg-red-700"
          >
            Hablemos
          </a>
        </div>
      </nav>
    </header>
  );
}
