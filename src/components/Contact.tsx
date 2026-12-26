"use client";

import { useState } from "react";

type Status = "idle" | "loading" | "success" | "error";

type FormValues = {
  name: string;
  phone: string;
  email: string;
  service?: string;
  message?: string;
};

const fieldClass =
  "w-full border-b border-field bg-transparent py-2.5 text-base text-foreground transition-colors placeholder:text-muted focus:border-accent-ink";

const labelClass = "mb-1.5 block text-xs font-medium text-muted";

function buildWhatsAppUrl(data: FormValues) {
  const lines = [
    "Hola, quiero consultar por un turno.",
    `Nombre: ${data.name}`,
    `Teléfono: ${data.phone}`,
    `Email: ${data.email}`,
    data.service ? `Servicio: ${data.service}` : "",
    data.message?.trim() ? `Mensaje: ${data.message.trim()}` : "",
  ].filter(Boolean);
  return `https://wa.me/5492622671318?text=${encodeURIComponent(lines.join("\n"))}`;
}

export default function Contact() {
  const [status, setStatus] = useState<Status>("idle");
  const [message, setMessage] = useState("");
  const [fallbackHref, setFallbackHref] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const values = Object.fromEntries(
      new FormData(form).entries()
    ) as FormValues;
    setStatus("loading");
    setMessage("");
    setFallbackHref(null);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      const json = await res.json().catch(() => ({}));
      if (!res.ok) {
        setStatus("error");
        setMessage(
          json?.error ||
            "No pudimos enviar tu consulta. Probá de nuevo en unos minutos."
        );
        setFallbackHref(buildWhatsAppUrl(values));
        return;
      }
      setStatus("success");
      setMessage("¡Gracias! Recibimos tu consulta y te escribimos a la brevedad.");
      setFallbackHref(null);
      form.reset();
    } catch {
      setStatus("error");
      setMessage(
        "No pudimos enviar tu consulta. Revisá tu conexión o probá de nuevo."
      );
      setFallbackHref(buildWhatsAppUrl(values));
    }
  }

  return (
    <section id="contacto" className="bg-card/60 py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <h2 className="display text-4xl text-primary sm:text-5xl">
              Pedí tu turno
            </h2>
            <p className="mt-5 max-w-[44ch] text-base leading-relaxed text-muted">
              Completá el formulario y nos pondremos en contacto para coordinar
              la atención de tu caballo. También podés escribirnos por WhatsApp.
            </p>

            <div className="mt-12 border-t border-accent/70 pt-5">
              <p className="display text-xl text-primary">
                Guadalupe Pérez Fernández
              </p>
              <p className="mt-1 text-sm text-muted">
                Médica Veterinaria · M.P. 3026
              </p>
            </div>
          </div>

          <div className="lg:col-span-6 lg:col-start-7">
            <form
              onSubmit={handleSubmit}
              className="border border-border bg-background p-6 sm:p-9"
            >
              <div className="grid gap-6 sm:grid-cols-2">
                <div>
                  <label className={labelClass} htmlFor="name">
                    Nombre
                  </label>
                  <input
                    id="name"
                    name="name"
                    autoComplete="name"
                    required
                    className={fieldClass}
                  />
                </div>
                <div>
                  <label className={labelClass} htmlFor="phone">
                    Teléfono
                  </label>
                  <input
                    id="phone"
                    name="phone"
                    type="tel"
                    inputMode="tel"
                    autoComplete="tel"
                    required
                    className={fieldClass}
                  />
                </div>
              </div>

              <div className="mt-6">
                <label className={labelClass} htmlFor="email">
                  Email
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  required
                  className={fieldClass}
                />
              </div>

              <div className="relative mt-6">
                <label className={labelClass} htmlFor="service">
                  Servicio
                </label>
                <select
                  id="service"
                  name="service"
                  className={`${fieldClass} appearance-none pr-8`}
                >
                  <option value="">Seleccionar (opcional)</option>
                  <option>Evaluación odontológica</option>
                  <option>Flotado de dientes</option>
                  <option>Extracciones</option>
                  <option>Maloclusiones</option>
                  <option>Control preventivo</option>
                  <option>Otro</option>
                </select>
                <svg
                  aria-hidden="true"
                  viewBox="0 0 20 20"
                  fill="none"
                  className="pointer-events-none absolute right-1 bottom-3.5 h-4 w-4 text-muted"
                >
                  <path
                    d="M5 7.5 10 12.5 15 7.5"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>

              <div className="mt-6">
                <label className={labelClass} htmlFor="message">
                  Mensaje
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={4}
                  className={`${fieldClass} resize-none`}
                />
              </div>

              <button
                type="submit"
                disabled={status === "loading"}
                className="mt-8 flex min-h-12 w-full items-center justify-center bg-primary px-6 py-4 text-sm font-medium text-white transition-colors duration-300 hover:bg-primary-dark disabled:cursor-not-allowed disabled:opacity-60"
              >
                {status === "loading" ? "Enviando…" : "Enviar consulta"}
              </button>

              {message && (
                <div role="status" className="mt-4">
                  <p
                    className={`text-sm ${
                      status === "success" ? "text-primary" : "text-danger"
                    }`}
                  >
                    {message}
                  </p>
                  {fallbackHref && (
                    <a
                      href={fallbackHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-3 inline-flex min-h-11 items-center justify-center border border-primary px-5 text-sm font-medium text-primary transition-colors hover:bg-primary hover:text-white"
                    >
                      Abrir WhatsApp con mi consulta
                    </a>
                  )}
                </div>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
