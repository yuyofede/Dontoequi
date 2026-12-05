"use client";

import { useState } from "react";

type Status = "idle" | "loading" | "success" | "error";

const fieldClass =
  "w-full border-b border-border bg-transparent py-2.5 text-base text-foreground outline-none transition-colors placeholder:text-muted/60 focus:border-accent";

const labelClass =
  "block text-[10px] uppercase tracking-[0.24em] text-muted mb-1";

export default function Contact() {
  const [status, setStatus] = useState<Status>("idle");
  const [message, setMessage] = useState("");

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());
    setStatus("loading");
    setMessage("");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const json = await res.json();
      if (!res.ok) throw new Error(json?.error || "Error al enviar");
      setStatus("success");
      setMessage("¡Gracias! Te contactaremos a la brevedad.");
      form.reset();
    } catch (err) {
      setStatus("error");
      setMessage(err instanceof Error ? err.message : "Ocurrió un error.");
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
                  <input id="name" name="name" required className={fieldClass} />
                </div>
                <div>
                  <label className={labelClass} htmlFor="phone">
                    Teléfono
                  </label>
                  <input
                    id="phone"
                    name="phone"
                    type="tel"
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
                  required
                  className={fieldClass}
                />
              </div>

              <div className="mt-6">
                <label className={labelClass} htmlFor="service">
                  Servicio
                </label>
                <select
                  id="service"
                  name="service"
                  className={`${fieldClass} appearance-none`}
                >
                  <option value="">Seleccionar (opcional)</option>
                  <option>Evaluación odontológica</option>
                  <option>Flotado de dientes</option>
                  <option>Extracciones</option>
                  <option>Maloclusiones</option>
                  <option>Control preventivo</option>
                  <option>Otro</option>
                </select>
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
                className="mt-8 flex w-full items-center justify-between bg-primary px-6 py-4 text-sm font-medium text-white transition-colors duration-300 hover:bg-primary-dark disabled:opacity-60"
              >
                {status === "loading" ? "Enviando..." : "Enviar consulta"}
                <span aria-hidden="true" className="text-accent-bright">
                  ↗
                </span>
              </button>

              {message && (
                <p
                  role="status"
                  className={`mt-4 text-sm ${
                    status === "success" ? "text-primary" : "text-red-700"
                  }`}
                >
                  {message}
                </p>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
