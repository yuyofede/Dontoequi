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
  return (
    <div className="relative overflow-hidden border-y border-border bg-primary py-4 text-white">
      <div className="flex w-max animate-marquee gap-10 pr-10">
        {[...items, ...items].map((item, i) => (
          <span key={i} className="flex items-center gap-10 text-sm font-medium uppercase tracking-[0.2em]">
            <span>{item}</span>
            <svg
              viewBox="0 0 24 24"
              fill="currentColor"
              aria-hidden="true"
              className="h-4 w-4 shrink-0 text-accent"
            >
              <path d="M12 2.5c-2 0-2.7 1-4.3 1C5.9 3.5 4.4 4.4 4.4 6.6c0 1.7.5 3.1 1 4.7.4 1.2.6 2.5.8 3.8.2 1.4.4 2.8.8 4 .2.7.5 1.4 1.2 1.4.8 0 1-1.1 1.2-2 .2-1 .4-2 1.1-2.6.3-.3.7-.3 1 0 .7.6.9 1.6 1.1 2.6.2.9.4 2 1.2 2 .7 0 1-.7 1.2-1.4.4-1.2.6-2.6.8-4 .2-1.3.4-2.6.8-3.8.5-1.6 1-3 1-4.7 0-2.2-1.5-3.1-3.3-3.1-1.6 0-2.3-1-4.3-1Z" />
            </svg>
          </span>
        ))}
      </div>
    </div>
  );
}