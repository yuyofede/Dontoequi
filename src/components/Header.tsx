"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

const nav = [
  { label: "Inicio", href: "#inicio" },
  { label: "Servicios", href: "#servicios" },
  { label: "Nosotros", href: "#nosotros" },
  { label: "Preguntas", href: "#preguntas" },
  { label: "Contacto", href: "#contacto" },
];

export default function Header() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previous;
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-white/10 bg-logo-navy">
        <div className="mx-auto flex h-20 max-w-7xl items-center justify-between gap-6 px-4 sm:px-6 lg:px-8">
          <Link href="#inicio" className="flex items-center gap-3">
            <img
              src="/logo-dontoequi.svg"
              alt="DontoEqui — odontología equina en Córdoba"
              width={1024}
              height={765}
              className="h-16 w-auto"
            />
          </Link>

          <nav className="hidden items-center gap-8 md:flex">
            {nav.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="link-underline text-sm text-white/75 transition-colors hover:text-white"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <a
              href="#contacto"
              className="hidden items-center gap-2 bg-accent-bright px-5 py-3 text-sm font-medium text-primary transition-colors duration-300 hover:bg-white md:inline-flex"
            >
              Pedir turno
              <span aria-hidden="true" className="text-primary">
                ↗
              </span>
            </a>
            <button
              type="button"
              onClick={() => setOpen(true)}
              aria-label="Abrir menú"
              aria-expanded={open}
              className="flex items-center gap-2.5 border border-accent-bright/70 bg-transparent px-3 h-11 text-[10px] font-semibold uppercase tracking-[0.2em] text-accent-bright transition-colors duration-300 hover:border-accent-bright md:hidden"
            >
              Menú
              <span className="relative flex w-3.5 flex-col justify-center">
                <span className="block h-px w-3.5 bg-accent-bright" />
                <span className="block h-px w-3.5 bg-accent-bright" />
              </span>
            </button>
          </div>
        </div>
      </header>

      <div
        className={`fixed inset-0 z-50 bg-logo-navy text-background transition-[opacity,visibility] duration-500 md:hidden ${
          open ? "visible opacity-100" : "invisible opacity-0"
        }`}
        aria-hidden={!open}
      >
        <div className="flex h-20 items-center justify-between border-b border-background/15 px-4">
          <img
            src="/logo-dontoequi.svg"
            alt="DontoEqui — odontología equina en Córdoba"
            width={1024}
            height={765}
            className="h-14 w-auto"
          />
          <button
            type="button"
            onClick={() => setOpen(false)}
            aria-label="Cerrar menú"
            className="flex h-11 w-11 items-center justify-center border border-background/25 text-2xl leading-none text-accent-bright"
          >
            ×
          </button>
        </div>

        <nav className="flex flex-col px-4 pt-6">
          {nav.map((item, i) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setOpen(false)}
              style={{ transitionDelay: `${open ? 120 + i * 55 : 0}ms` }}
              className={`display border-b border-background/12 py-4 text-3xl transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                open ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"
              }`}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="px-4 pt-8">
          <a
            href="#contacto"
            onClick={() => setOpen(false)}
            className="flex w-full items-center justify-between bg-accent px-5 py-4 text-sm font-semibold uppercase tracking-[0.18em] text-primary-dark"
          >
            Pedir turno
            <span aria-hidden="true">↗</span>
          </a>
          <div className="mt-6 space-y-2 text-sm text-background/70">
            <p>
              <a
                className="link-underline text-background"
                href="https://wa.me/5492622671318?text=Hola%2C%20quiero%20consultar%20por%20un%20turno"
                target="_blank"
                rel="noopener noreferrer"
              >
                WhatsApp 2622671318
              </a>
            </p>
            <p>Atención en campo · Toda la Provincia de Córdoba</p>
          </div>
        </div>
      </div>
    </>
  );
}
