import { site } from "@/data/site";

export default function Estela() {
  return (
    <section className="estela" id="estela" aria-labelledby="e-h">
      <div className="wrap">
        <div className="banner">
          <div>
            <span className="eyebrow">Premios Estela</span>
            <h2 id="e-h">La música guatemalteca también se celebra.</h2>
            <p>Conoce la agenda y las sedes de la gala de la industria musical.</p>
            <a className="btn primary" href={site.estela.url} target="_blank" rel="noopener noreferrer">
              Ver Premios Estela <span aria-hidden="true">→</span>
            </a>
          </div>
          <div className="poster" role="group" aria-label="Agenda de Premios Estela">
            <div className="pl">Agenda del evento</div>
            <div className="days">
              {site.estela.days.map((d) => (
                <span key={d}>{d}</span>
              ))}
            </div>
            <ul>
              {site.estela.venues.map((v) => (
                <li key={v}>{v}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
