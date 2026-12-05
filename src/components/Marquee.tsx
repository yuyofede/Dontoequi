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
  return (
    <div className="overflow-hidden bg-primary py-3.5">
      <div className="animate-marquee flex w-max">
        {[0, 1].map((copy) => (
          <div key={copy} className="flex shrink-0" aria-hidden={copy === 1}>
            {items.map((item) => (
              <span
                key={item}
                className="flex items-center gap-8 pr-8 text-[11px] font-medium whitespace-nowrap text-background uppercase tracking-[0.28em]"
              >
                {item}
                <ToothIcon className="h-3.5 w-3.5 shrink-0 text-white" />
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
