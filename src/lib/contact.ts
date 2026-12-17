export type ContactInput = {
  name: string;
  lastName: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
};

export type ValidationResult =
  | { ok: true; spam: boolean; data: ContactInput }
  | { ok: false; errors: Partial<Record<keyof ContactInput, string>> };

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function text(value: unknown, max: number): string {
  return typeof value === "string" ? value.trim().slice(0, max) : "";
}

/**
 * Validates the contact form. A filled honeypot field (`website`) marks the message as spam:
 * the caller answers "ok" without sending anything, so bots learn nothing.
 */
export function validateContact(raw: unknown): ValidationResult {
  const body = (raw && typeof raw === "object" ? raw : {}) as Record<string, unknown>;
  const data: ContactInput = {
    name: text(body.name, 80),
    lastName: text(body.lastName, 80),
    email: text(body.email, 120),
    phone: text(body.phone, 30),
    subject: text(body.subject, 160),
    message: text(body.message, 4000),
  };
  const errors: Partial<Record<keyof ContactInput, string>> = {};
  if (data.name.length < 2) errors.name = "Escribe tu nombre.";
  if (!EMAIL.test(data.email)) errors.email = "Escribe un correo válido.";
  if (data.phone && !/^[0-9+()\-\s]{6,30}$/.test(data.phone)) errors.phone = "Revisa tu teléfono.";
  if (data.subject.length < 3) errors.subject = "Escribe el asunto.";
  if (data.message.length < 10) errors.message = "Cuéntanos un poco más (mínimo 10 caracteres).";
  if (Object.keys(errors).length) return { ok: false, errors };
  return { ok: true, spam: text(body.website, 200).length > 0, data };
}

export type SendResult = "sent" | "not_configured" | "failed";

/**
 * Delivers the message through the Contact Form 7 REST endpoint of the WordPress that AGINPRO
 * already uses for e-mail. Configure CF7_FEEDBACK_URL, for example
 * https://admin.aginpro.org/wp-json/contact-form-7/v1/contact-forms/<id>/feedback
 * The field names below must match the form in WordPress (override with CF7_FIELD_NAMES as JSON).
 */
export async function sendContact(
  data: ContactInput,
  env: { url?: string; fieldNames?: string } = {
    url: process.env.CF7_FEEDBACK_URL,
    fieldNames: process.env.CF7_FIELD_NAMES,
  },
  fetcher: typeof fetch = fetch,
): Promise<SendResult> {
  if (!env.url) return "not_configured";
  const names = {
    name: "your-name",
    lastName: "your-lastname",
    email: "your-email",
    phone: "your-phone",
    subject: "your-subject",
    message: "your-message",
    ...(env.fieldNames ? (JSON.parse(env.fieldNames) as Partial<Record<keyof ContactInput, string>>) : {}),
  };
  const form = new FormData();
  for (const key of Object.keys(names) as (keyof ContactInput)[]) form.append(names[key], data[key]);
  try {
    const res = await fetcher(env.url, { method: "POST", body: form });
    if (!res.ok) return "failed";
    const json = (await res.json()) as { status?: string };
    return json.status === "mail_sent" ? "sent" : "failed";
  } catch {
    return "failed";
  }
}
