import { sendContact, validateContact } from "@/lib/contact";

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: "invalid_json" }, { status: 400 });
  }

  const result = validateContact(body);
  if (!result.ok) return Response.json({ error: "validation", errors: result.errors }, { status: 400 });
  if (result.spam) return Response.json({ ok: true });

  const sent = await sendContact(result.data);
  if (sent === "sent") return Response.json({ ok: true });
  if (sent === "not_configured") return Response.json({ error: "not_configured" }, { status: 503 });
  return Response.json({ error: "delivery_failed" }, { status: 502 });
}
