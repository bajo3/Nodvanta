import Link from "next/link";

const links = [
  { href: "#soluciones", label: "Soluciones" },
  { href: "#proyectos", label: "Proyectos" },
  { href: "#nosotros", label: "Por qué Nodvanta" },
  { href: "#resultados", label: "Resultados" },
];

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/95 backdrop-blur-none">
      <nav className="mx-auto flex max-w-container items-center justify-between px-6 py-4">
        <Link href="#" className="text-lg font-bold tracking-tight text-primary">
          Nodvanta
        </Link>

        <ul className="hidden items-center gap-8 md:flex">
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

        <a
          href="#demo"
          className="cursor-pointer rounded-md bg-accent px-4 py-2 text-sm font-medium text-on-primary transition-colors hover:bg-accent/90"
        >
          Solicitar demo
        </a>
      </nav>
    </header>
  );
}
