export default function Steps() {
  return (
    <section id="proceso" aria-labelledby="p-h">
      <div className="wrap">
        <div className="sec-h">
          <span className="eyebrow">Cómo funciona</span>
          <h2 id="p-h">Tres pasos y listo.</h2>
        </div>
        <div className="steps" id="steps">
          <div className="step">
            <div className="n">1</div>
            <h3>Elige tu actividad</h3>
            <p>Radio, restaurante, hotel, evento… Cada uso tiene su tarifa.</p>
          </div>
          <div className="step">
            <div className="n">2</div>
            <h3>Consulta tu tarifa</h3>
            <p>Elige el tamaño de tu local o evento y mira la tarifa máxima del tarifario vigente.</p>
          </div>
          <div className="step">
            <div className="n">3</div>
            <h3>Usa música con tranquilidad</h3>
            <p>Tu licencia cubre el repertorio de AGINPRO y Musicartes.</p>
          </div>
        </div>
        <p className="note">Consulta el tarifario vigente para conocer los montos.</p>
      </div>
    </section>
  );
}
