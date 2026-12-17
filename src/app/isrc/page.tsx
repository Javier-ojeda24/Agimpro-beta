import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/PageHero";

export const metadata: Metadata = {
  title: "Código ISRC: agencia oficial en Guatemala",
  description:
    "AGINPRO es la única agencia ISRC designada para Guatemala. Solicita tu prefijo y aprende cómo asignar el código a cada grabación.",
  alternates: { canonical: "/isrc" },
};

export default function IsrcPage() {
  return (
    <main>
      <PageHero
        eyebrow="International Standard Recording Code"
        title={
          <>
            Cada grabación, <em>con su código.</em>
          </>
        }
        lead="AGINPRO es la única agencia de ISRC designada para Guatemala. Se debe solicitar un prefijo ISRC (o código de primer registrante), específico para cada titular de derechos de grabación."
      >
        <Link className="btn primary" href="/contacto?asunto=Solicitud%20de%20prefijo%20ISRC#formulario">
          Solicitar mi prefijo ISRC <span aria-hidden="true">→</span>
        </Link>
      </PageHero>

      <section className="block">
        <div className="wrap">
          <span className="eyebrow">Por qué importa</span>
          <h2>¿Por qué son importantes los códigos ISRC?</h2>
          <div className="prose">
            <p>
              Las sociedades de gestión colectiva se basan en el registro del repertorio para asignar los ingresos que
              recaudan de emisoras de radio, cable, TV y lugares abiertos al público cuando usan fonogramas.
            </p>
            <p>
              Muchos servicios en línea requieren un código ISRC para identificar de forma única un fonograma y
              gestionar todos sus datos. Usarlo garantiza la funcionalidad entre los informes de uso de repertorio de
              distintos servicios y evita confusiones entre fonogramas con nombres similares o entre versiones de una
              misma grabación.
            </p>
          </div>

          <h3 style={{ marginTop: 44 }}>Así se lee un código ISRC</h3>
          <p className="prose">Cada código es único y tiene 12 caracteres, divididos en tres elementos. Ejemplo: AA6Q7 · 20 · 00047.</p>
          <div className="isrc-code">
            <div>
              <b>AA6Q7</b>
              <span>
                <strong>Código de prefijo:</strong> dos caracteres emitidos por la agencia (GT para Guatemala) seguidos
                de tres alfanuméricos que identifican al titular.
              </span>
            </div>
            <div>
              <b>20</b>
              <span>
                <strong>Año de referencia:</strong> los dos últimos dígitos del año en que se asigna el ISRC.
              </span>
            </div>
            <div>
              <b>00047</b>
              <span>
                <strong>Código de designación:</strong> cinco dígitos que elige el titular y no se repiten en el mismo
                año.
              </span>
            </div>
          </div>
        </div>
      </section>

      <section className="block alt-bg">
        <div className="wrap">
          <span className="eyebrow">Cuándo asignarlo</span>
          <h2>Todo fonograma nuevo o modificado necesita su ISRC</h2>
          <div className="prose">
            <p>Los fonogramas se consideran diferentes según el contenido grabado. Por ejemplo:</p>
            <ol>
              <li>Diferentes versiones.</li>
              <li>Diferentes mezclas o ediciones.</li>
              <li>Una nueva mezcla de sonido envolvente a partir de distintos tallos grabados.</li>
              <li>Restauración de grabaciones históricas que implican aportes creativos.</li>
              <li>Material promocional.</li>
              <li>Podcasts, entrevistas de radio, audiolibros y grabaciones de vida silvestre.</li>
            </ol>
          </div>
          <div className="cta" style={{ marginTop: 28 }}>
            <Link className="btn primary" href="/contacto?asunto=Ayuda%20con%20mi%20c%C3%B3digo%20ISRC#formulario">
              ¿Necesitas ayuda? Contáctanos
            </Link>
            <Link className="btn ghost" href="/hazte-socio">
              Hazte socio
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
