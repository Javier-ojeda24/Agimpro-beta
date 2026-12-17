import Link from "next/link";

export default function Hero() {
  return (
    <section className="hero" aria-labelledby="h1">
      <div className="wrap grid">
        <div>
          <span className="eyebrow rv">Centro de licenciamiento de música grabada</span>
          <h1 id="h1" className="rv">
            Tu negocio suena mejor <em>con licencia.</em>
          </h1>
          <p className="lead rv">
            Una sola licencia autoriza la música de los sellos y artistas asociados a AGINPRO y Musicartes. Un solo
            trámite, una sola ventanilla.
          </p>
          <div className="cta rv">
            <Link className="btn primary" href="/licencias">
              Adquiere tu licencia <span aria-hidden="true">→</span>
            </Link>
            <Link className="btn ghost" href="/hazte-socio">
              Hazte socio
            </Link>
          </div>
          <p className="alt rv">
            ¿Eres productor o sello? <Link href="/hazte-socio">Conoce cómo asociarte</Link> ·{" "}
            <Link href="/isrc">Solicita tu código ISRC</Link>
          </p>
          <div className="trust rv">
            <div>
              <b>Desde 2004</b>en Guatemala
            </div>
            <div>
              <b>Musicartes</b>convenio con artistas
            </div>
            <div>
              <b>IFPI</b>convenio internacional
            </div>
          </div>
        </div>

        <div className="stage">
          <div className="scene" aria-hidden="true">
            <div className="sleeve" />
            <div className="disc">
              <div className="spin" />
              <div className="label">
                <svg viewBox="0 0 100 100">
                  <rect x="18" y="6" width="20" height="74" rx="10" fill="#0b0e22" transform="rotate(22 28 43)" />
                  <path d="M62 94 L78 56 L94 94 Z" fill="#fff" stroke="#fff" strokeWidth="10" strokeLinejoin="round" />
                </svg>
              </div>
            </div>
            <div className="chip c1">
              <i />
              Radios y TV
            </div>
            <div className="chip c2">
              <i />
              Bares y restaurantes
            </div>
            <div className="chip c3">
              <i />
              Hoteles y gimnasios
            </div>
            <div className="chip c4">
              <i />
              Eventos y comercios
            </div>
          </div>
        </div>
      </div>
      <div className="scrollcue" aria-hidden="true">
        Descubre<span />
      </div>
    </section>
  );
}
