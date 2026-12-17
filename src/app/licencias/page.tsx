import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import LicenseFinder from "@/components/LicenseFinder";

export const metadata: Metadata = {
  title: "Licencias de música grabada para tu negocio",
  description:
    "Consulta la tarifa de tu licencia de comunicación pública de fonogramas en Guatemala: bares, restaurantes, hoteles, gimnasios, radios, eventos y más.",
  alternates: { canonical: "/licencias" },
};

export default function LicenciasPage() {
  return (
    <main>
      <PageHero
        eyebrow="Licencias de comunicación pública"
        title={
          <>
            Usa música <em>con licencia.</em>
          </>
        }
        lead="Si tu radio, bar, restaurante, hotel, gimnasio o evento comunica música grabada al público, necesitas la autorización de los titulares. AGINPRO te la da en un solo trámite, junto con Musicartes."
      />

      <section className="block">
        <div className="wrap">
          <div className="sec-h" style={{ marginBottom: 36 }}>
            <span className="eyebrow">Encuentra tu licencia</span>
            <h2>Elige tu actividad y mira tu tarifa</h2>
          </div>
          <LicenseFinder />
        </div>
      </section>

      <section className="block alt-bg">
        <div className="wrap">
          <span className="eyebrow">Antes de usar la música</span>
          <h2>Qué cubre la licencia</h2>
          <div className="prose">
            <p>
              La música grabada de nuestros asociados está protegida por propiedad intelectual. Si deseas usarla en tu
              radio, TV, servicios en línea o negocio, incluso para ambientar a tus empleados y clientes, necesitas la
              autorización de productores, intérpretes y ejecutantes.
            </p>
            <p>
              Con una sola licencia, como ventanilla única de productores de fonogramas y artistas gracias al convenio
              con Musicartes, ahorras el tiempo de contactar a cada titular por cada canción. Debes adquirir tu
              licencia antes de utilizar la música.
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}
