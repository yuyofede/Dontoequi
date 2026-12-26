"use client";

import { useState } from "react";
import { ToothIcon } from "@/components/icons";

const items = [
  "Odontología equina",
  "Diagnóstico preciso",
  "Flotado de dientes",
  "Extracciones",
  "Maloclusiones",
  "Control preventivo",
  "Córdoba, Argentina",
];

export default function Marquee() {
  const [paused, setPaused] = useState(false);

  return (
    <div className="surface-dark bg-primary">
      <div className="mx-auto flex max-w-7xl items-center">
        <div className="group relative flex-1 overflow-hidden py-3.5">
          <div
            className={`animate-marquee flex w-max ${
              paused
                ? "[animation-play-state:paused]"
                : "group-hover:[animation-play-state:paused]"
            }`}
          >
            {[0, 1].map((copy) => (
              <div
                key={copy}
                className="flex shrink-0"
                aria-hidden={copy === 1}
              >
                {items.map((item) => (
                  <span
                    key={item}
                    className="flex items-center gap-8 pr-8 text-xs font-medium whitespace-nowrap text-background/90"
                  >
                    {item}
                    <ToothIcon className="h-3.5 w-3.5 shrink-0 text-accent-bright" />
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>
        <button
          type="button"
          onClick={() => setPaused((value) => !value)}
          aria-pressed={paused}
          aria-label={
            paused ? "Reanudar cinta de servicios" : "Pausar cinta de servicios"
          }
          className="shrink-0 border-l border-background/15 px-4 py-3.5 text-xs text-background/75 transition-colors hover:text-background motion-reduce:hidden"
        >
          {paused ? "Reanudar" : "Pausar"}
        </button>
      </div>
    </div>
  );
}
