const features = [
  {
    title: "Equipo especializado",
    desc: "Veterinarios con experiencia en odontología equina.",
  },
  {
    title: "Atención personalizada",
    desc: "Tratamos a cada caballo como único, con seguimiento continuo.",
  },
  {
    title: "Diagnóstico preciso",
    desc: "Equipamiento actualizado para evaluaciones detalladas.",
  },
  {
    title: "Prevención",
    desc: "Controles periódicos para evitar complicaciones futuras.",
  },
];

export default function About() {
  return (
    <section
      id="nosotros"
      className="reveal bg-primary py-24 text-background lg:py-32"
    >
      <div className="mx-auto grid max-w-7xl gap-14 px-4 sm:px-6 lg:grid-cols-12 lg:gap-16 lg:px-8">
        <div className="lg:col-span-6">
          <h2 className="display text-4xl sm:text-5xl">
            Especialistas en odontología equina en{" "}
            <span className="text-accent-bright">Córdoba</span>
          </h2>
          <p className="mt-6 max-w-[54ch] text-base leading-relaxed text-background/80">
            En DontoEqui nos dedicamos exclusivamente a la salud dental de los
            caballos en la Provincia de Córdoba. Creemos en el diagnóstico
            temprano y el tratamiento preventivo para evitar complicaciones.
          </p>
          <p className="mt-4 max-w-[54ch] text-base leading-relaxed text-background/80">
            Nuestro compromiso es brindar una atención cercana, transparente y
            profesional, acompañándote en el cuidado de tu caballo.
          </p>

          <div className="mt-8 border-t border-background/20 pt-6">
            <p className="text-[10px] uppercase tracking-[0.28em] text-accent-bright">
              Trayectoria
            </p>
            <p className="mt-3 max-w-[54ch] text-base leading-relaxed text-background/80">
              Guadalupe Pérez Fernández se recibió de médica veterinaria en la
              Universidad Nacional de Villa María en 2009. Entre 2010 y 2024
              trabajó como veterinaria en el Ejército Argentino; hoy atiende
              odontología equina a campo en toda la Provincia de Córdoba.
            </p>
          </div>
        </div>

        <div className="lg:col-span-5 lg:col-start-8">
          <ul>
            {features.map((feature) => (
              <li
                key={feature.title}
                className="border-t border-background/20 py-5 first:border-t-0 first:pt-0"
              >
                <h3 className="display text-xl">{feature.title}</h3>
                <p className="mt-1 max-w-[46ch] text-sm leading-relaxed text-background/70">
                  {feature.desc}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
