import { InstagramIcon, WhatsAppIcon } from "@/components/icons";

const whatsapp =
  "https://wa.me/5492622671318?text=Hola%2C%20quiero%20consultar%20por%20un%20turno";
const instagram = "https://www.instagram.com/dontoequi";

const links = [
  { label: "Servicios", href: "#servicios" },
  { label: "Nosotros", href: "#nosotros" },
  { label: "Preguntas", href: "#preguntas" },
  { label: "Contacto", href: "#contacto" },
];

export default function Footer() {
  return (
    <footer className="surface-dark bg-primary-dark text-background">
      <div className="h-px w-full bg-accent/60" />

      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:grid-cols-2 sm:px-6 lg:grid-cols-12 lg:px-8">
        <div className="lg:col-span-5">
          <p className="display text-2xl">DontoEqui</p>
          <p className="mt-3 max-w-[38ch] text-sm leading-relaxed text-background/70">
            Odontología equina con atención en campo en toda la Provincia de
            Córdoba.
          </p>
        </div>

        <div className="lg:col-span-3">
          <p className="text-xs font-medium text-accent-bright">
            Consultas y turnos
          </p>
          <ul className="mt-3 space-y-1 text-sm">
            <li>
              <a
                href={whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center gap-2 text-background transition-colors hover:text-accent-bright"
              >
                <WhatsAppIcon className="h-4 w-4 shrink-0 text-whatsapp" />
                2622671318
              </a>
            </li>
            <li className="text-background/70">Atención en campo</li>
            <li className="text-background/70">Toda la Provincia de Córdoba</li>
          </ul>
        </div>

        <div className="lg:col-span-2">
          <p className="text-xs font-medium text-accent-bright">
            Seguinos
          </p>
          <a
            href={instagram}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-3 inline-flex min-h-11 items-center gap-2 text-sm text-background transition-colors hover:text-accent-bright"
          >
            <InstagramIcon className="h-4 w-4 shrink-0 text-accent-bright" />
            DontoEqui
          </a>
        </div>

        <nav className="lg:col-span-2" aria-label="Navegación del pie">
          <p className="text-xs font-medium text-accent-bright">
            Navegación
          </p>
          <ul className="mt-2 text-sm">
            {links.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="inline-flex min-h-11 items-center text-background/70 transition-colors hover:text-background"
                >
                  <span className="link-underline">{link.label}</span>
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>

      <div className="border-t border-background/10">
        <div className="mx-auto flex max-w-7xl flex-col gap-2 px-4 py-5 text-xs text-background/60 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
          <p>© 2026 DontoEqui. Córdoba, Argentina.</p>
          <a
            href="#inicio"
            className="inline-flex min-h-11 items-center self-start sm:self-auto"
          >
            <span className="link-underline">Volver arriba</span>
          </a>
        </div>
      </div>
    </footer>
  );
}
