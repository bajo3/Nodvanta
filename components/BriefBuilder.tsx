"use client";

import { useState } from "react";
import { ArrowLeft, ArrowRight, Check, MessageCircle } from "lucide-react";
import { whatsappLink } from "@/lib/contact";

const questions = [
  {
    key: "rubro",
    label: "¿A qué se dedica tu negocio?",
    options: ["Agencia / concesionaria", "Salud / veterinaria", "Servicio técnico", "Industria / taller", "Comercio / distribuidora", "Servicios profesionales", "Otro"],
  },
  {
    key: "problema",
    label: "¿Qué te gustaría resolver primero?",
    options: ["Ordenar clientes y ventas", "Automatizar tareas repetidas", "Conectar WhatsApp", "Reemplazar planillas", "Sumar un agente de IA", "Tener una web que venda"],
  },
  {
    key: "equipo",
    label: "¿Cuántas personas usarían el sistema?",
    options: ["Solo yo", "2 a 5", "6 a 15", "Más de 15"],
  },
  {
    key: "urgencia",
    label: "¿Cuándo te gustaría empezar?",
    options: ["Lo antes posible", "Este mes", "En los próximos meses", "Estoy explorando"],
  },
] as const;

type Answers = Partial<Record<(typeof questions)[number]["key"], string>>;

export default function BriefBuilder() {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<Answers>({});
  const [name, setName] = useState("");
  const [detail, setDetail] = useState("");

  const total = questions.length + 1;
  const isFinal = step >= questions.length;
  const current = questions[step];

  const choose = (value: string) => {
    if (!current) return;
    setAnswers((prev) => ({ ...prev, [current.key]: value }));
    setStep((s) => s + 1);
  };

  const message = [
    `Hola Felipe, soy ${name.trim() || "[tu nombre]"}. Quiero una propuesta de Nodvanta.`,
    `• Rubro: ${answers.rubro ?? "-"}`,
    `• Prioridad: ${answers.problema ?? "-"}`,
    `• Equipo: ${answers.equipo ?? "-"}`,
    `• Inicio: ${answers.urgencia ?? "-"}`,
    detail.trim() ? `• Contexto: ${detail.trim()}` : null,
  ]
    .filter(Boolean)
    .join("\n");

  return (
    <div className="rounded-3xl border border-white/15 bg-white p-6 text-left text-foreground shadow-2xl shadow-red-950/30 sm:p-8">
      <div className="flex items-center justify-between gap-4">
        <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-secondary">
          Paso {Math.min(step + 1, total)} de {total}
        </p>
        {step > 0 ? (
          <button
            type="button"
            onClick={() => setStep((s) => s - 1)}
            className="inline-flex items-center gap-1 text-xs font-bold text-secondary transition hover:text-primary"
          >
            <ArrowLeft className="h-3.5 w-3.5" /> Volver
          </button>
        ) : null}
      </div>
      <div className="mt-3 h-1 overflow-hidden rounded-full bg-muted">
        <div
          className="h-full rounded-full bg-accent transition-all duration-500"
          style={{ width: `${((step + (isFinal ? 1 : 0)) / total) * 100}%` }}
        />
      </div>

      {!isFinal && current ? (
        <div key={current.key} className="step-in">
          <h3 className="mt-6 text-xl font-bold sm:text-2xl">{current.label}</h3>
          <div className="mt-5 grid gap-2 sm:grid-cols-2">
            {current.options.map((option) => {
              const selected = answers[current.key] === option;
              return (
                <button
                  key={option}
                  type="button"
                  onClick={() => choose(option)}
                  className={`flex items-center justify-between gap-3 rounded-xl border px-4 py-3 text-left text-sm font-bold transition hover:-translate-y-0.5 ${
                    selected
                      ? "border-accent bg-red-50 text-accent"
                      : "border-border bg-background text-foreground hover:border-accent/40"
                  }`}
                >
                  {option}
                  {selected ? <Check className="h-4 w-4 shrink-0" /> : <ArrowRight className="h-4 w-4 shrink-0 text-slate-300" />}
                </button>
              );
            })}
          </div>
        </div>
      ) : (
        <div className="step-in">
          <h3 className="mt-6 text-xl font-bold sm:text-2xl">Último paso: ¿cómo te llamás?</h3>
          <div className="mt-5 grid gap-3">
            <label className="grid gap-1.5 text-xs font-bold text-secondary">
              Nombre y empresa
              <input
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Ej: Laura, Veterinaria San Martín"
                className="rounded-xl border border-border bg-background px-4 py-3 text-sm font-medium text-foreground outline-none transition focus:border-accent"
              />
            </label>
            <label className="grid gap-1.5 text-xs font-bold text-secondary">
              Contanos en una línea qué pasa hoy (opcional)
              <textarea
                value={detail}
                onChange={(e) => setDetail(e.target.value)}
                rows={2}
                placeholder="Ej: los turnos se pisan y perdemos consultas de WhatsApp"
                className="resize-none rounded-xl border border-border bg-background px-4 py-3 text-sm font-medium text-foreground outline-none transition focus:border-accent"
              />
            </label>
          </div>
          <a
            href={whatsappLink(message)}
            target="_blank"
            rel="noopener noreferrer"
            aria-disabled={!name.trim()}
            onClick={(e) => {
              if (!name.trim()) e.preventDefault();
            }}
            className={`shine group mt-6 flex w-full items-center justify-center gap-2 rounded-xl px-6 py-3.5 text-base font-bold text-white shadow-lg transition ${
              name.trim()
                ? "bg-[#16a34a] shadow-emerald-900/20 hover:-translate-y-0.5 hover:bg-[#15803d]"
                : "cursor-not-allowed bg-slate-300 shadow-none"
            }`}
          >
            <MessageCircle className="h-5 w-5" />
            Enviar por WhatsApp
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </a>
          <p className="mt-3 text-center text-[11px] text-secondary">
            Se abre WhatsApp con tu mensaje listo. Respondemos en el día hábil.
          </p>
        </div>
      )}
    </div>
  );
}
