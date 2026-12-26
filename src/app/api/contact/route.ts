import { NextResponse } from "next/server";

type Payload = {
  name?: unknown;
  email?: unknown;
  phone?: unknown;
  service?: unknown;
  message?: unknown;
};

const clean = (value: unknown) =>
  typeof value === "string" ? value.trim() : "";

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as Payload | null;
    const name = clean(body?.name);
    const email = clean(body?.email);
    const phone = clean(body?.phone);
    const service = clean(body?.service);
    const message = clean(body?.message);

    if (!name || !email || !phone) {
      return NextResponse.json(
        { error: "Completá los campos obligatorios." },
        { status: 400 }
      );
    }

    const apiKey = process.env.RESEND_API_KEY;
    const to = process.env.CONTACT_TO_EMAIL;
    const from =
      process.env.CONTACT_FROM_EMAIL || "DontoEqui <onboarding@resend.dev>";

    // Hasta configurar el email, el formulario no puede confirmar un envío:
    // devuelve un error honesto y el cliente ofrece continuar por WhatsApp.
    if (!apiKey || !to) {
      return NextResponse.json(
        {
          error:
            "El envío por formulario todavía no está configurado. Podés mandarnos los mismos datos por WhatsApp.",
          code: "not_configured",
        },
        { status: 503 }
      );
    }

    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from,
        to: [to],
        reply_to: email,
        subject: `Consulta de ${name}${service ? ` (${service})` : ""}`,
        text: [
          `Nombre: ${name}`,
          `Teléfono: ${phone}`,
          `Email: ${email}`,
          `Servicio: ${service || "No especificado"}`,
          "",
          message || "(Sin mensaje)",
        ].join("\n"),
      }),
    });

    if (!res.ok) {
      console.error("Resend error:", res.status, await res.text());
      return NextResponse.json(
        {
          error:
            "No pudimos enviar tu consulta. Probá de nuevo en unos minutos.",
        },
        { status: 502 }
      );
    }

    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("Contact error:", error);
    return NextResponse.json(
      { error: "No se pudo procesar la solicitud." },
      { status: 500 }
    );
  }
}
