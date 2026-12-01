import { InstagramIcon, WhatsAppIcon } from "@/components/icons";

const whatsapp = "https://wa.me/5492622671318?text=Hola%2C%20quiero%20consultar%20por%20un%20turno";
const instagram = "https://www.instagram.com/dontoequi";

export default function Footer() {
  return (
    <footer className="border-t border-border bg-card/60">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-12 sm:grid-cols-2 sm:px-6 lg:grid-cols-4 lg:px-8">
        <div className="sm:col-span-2">
          <p className="text-base font-semibold tracking-tight">
            Guadalupe Pérez Fernández
          </p>
          <p className="text-sm text-muted">Médica Veterinaria · M.P. 3026</p>
          <p className="mt-4 max-w-sm text-sm text-muted">
            Odontología equina con atención en campo en toda la Provincia de
            Córdoba.
          </p>
        </div>

        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">
            Consultas y turnos
          </p>
          <ul className="mt-4 space-y-2 text-sm text-muted">
            <li>
              <a
                href={whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 transition-colors hover:text-primary"
              >
                <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#25D366]/10 text-[#25D366]">
                  <WhatsAppIcon className="h-4 w-4" />
                </span>
                WhatsApp: 2622671318
              </a>
            </li>
            <li>Atención en campo · Provincia de Córdoba</li>
          </ul>
        </div>

        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">
            Seguinos
          </p>
          <ul className="mt-4 space-y-2 text-sm text-muted">
            <li>
              <a
                href={instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 transition-colors hover:text-primary"
              >
                <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-[#f58529] via-[#dd2a7b] to-[#8134af] text-white">
                  <InstagramIcon className="h-4 w-4" />
                </span>
                Ig DontoEqui
              </a>
            </li>
            <li>Odontología Equina</li>
          </ul>
        </div>
      </div>

      <div className="border-t border-border">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-4 py-6 text-sm text-muted sm:flex-row sm:px-6 lg:px-8">
          <p>© 2026 DontoEqui. Córdoba, Argentina.</p>
          <div className="flex gap-6">
            <a href="#servicios" className="transition-colors hover:text-primary">
              Servicios
            </a>
            <a href="#nosotros" className="transition-colors hover:text-primary">
              Nosotros
            </a>
            <a href="#contacto" className="transition-colors hover:text-primary">
              Contacto
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
