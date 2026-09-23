"use client";

import { useState } from "react";
import { Github, Menu, X } from "lucide-react";
import Link from "next/link";
import BrandLogo from "./BrandLogo";

const links = [
  { href: "#rubros", label: "Rubros" },
  { href: "#demos", label: "Demos reales" },
  { href: "#soluciones", label: "Qué hacemos" },
  { href: "#proyectos", label: "Proyectos" },
  { href: "#planes", label: "Cómo empezar" },
  { href: "#preguntas", label: "Preguntas" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-border/80 bg-background/90 backdrop-blur-xl">
      <nav className="mx-auto flex max-w-container items-center justify-between px-4 py-3.5 sm:px-6">
        <Link
          href="#"
          aria-label="Nodvanta, inicio"
          className="rounded-lg transition-transform duration-300 hover:scale-[1.03] active:scale-100"
        >
          <BrandLogo className="h-9 w-32 sm:h-10 sm:w-44" priority />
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
            href="#contacto"
            className="shine whitespace-nowrap rounded-lg bg-accent px-3 py-2.5 text-sm font-bold text-white sm:px-4 shadow-sm shadow-red-900/10 transition hover:-translate-y-0.5 hover:bg-red-700 hover:shadow-md hover:shadow-red-900/20 active:translate-y-0"
          >
            Pedir propuesta
          </a>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="menu-movil"
            aria-label={open ? "Cerrar menú" : "Abrir menú"}
            className="grid h-10 w-10 place-items-center rounded-lg border border-border bg-white text-primary lg:hidden"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      {open ? (
        <ul id="menu-movil" className="step-in border-t border-border bg-white px-4 py-3 lg:hidden">
          {links.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                onClick={() => setOpen(false)}
                className="block rounded-lg px-3 py-3 text-base font-bold text-primary transition hover:bg-muted"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      ) : null}
    </header>
  );
}
