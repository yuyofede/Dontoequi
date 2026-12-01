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
    <section id="preguntas" className="py-24 lg:py-32 reveal">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <span className="text-sm font-semibold text-primary uppercase tracking-wider">
          Preguntas frecuentes
        </span>
        <h2 className="mt-3 text-3xl sm:text-4xl font-bold tracking-tight">
          Odontología equina en Córdoba: tus dudas
        </h2>
        <div className="mt-10 divide-y divide-border rounded-3xl border border-border bg-card">
          {faqs.map((f) => (
            <details key={f.q} className="group px-6 py-5">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-base font-semibold [&::-webkit-details-marker]:hidden">
                {f.q}
                <span className="text-accent transition-transform duration-300 group-open:rotate-45">
                  +
                </span>
              </summary>
              <p className="mt-3 text-sm text-muted">{f.a}</p>
            </details>
          ))}
        </div>
      </div>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
    </section>
  );
}
