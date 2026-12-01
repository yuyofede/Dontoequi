import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://dontoequi.vercel.app";
  return [
    {
      url: `${base}/`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 1,
      images: [
        `${base}/odontologia-equina-en-cordoba.webp`,
        `${base}/evaluacion-odontologica-equina.webp`,
        `${base}/flotado-de-dientes-caballos.webp`,
        `${base}/extracciones-dentales-caballos.webp`,
        `${base}/maloclusiones-equinas-caballos.webp`,
        `${base}/control-preventivo-equino.webp`,
        `${base}/og-dontoequi.png`,
      ],
    },
  ];
}
