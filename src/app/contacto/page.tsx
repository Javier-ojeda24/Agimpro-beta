import type { Metadata } from "next";
import { Suspense } from "react";
import PageHero from "@/components/PageHero";
import ContactForm from "@/components/ContactForm";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: "Contacto",
  description:
    "Escríbenos por WhatsApp, visítanos en la Zona 15 de la Ciudad de Guatemala o déjanos tu mensaje. Te atendemos con gusto.",
  alternates: { canonical: "/contacto" },
};

export default function ContactoPage() {
  return (
    <main>
      <PageHero
        eyebrow="Información y contacto"
        title={
          <>
            ¿Tienes alguna duda? <em>Contáctanos.</em>
          </>
        }
        lead="Puedes escribirnos por WhatsApp, visitarnos en nuestras oficinas o dejar tu mensaje. Será un gusto atenderte."
      />

      <section className="block">
        <div className="wrap contact-grid">
          <div>
            <div className="info">
              <div className="k">Visítanos</div>
              <h3>Oficinas AGINPRO</h3>
              <p>{site.address}.</p>
              <p style={{ marginTop: 14 }}>
                <a className="btn ghost sm" href={site.maps} target="_blank" rel="noopener noreferrer">
                  Cómo llegar
                </a>
              </p>
            </div>
            <div className="info" style={{ marginTop: 18 }}>
              <div className="k">WhatsApp</div>
              <h3>Chatea con nosotros</h3>
              <p>La forma más rápida de resolver tu duda sobre licencias, socios o códigos ISRC.</p>
              <p style={{ marginTop: 14 }}>
                <a className="btn primary sm" href={site.whatsapp} target="_blank" rel="noopener noreferrer">
                  Abrir WhatsApp
                </a>
              </p>
            </div>
          </div>
          <div>
            <h2 style={{ marginTop: 0 }}>¿Prefieres dejar tu mensaje?</h2>
            <Suspense fallback={null}>
              <ContactForm />
            </Suspense>
          </div>
        </div>
      </section>
    </main>
  );
}
