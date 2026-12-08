"use client";

import { useEffect, useRef, useState } from "react";
import { LOGO_PATHS } from "./loaderPaths";

const ease = (v: number) => 0.5 - 0.5 * Math.cos(Math.PI * Math.min(1, Math.max(0, v)));
// ease-out para la salida: baja rápido al principio y se apaga despacio,
// así el final no se siente cortado.
const easeOut = (v: number) => 1 - Math.pow(1 - Math.min(1, Math.max(0, v)), 3);
const clamp01 = (v: number) => Math.min(1, Math.max(0, v));

// Timeline (ms) — adaptada del ciclo "draw → fill → hold → reset" a una
// pantalla de carga: dibujo, crossfade outline→fill, hold, fade out y salida.
const DRAW_MS = 2650;
const CROSSFADE_START_MS = 3100;
const CROSSFADE_MS = 700;
const HOLD_END_MS = 4800;
const EXIT_START_MS = HOLD_END_MS;
const LOGO_FADE_MS = 320;
const FADE_OUT_START_MS = 5100;
const FADE_OUT_MS = 600;
const CYCLE_MS = 5700;
const STAGGER_MS = [0, 180];
// El relleno se abre desde el contorno hacia adentro con una máscara. El
// interior más profundo del logo queda a ~10,7 unidades del borde, así que un
// trazo de 24 termina de rellenarlo justo al final del crossfade.
const FILL_MASK_MAX_WIDTH = 24;

export default function Loader() {
  const overlayRef = useRef<HTMLDivElement | null>(null);
  const svgRef = useRef<SVGSVGElement | null>(null);
  const pathRefs = useRef<Array<SVGPathElement | null>>([]);
  const maskRefs = useRef<Array<SVGPathElement | null>>([]);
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

  // Avisa a la página (el H1 del hero espera esto) que el velo ya terminó,
  // así el settling arranca justo cuando se devela el contenido.
  useEffect(() => {
    if (!done) return;
    const flag = window as Window & { __dontoequiLoaderDone?: boolean };
    flag.__dontoequiLoaderDone = true;
    window.dispatchEvent(new Event("dontoequi:loader-done"));
  }, [done]);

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

      paths.forEach((p, i) => {
        const strokeEl = pathRefs.current[i];
        const maskEl = maskRefs.current[i];
        if (t < CROSSFADE_START_MS) {
          const len = lengthsRef.current[i] || 0;
          const start = STAGGER_MS[i] ?? 0;
          const drawProg = clamp01((t - start) / DRAW_MS);
          const dash = len * (1 - ease(drawProg));
          if (strokeEl) {
            strokeEl.style.fill = "none";
            strokeEl.style.stroke = p.stroke;
            strokeEl.style.strokeWidth = String(p.sw * 10);
            strokeEl.style.strokeLinecap = "round";
            strokeEl.style.strokeLinejoin = "round";
            strokeEl.style.opacity = "1";
            strokeEl.style.strokeDasharray = `${len} ${len}`;
            strokeEl.style.strokeDashoffset = String(dash);
          }
          if (maskEl) maskEl.style.strokeWidth = "0";
          return;
        }

        // El relleno no cambia de opacidad (eso dejaba un instante gris que se
        // leía como un salto). En su lugar crece desde el contorno hacia
        // adentro con una máscara: el logo se solidifica sin cambiar de tamaño,
        // grosor ni posición.
        const fillProgress =
          t < CROSSFADE_START_MS + CROSSFADE_MS
            ? ease(clamp01((t - CROSSFADE_START_MS) / CROSSFADE_MS))
            : 1;

        if (strokeEl) {
          strokeEl.style.strokeDashoffset = "0";
          strokeEl.style.strokeWidth = String(p.sw * 10);
          strokeEl.style.opacity = "1";
        }
        if (maskEl) {
          maskEl.style.strokeWidth = String(
            p.sw * 10 + fillProgress * (FILL_MASK_MAX_WIDTH - p.sw * 10)
          );
        }
      });

      if (overlayRef.current) {
        // Salida en dos tiempos: primero el logo se desvanece sobre el navy
        // (no queda flotando sobre la página) y después el velo navy se
        // disuelve con ease-out, así el final no se siente cortado.
        const logoFade = clamp01((t - EXIT_START_MS) / LOGO_FADE_MS);
        const veilFade = clamp01((t - FADE_OUT_START_MS) / FADE_OUT_MS);
        overlayRef.current.style.opacity = String(1 - easeOut(veilFade));
        if (svgRef.current) {
          svgRef.current.style.opacity = String(1 - ease(logoFade));
        }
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
      style={{ background: "var(--primary)", opacity: 1 }}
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
        <defs>
          {LOGO_PATHS.map((p, i) => (
            <mask
              key={p.key}
              id={`loader-fill-mask-${p.key}`}
              maskUnits="userSpaceOnUse"
              x="-200"
              y="-200"
              width="1424"
              height="1165"
            >
              <path
                ref={(el) => {
                  maskRefs.current[i] = el;
                }}
                d={p.d}
                fill="none"
                stroke="#fff"
                strokeWidth={0}
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </mask>
          ))}
        </defs>
        {LOGO_PATHS.map((p, i) => (
          <g key={p.key}>
            <path
              ref={(el) => {
                pathRefs.current[i] = el;
              }}
              d={p.d}
              fill="none"
              stroke={p.stroke}
              fillRule="evenodd"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d={p.d}
              fill={p.fill}
              fillRule="evenodd"
              mask={`url(#loader-fill-mask-${p.key})`}
            />
          </g>
        ))}
      </svg>
    </div>
  );
}
