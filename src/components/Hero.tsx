"use client";

import { useEffect, useState } from "react";
import NextImage from "next/image";

// El hero arranca debajo del loader a pantalla completa, así que el settling
// no puede empezar al montar: quedaría oculto detrás del velo. El loader avisa
// con este evento cuando termina y recién ahí caen las líneas del H1.
const LOADER_DONE_EVENT = "dontoequi:loader-done";
// Respaldo: si el evento no llega, el encabezado no puede quedar escondido.
const SETTLE_FALLBACK_MS = 7000;

// Líneas del encabezado: cada una entra en su propia máscara para que el
// settling caiga línea por línea (stagger 150 ms).
const HEADING_LINES = [
  { text: "Odontología" },
  { text: "equina para" },
  { text: "caballos en", className: "verso-line-mid" },
  { text: "Córdoba.", className: "text-accent-display" },
];
const STAGGER_MS = 150;

export default function Hero() {
  const [settled, setSettled] = useState(false);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    const settle = () => setSettled(true);

    if (reduce.matches) {
      settle();
      return;
    }

    const flag = window as Window & { __dontoequiLoaderDone?: boolean };
    if (flag.__dontoequiLoaderDone) {
      settle();
      return;
    }

    const timer = window.setTimeout(settle, SETTLE_FALLBACK_MS);
    const onLoaderDone = () => {
      window.clearTimeout(timer);
      settle();
    };

    window.addEventListener(LOADER_DONE_EVENT, onLoaderDone);
    return () => {
      window.removeEventListener(LOADER_DONE_EVENT, onLoaderDone);
      window.clearTimeout(timer);
    };
  }, []);

  return (
    <section id="inicio" className="border-b border-border">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 py-14 md:grid-cols-12 md:gap-16 lg:py-24">
          <div className="md:col-span-7">
            <h1
              aria-label="Odontología equina para caballos en Córdoba."
              className={`hero-h1 display text-[clamp(2.6rem,5.4vw,4.75rem)] text-primary${
                settled ? " is-settled" : ""
              }`}
            >
              {HEADING_LINES.map((line, i) => (
                <span key={line.text} className="verso-line">
                  <span
                    className={line.className}
                    style={{ animationDelay: `${i * STAGGER_MS}ms` }}
                  >
                    {line.text}
                  </span>
                </span>
              ))}
            </h1>
            <hr className="mt-7 w-16 border-0 border-t border-accent/50" />
            <p className="hero-rise hero-delay-2 mt-6 max-w-[54ch] text-lg leading-relaxed text-muted">
              Evaluación, flotado de dientes, extracciones y control preventivo
              con atención en campo en toda la Provincia de Córdoba.
            </p>

            <div className="hero-rise hero-delay-3 mt-9 flex flex-col gap-4 sm:flex-row sm:items-center">
              <a
                href="#contacto"
                className="group inline-flex items-center justify-center gap-3 bg-primary px-7 py-4 text-sm font-medium text-white transition-colors duration-300 hover:bg-primary-dark"
              >
                Solicitar turno
                <span
                  aria-hidden="true"
                  className="text-accent-bright transition-transform duration-300 group-hover:translate-x-1"
                >
                  ↗
                </span>
              </a>
              <a
                href="#servicios"
                className="link-underline inline-flex items-center justify-center gap-2 px-1 py-2 text-sm font-medium text-primary"
              >
                Ver servicios
                <span aria-hidden="true">→</span>
              </a>
            </div>
          </div>

          <div className="md:col-span-5">
            <div className="hero-frame relative aspect-[4/3] w-full overflow-hidden border border-border bg-card">
              <NextImage
                src="/evaluacion-odontologica-equina.webp"
                alt="Odontología equina en Córdoba: atención a caballos en campo - DontoEqui"
                fill
                preload
                quality={90}
                sizes="(min-width: 768px) 40vw, 100vw"
                className="object-cover object-center"
              />
            </div>
            <p className="mt-3 flex items-center gap-3 text-[10px] uppercase tracking-[0.24em] text-muted">
              <span aria-hidden="true" className="h-1 w-1 rounded-full bg-accent" />
              Evaluación y flotado en campo
            </p>
          </div>

          <dl className="hero-rise hero-delay-4 grid gap-5 border-t border-border pt-6 sm:grid-cols-3 md:col-span-7">
            <div>
              <dt className="text-[10px] uppercase tracking-[0.28em] text-accent-ink">
                Modalidad
              </dt>
              <dd className="mt-2 text-sm text-foreground">Atención en campo</dd>
            </div>
            <div>
              <dt className="text-[10px] uppercase tracking-[0.28em] text-accent-ink">
                Cobertura
              </dt>
              <dd className="mt-2 text-sm text-foreground">Toda la Provincia de Córdoba</dd>
            </div>
            <div>
              <dt className="text-[10px] uppercase tracking-[0.28em] text-accent-ink">
                Turnos
              </dt>
              <dd className="mt-2 text-sm text-foreground">Por WhatsApp</dd>
            </div>
          </dl>
        </div>
      </div>
    </section>
  );
}
