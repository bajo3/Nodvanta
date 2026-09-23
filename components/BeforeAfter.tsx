"use client";

import Image from "next/image";
import { useState } from "react";
import { MoveHorizontal } from "lucide-react";

/** Comparador arrastrable entre la operación desordenada y la ordenada. */
export default function BeforeAfter() {
  const [position, setPosition] = useState(50);

  return (
    <figure className="relative mx-auto mt-14 max-w-5xl overflow-hidden rounded-[26px] border border-border bg-slate-950 shadow-2xl shadow-slate-900/15">
      <div className="relative aspect-[4/3] select-none sm:aspect-[16/9]">
        <Image
          src="/visuals/despues.webp"
          alt="Oficina ordenada con un panel de gestión claro"
          fill
          sizes="(min-width: 1024px) 1024px, 100vw"
          className="object-cover"
        />
        <div
          className="absolute inset-0"
          style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
        >
          <Image
            src="/visuals/antes.webp"
            alt="Escritorio desordenado con planillas, notas y mensajes sin responder"
            fill
            sizes="(min-width: 1024px) 1024px, 100vw"
            className="object-cover"
          />
        </div>

        <span className="absolute left-4 top-4 rounded-full bg-slate-950/80 px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.16em] text-white backdrop-blur-md">
          Antes: planillas y mensajes sueltos
        </span>
        <span className="absolute right-4 top-4 rounded-full bg-white/90 px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.16em] text-emerald-700 backdrop-blur-md">
          Después: todo en un sistema
        </span>

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 w-0.5 bg-white shadow-[0_0_20px_rgba(0,0,0,0.4)]"
          style={{ left: `${position}%` }}
        >
          <span className="absolute left-1/2 top-1/2 grid h-11 w-11 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-accent text-white shadow-xl ring-4 ring-white">
            <MoveHorizontal className="h-5 w-5" />
          </span>
        </div>

        <input
          type="range"
          min={0}
          max={100}
          value={position}
          onChange={(e) => setPosition(Number(e.target.value))}
          aria-label="Deslizá para comparar antes y después"
          className="absolute inset-0 h-full w-full cursor-ew-resize opacity-0"
        />
      </div>
      <figcaption className="bg-white px-5 py-3 text-center text-xs font-medium text-secondary">
        Deslizá para ver la diferencia entre trabajar con planillas y trabajar con un sistema conectado.
      </figcaption>
    </figure>
  );
}
