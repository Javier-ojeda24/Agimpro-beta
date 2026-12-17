import Link from "next/link";

const PATHS = [
  {
    id: "licencia",
    cls: "lic",
    href: "/licencias",
    n: "01",
    tag: "Para negocios y medios",
    title: "Adquiere tu licencia",
    text: "Usa música grabada legalmente en tu radio, bar, hotel, gimnasio o evento. Consulta el tarifario y cotiza.",
    go: "Ver licencias",
  },
  {
    id: "socio",
    cls: "soc",
    href: "/hazte-socio",
    n: "02",
    tag: "Para productores y sellos",
    title: "Hazte socio",
    text: "Cobra por el uso de tu música en Guatemala y en el mundo gracias a los acuerdos de reciprocidad.",
    go: "Conocer requisitos",
  },
  {
    id: "isrc",
    cls: "isrc",
    href: "/isrc",
    n: "03",
    tag: "Identifica tu música",
    title: "Código ISRC",
    text: "Solicita el código internacional que identifica cada grabación y asegura que se pague por su uso.",
    go: "Solicitar código",
  },
] as const;

export default function Paths() {
  return (
    <section id="rutas" aria-labelledby="rutas-h">
      <div className="wrap">
        <div className="sec-h">
          <span className="eyebrow">¿Qué necesitas hoy?</span>
          <h2 id="rutas-h">Elige tu camino. Te llevamos directo.</h2>
        </div>
        <div className="paths">
          {PATHS.map((p) => (
            <Link key={p.id} className={`card ${p.cls}`} id={p.id} href={p.href} data-tilt>
              <div className="bg" aria-hidden="true">
                <div className="glare" />
                <div className="big">{p.n}</div>
              </div>
              <div>
                <div className="tag">{p.tag}</div>
                <h3>{p.title}</h3>
                <p>{p.text}</p>
              </div>
              <span className="go">
                {p.go} <b aria-hidden="true">→</b>
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
