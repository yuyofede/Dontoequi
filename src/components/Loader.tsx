"use client";

import { useEffect, useRef, useState } from "react";
import { LOGO_PATHS } from "./loaderPaths";

const ease = (v: number) => 0.5 - 0.5 * Math.cos(Math.PI * Math.min(1, Math.max(0, v)));
const clamp01 = (v: number) => Math.min(1, Math.max(0, v));

// Timeline (ms) — adaptada del ciclo "draw → fill → hold → reset" a una
// pantalla de carga: dibujo, crossfade outline→fill, hold, fade out y salida.
const DRAW_MS = 2650;
const CROSSFADE_START_MS = 3100;
const CROSSFADE_MS = 700;
const HOLD_END_MS = 5000;
const FADE_OUT_START_MS = 5000;
const FADE_OUT_MS = 600;
const CYCLE_MS = 5600;
const STAGGER_MS = [0, 180];

export default function Loader() {
  const overlayRef = useRef<HTMLDivElement | null>(null);
  const svgRef = useRef<SVGSVGElement | null>(null);
  const pathRefs = useRef<Array<SVGPathElement | null>>([]);
  const lengthsRef = useRef<number[]>([]);
  const clockRef = useRef({
    running: true,
    paused: false,
    hidden: false,
    elapsed: 0,
    done: false,
  });
  const rafRef = useRef<number>(0);
  const lastTsRef = useRef(0);
  const reducedRef = useRef(false);
  const ioRef = useRef<IntersectionObserver | null>(null);
  const [paused, setPaused] = useState(false);
  const [reduced, setReduced] = useState(false);
  const [done, setDone] = useState(false);

  useEffect(() => {
    const overlay = overlayRef.current;
    const svg = svgRef.current;
    if (!overlay || !svg) return;

    const paths = LOGO_PATHS;

    const measure = () => {
      paths.forEach((_, i) => {
        const el = pathRefs.current[i];
        if (!el) return;
        try {
          const len = el.getTotalLength();
          lengthsRef.current[i] = len;
        } catch {
          /* noop */
        }
      });
    };

    const tick = (ts: number) => {
      const clock = clockRef.current;
      const running = clock.running && !clock.paused && !clock.hidden && !clock.done;
      if (running) {
        const last = lastTsRef.current || ts;
        clock.elapsed += Math.min(64, ts - last);
      }
      lastTsRef.current = ts;

      const reducedNow = reducedRef.current;
      const t = reducedNow ? HOLD_END_MS : clock.elapsed;
      const finished = reducedNow || clock.elapsed >= CYCLE_MS;

      let fillOp = 0;
      const dashes: number[] = [];

      if (t < CROSSFADE_START_MS) {
        for (let i = 0; i < paths.length; i++) {
          const len = lengthsRef.current[i] || 0;
          const start = STAGGER_MS[i] ?? 0;
          const drawProg = clamp01((t - start) / DRAW_MS);
          dashes[i] = len * (1 - ease(drawProg));
        }
      }

      paths.forEach((p, i) => {
        const el = pathRefs.current[i];
        if (!el) return;
        if (t < CROSSFADE_START_MS) {
          el.style.fill = "none";
          el.style.stroke = p.stroke;
          el.style.strokeWidth = String(p.sw * 40);
          el.style.strokeLinecap = "round";
          el.style.strokeLinejoin = "round";
          el.style.opacity = "1";
          el.style.strokeDasharray = `${lengthsRef.current[i] || 0} ${lengthsRef.current[i] || 0}`;
          el.style.strokeDashoffset = String(dashes[i] ?? 0);
          return;
        }
        const phase =
          t < CROSSFADE_START_MS + CROSSFADE_MS
            ? clamp01((t - CROSSFADE_START_MS) / CROSSFADE_MS)
            : t < HOLD_END_MS
              ? 1
              : t < FADE_OUT_START_MS
                ? 1
                : 1 - clamp01((t - FADE_OUT_START_MS) / FADE_OUT_MS);
        el.style.fill = p.fill;
        el.style.stroke = "none";
        el.style.opacity = String(phase);
      });

      if (overlayRef.current) {
        overlayRef.current.style.opacity = String(1 - clamp01((t - FADE_OUT_START_MS) / FADE_OUT_MS));
      }

      if (finished) {
        clockRef.current.done = true;
        setDone(true);
        return;
      }

      rafRef.current = requestAnimationFrame(tick);
    };

    const start = () => {
      lastTsRef.current = 0;
      clockRef.current.elapsed = 0;
      clockRef.current.running = true;
      clockRef.current.paused = false;
      clockRef.current.hidden = false;
      clockRef.current.done = false;
      setPaused(false);
      rafRef.current = requestAnimationFrame(tick);
    };

    const onVisibility = () => {
      clockRef.current.hidden = document.hidden;
    };
    const onIntersect = (entries: IntersectionObserverEntry[]) => {
      const entry = entries[0];
      clockRef.current.hidden = !entry.isIntersecting;
      if (entry.isIntersecting) lastTsRef.current = 0;
    };

    const ro = new ResizeObserver(() => measure());
    ro.observe(svg);
    const io = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        clockRef.current.hidden = !entry.isIntersecting;
        if (entry.isIntersecting) lastTsRef.current = 0;
      },
      { threshold: 0 }
    );
    ioRef.current = io;
    io.observe(overlay);

    const reducedMq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const applyReduced = () => {
      reducedRef.current = reducedMq.matches;
      setReduced(reducedMq.matches);
    };
    applyReduced();
    const onReducedMqChange = () => applyReduced();
    reducedMq.addEventListener("change", onReducedMqChange);

    const onVis = () => onVisibility();
    document.addEventListener("visibilitychange", onVis);

    start();

    return () => {
      cancelAnimationFrame(rafRef.current);
      ro.disconnect();
      io.disconnect();
      reducedMq.removeEventListener("change", onReducedMqChange);
      document.removeEventListener("visibilitychange", onVis);
      clockRef.current.running = true;
      clockRef.current.paused = false;
      clockRef.current.hidden = false;
      clockRef.current.done = false;
    };
  }, []);

  if (done) return null;

  const togglePause = () => {
    const next = !paused;
    setPaused(next);
    clockRef.current.paused = next;
  };
  const replay = () => {
    clockRef.current.elapsed = 0;
    clockRef.current.paused = false;
    clockRef.current.running = true;
    setPaused(false);
  };

  return (
    <div
      ref={overlayRef}
      role="status"
      aria-live="polite"
      aria-label="DontoEqui"
      className="fixed inset-0 z-[90] block"
      style={{ background: "var(--primary-dark)", opacity: 1, transition: "opacity 600ms ease" }}
    >
      <svg
        ref={svgRef}
        viewBox="0 0 1024 765"
        width="100%"
        height="100%"
        preserveAspectRatio="xMidYMid meet"
        role="img"
        aria-label="DontoEqui"
        style={{ width: "100%", height: "100%", display: "block" }}
      >
        {LOGO_PATHS.map((p, i) => (
          <path
            key={p.key}
            ref={(el) => {
              pathRefs.current[i] = el;
            }}
            d={p.d}
            fill={p.fill}
            stroke={p.stroke}
            strokeWidth={p.sw}
            fillRule="evenodd"
            strokeLinejoin="round"
          />
        ))}
      </svg>

      <div className="absolute bottom-8 right-6 flex items-center gap-3">
        <button
          type="button"
          onClick={togglePause}
          disabled={reduced}
          className="border border-white/30 px-4 py-2 text-xs uppercase tracking-[0.18em] text-white transition-colors hover:border-white/60 disabled:cursor-not-allowed disabled:opacity-40"
        >
          {paused ? "Reanudar" : "Pausar"}
        </button>
        <button
          type="button"
          onClick={replay}
          disabled={reduced}
          className="border border-white/30 px-4 py-2 text-xs uppercase tracking-[0.18em] text-white transition-colors hover:border-white/60 disabled:cursor-not-allowed disabled:opacity-40"
        >
          Repetir
        </button>
      </div>
    </div>
  );
}
