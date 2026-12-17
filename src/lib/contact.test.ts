import { describe, expect, it, vi } from "vitest";
import { sendContact, validateContact } from "./contact";

const valid = {
  name: "Ana",
  lastName: "López",
  email: "ana@example.com",
  phone: "+502 5555 1234",
  subject: "Licencia para mi restaurante",
  message: "Quiero saber cómo obtener la licencia.",
};

type Call = [string, { body: FormData }];

function mailSent() {
  return vi.fn(async () => new Response(JSON.stringify({ status: "mail_sent" }), { status: 200 }));
}

describe("validateContact", () => {
  it("accepts a complete message", () => {
    expect(validateContact(valid)).toEqual({ ok: true, spam: false, data: valid });
  });

  it("reports every invalid field", () => {
    const r = validateContact({ name: "", email: "nope", phone: "abc", subject: "", message: "hola" });
    expect(r.ok).toBe(false);
    if (!r.ok) expect(Object.keys(r.errors).sort()).toEqual(["email", "message", "name", "phone", "subject"]);
  });

  it("flags a filled honeypot as spam", () => {
    const r = validateContact({ ...valid, website: "http://spam.example" });
    expect(r.ok && r.spam).toBe(true);
  });

  it("trims and caps long values", () => {
    const r = validateContact({ ...valid, name: "  Ana  ", message: "x".repeat(9000) });
    expect(r.ok && r.data.name).toBe("Ana");
    expect(r.ok && r.data.message.length).toBe(4000);
  });
});

describe("sendContact", () => {
  it("reports not_configured without an endpoint", async () => {
    expect(await sendContact(valid, {})).toBe("not_configured");
  });

  it("posts the fields and reports sent on mail_sent", async () => {
    const fetcher = mailSent();
    const r = await sendContact(valid, { url: "https://wp.example/feedback" }, fetcher as unknown as typeof fetch);
    expect(r).toBe("sent");
    const body = (fetcher.mock.calls[0] as unknown as Call)[1].body;
    expect(body.get("your-name")).toBe("Ana");
    expect(body.get("your-email")).toBe("ana@example.com");
  });

  it("uses custom field names", async () => {
    const fetcher = mailSent();
    await sendContact(
      valid,
      { url: "https://wp.example/feedback", fieldNames: JSON.stringify({ name: "nombre" }) },
      fetcher as unknown as typeof fetch,
    );
    const body = (fetcher.mock.calls[0] as unknown as Call)[1].body;
    expect(body.get("nombre")).toBe("Ana");
  });

  it("reports failed on invalid statuses and network errors", async () => {
    const bad = vi.fn(async () => new Response(JSON.stringify({ status: "validation_failed" }), { status: 200 }));
    expect(await sendContact(valid, { url: "https://x" }, bad as unknown as typeof fetch)).toBe("failed");
    const boom = vi.fn(async () => {
      throw new Error("network");
    });
    expect(await sendContact(valid, { url: "https://x" }, boom as unknown as typeof fetch)).toBe("failed");
  });
});
