"use client";

import { useEffect, useState } from "react";
import { MessageCircle } from "lucide-react";
import { whatsappLink } from "@/lib/contact";

/**
 * Botón de WhatsApp siempre a mano: aparece después del hero y se oculta
 * cuando el formulario de contacto ya está en pantalla.
 */
export default function FloatingCta() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const contact = document.getElementById("contacto");
    let contactInView = false;

    const update = () => setVisible(window.scrollY > 600 && !contactInView);

    const observer = contact
      ? new IntersectionObserver(([entry]) => {
          contactInView = entry.isIntersecting;
          update();
        })
      : null;
    if (contact && observer) observer.observe(contact);

    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => {
      window.removeEventListener("scroll", update);
      observer?.disconnect();
    };
  }, []);

  return (
    <a
      href={whatsappLink("Hola Felipe, vi la web de Nodvanta y quiero hacerte una consulta.")}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Escribir por WhatsApp"
      tabIndex={visible ? 0 : -1}
      className={`fixed bottom-5 right-5 z-50 inline-flex items-center gap-2 rounded-full bg-[#16a34a] px-4 py-3.5 text-sm font-bold text-white shadow-xl shadow-emerald-950/25 transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#15803d] ${
        visible ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-4 opacity-0"
      }`}
    >
      <MessageCircle className="h-5 w-5" />
      <span className="hidden sm:inline">¿Hablamos?</span>
    </a>
  );
}
