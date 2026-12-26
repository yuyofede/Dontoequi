import { WhatsAppIcon } from "@/components/icons";

export default function WhatsAppButton() {
  return (
    <a
      href="https://wa.me/5492622671318?text=Hola%2C%20quiero%20consultar%20por%20un%20turno"
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Contactar por WhatsApp"
      className="fixed bottom-6 right-6 z-50 flex h-14 w-14 items-center justify-center rounded-full border border-accent/60 bg-primary text-white shadow-lg transition-colors duration-300 hover:border-accent-bright"
    >
      <WhatsAppIcon className="h-7 w-7 text-whatsapp" />
    </a>
  );
}
