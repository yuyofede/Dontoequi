"use client";

import { useEffect, useRef, useState } from "react";

export default function Verso() {
  const ref = useRef<HTMLElement | null>(null);
  const [settled, setSettled] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setSettled(true);
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setSettled(true);
          io.disconnect();
        }
      },
      { threshold: 0.25 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <section
      ref={ref}
      id="verso"
      aria-labelledby="verso-heading"
      className={`versos relative overflow-hidden bg-background py-24 md:py-40 ${settled ? "is-settled" : ""}`}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <h2
          id="verso-heading"
          className="display text-primary text-[5.5rem] leading-[0.98] text-balance sm:text-[7rem] md:text-[8.5rem] lg:text-[10rem]"
        >
          <span className="verso-line block">
            <span style={{ animationDelay: "0ms" }}>Odontología</span>
          </span>
          <span className="verso-line block">
            <span className="text-accent-display verso-line-mid" style={{ animationDelay: "150ms" }}>
              <em>Córdoba</em>
            </span>
          </span>
          <span className="verso-line block">
            <span style={{ animationDelay: "300ms" }}>en campo</span>
          </span>
        </h2>
        <hr className="mt-16 w-24 border-t border-accent/60 md:mt-24" />
      </div>
    </section>
  );
}
