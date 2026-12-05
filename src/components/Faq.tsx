const faqs = [
  {
    q: "¿Atienden en toda la Provincia de Córdoba?",
    a: "Sí. DontoEqui brinda atención en campo en toda la Provincia de Córdoba, con coordinación previa del turno por WhatsApp.",
  },
  {
    q: "¿Cada cuánto se recomienda un control odontológico?",
    a: "Lo ideal es una revisión cada 6 a 12 meses. En caballos de deporte, mayores o con antecedentes de maloclusiones, el control suele ser más frecuente.",
  },
  {
    q: "¿Qué signos indican que mi caballo necesita atención dental?",
    a: "Pérdida de peso, dificultad para masticar, babeo, mal aliento, resistencia al freno, dolor al montar o restos de comida en la boca son señales para consultar.",
  },
  {
    q: "¿Cómo pido un turno?",
    a: "Escribinos por WhatsApp al 2622671318 o completá el formulario de contacto y coordinamos la visita en tu campo.",
  },
];

export default function Faq() {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };

  return (
    <section id="preguntas" className="reveal border-b border-border py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-4">
            <h2 className="display text-4xl text-primary sm:text-5xl">
              Preguntas frecuentes
            </h2>
            <p className="mt-5 max-w-[38ch] text-base leading-relaxed text-muted">
              Lo que más nos consultan antes de coordinar la visita al campo.
            </p>
          </div>

          <div className="lg:col-span-7 lg:col-start-6">
            <div className="border-t border-border">
              {faqs.map((faq) => (
                <details key={faq.q} className="group border-b border-border">
                  <summary className="flex cursor-pointer list-none items-start justify-between gap-6 py-5 text-left [&::-webkit-details-marker]:hidden">
                    <span className="display text-xl text-primary sm:text-2xl">
                      {faq.q}
                    </span>
                    <span
                      aria-hidden="true"
                      className="mt-1 text-xl leading-none text-accent-ink transition-transform duration-300 group-open:rotate-45"
                    >
                      +
                    </span>
                  </summary>
                  <p className="max-w-[62ch] pb-6 text-sm leading-relaxed text-muted">
                    {faq.a}
                  </p>
                </details>
              ))}
            </div>
          </div>
        </div>
      </div>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
    </section>
  );
}
