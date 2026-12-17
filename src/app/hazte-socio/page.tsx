import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/PageHero";

export const metadata: Metadata = {
  title: "Hazte socio: productores de fonogramas y sellos",
  description:
    "Asóciate a AGINPRO como productor de fonogramas, sello discográfico o mandatario y cobra por el uso de tu música grabada en Guatemala y en el mundo.",
  alternates: { canonical: "/hazte-socio" },
};

export default function HazteSocioPage() {
  return (
    <main>
      <PageHero
        eyebrow="Para productores y sellos"
        title={
          <>
            Hazte socio y <em>cobra por tu música.</em>
          </>
        }
        lead="Los que invierten su talento, tiempo y dinero en grabar música merecen ser remunerados cuando su música se usa. AGINPRO licencia y recauda por ti."
      >
        <Link className="btn primary" href="/contacto?asunto=Quiero%20asociarme%20a%20AGINPRO#formulario">
          Contáctanos para asociarte <span aria-hidden="true">→</span>
        </Link>
      </PageHero>

      <section className="block">
        <div className="wrap">
          <div className="prose">
            <p>
              AGINPRO representa a productores de fonogramas titulares de derechos de grabación asociados a la entidad
              y, mediante un convenio interinstitucional, a Musicartes, la asociación que representa y administra los
              derechos conexos de intérpretes y ejecutantes de miles de artistas. En su nombre otorgamos licencias y
              recaudamos derechos por una variedad de usos de música grabada en el territorio guatemalteco.
            </p>
            <p>
              También ofrecemos un servicio internacional que ayuda a los miembros a maximizar sus derechos a escala
              global: a través de una red de acuerdos con sociedades de gestión colectiva de otros países, cobramos
              cuando tu música grabada se reproduce en todo el mundo.
            </p>
          </div>

          <div className="grid3">
            <div className="info">
              <div className="k">En Guatemala</div>
              <h3>Licencias y recaudación</h3>
              <p>Otorgamos licencias y cobramos los derechos por el uso de música grabada en el territorio nacional.</p>
            </div>
            <div className="info">
              <div className="k">En el mundo</div>
              <h3>Acuerdos de reciprocidad</h3>
              <p>Cobramos tus derechos cuando tu música se reproduce en otros países, mediante sociedades homólogas.</p>
            </div>
            <div className="info">
              <div className="k">Sin fines de lucro</div>
              <h3>Reparto justo</h3>
              <p>
                Tras deducir los costos operativos autorizados y auditados por los asociados, los derechos se
                distribuyen a sellos e intérpretes según el uso de su repertorio.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="block alt-bg">
        <div className="wrap">
          <span className="eyebrow">¿Quién puede asociarse?</span>
          <h2>Si posees los derechos de música grabada</h2>
          <div className="prose">
            <p>
              Un productor fonográfico, ya sea titular original, sello discográfico, productor ejecutivo, mandatario o
              representante nacional. En términos generales, cualquier persona o empresa que posea de forma exclusiva
              los derechos de música grabada puede asociarse a AGINPRO como titular o mandatario de derechos de
              grabación.
            </p>
            <p>Para que tus derechos se cobren internacionalmente, debes asociarte y cumplir los requisitos de AGINPRO.</p>
          </div>
          <div className="cta" style={{ marginTop: 28 }}>
            <Link className="btn primary" href="/contacto?asunto=Requisitos%20para%20asociarme#formulario">
              Conocer los requisitos <span aria-hidden="true">→</span>
            </Link>
            <Link className="btn ghost" href="/isrc">
              Solicitar código ISRC
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
