"use client";

import { useSearchParams } from "next/navigation";
import { useState, type FormEvent } from "react";
import { site } from "@/data/site";

type Status = "idle" | "sending" | "ok" | "unavailable" | "error";
type Errors = Partial<Record<string, string>>;

export default function ContactForm() {
  const params = useSearchParams();
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<Errors>({});
  const defaultSubject = params.get("asunto") ?? "";

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());
    setStatus("sending");
    setErrors({});
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (res.ok) {
        setStatus("ok");
        form.reset();
        return;
      }
      const json = (await res.json().catch(() => ({}))) as { error?: string; errors?: Errors };
      if (json.error === "validation") {
        setErrors(json.errors ?? {});
        setStatus("idle");
      } else if (json.error === "not_configured") {
        setStatus("unavailable");
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  }

  return (
    <form className="form" onSubmit={onSubmit} noValidate id="formulario" aria-describedby="form-status">
      <div className="row">
        <div>
          <label htmlFor="c-name">Nombre</label>
          <input id="c-name" name="name" autoComplete="given-name" required aria-invalid={Boolean(errors.name)} />
          {errors.name && <p className="err">{errors.name}</p>}
        </div>
        <div>
          <label htmlFor="c-last">Apellido</label>
          <input id="c-last" name="lastName" autoComplete="family-name" />
        </div>
      </div>
      <div className="row">
        <div>
          <label htmlFor="c-email">Correo electrónico</label>
          <input
            id="c-email"
            name="email"
            type="email"
            autoComplete="email"
            required
            aria-invalid={Boolean(errors.email)}
          />
          {errors.email && <p className="err">{errors.email}</p>}
        </div>
        <div>
          <label htmlFor="c-phone">Teléfono (opcional)</label>
          <input id="c-phone" name="phone" type="tel" autoComplete="tel" aria-invalid={Boolean(errors.phone)} />
          {errors.phone && <p className="err">{errors.phone}</p>}
        </div>
      </div>
      <div>
        <label htmlFor="c-subject">Asunto</label>
        <input
          id="c-subject"
          name="subject"
          defaultValue={defaultSubject}
          required
          aria-invalid={Boolean(errors.subject)}
        />
        {errors.subject && <p className="err">{errors.subject}</p>}
      </div>
      <div>
        <label htmlFor="c-message">Tu mensaje</label>
        <textarea id="c-message" name="message" rows={5} required aria-invalid={Boolean(errors.message)} />
        {errors.message && <p className="err">{errors.message}</p>}
      </div>
      {/* Honeypot: people never see it; bots fill it in. */}
      <div className="hp" aria-hidden="true">
        <label htmlFor="c-web">No llenar</label>
        <input id="c-web" name="website" tabIndex={-1} autoComplete="off" />
      </div>
      <button className="btn primary" type="submit" disabled={status === "sending"}>
        {status === "sending" ? "Enviando…" : "Enviar mensaje"}
      </button>
      <div id="form-status" role="status">
        {status === "ok" && <p className="status ok">¡Gracias! Recibimos tu mensaje y te responderemos pronto.</p>}
        {status === "unavailable" && (
          <p className="status bad">
            El formulario no está disponible por ahora. Escríbenos por{" "}
            <a href={site.whatsapp} target="_blank" rel="noopener noreferrer">
              WhatsApp
            </a>
            .
          </p>
        )}
        {status === "error" && (
          <p className="status bad">
            No pudimos enviar tu mensaje. Inténtalo de nuevo o escríbenos por{" "}
            <a href={site.whatsapp} target="_blank" rel="noopener noreferrer">
              WhatsApp
            </a>
            .
          </p>
        )}
      </div>
    </form>
  );
}
