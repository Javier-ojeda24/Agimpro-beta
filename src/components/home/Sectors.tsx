"use client";

import { useEffect, useRef, useState } from "react";
import { SECTORS } from "@/data/site";

/** Marquee of the activities that need a license, with a pause button (WCAG 2.2.2). */
export default function Sectors() {
  const ref = useRef<HTMLElement>(null);
  const [paused, setPaused] = useState(false);
  const [off, setOff] = useState(false);

  // Pause the animation while the section is off screen.
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver((entries) => {
      for (const e of entries) setOff(!e.isIntersecting);
    });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const rows = [SECTORS, [...SECTORS].reverse()];

  return (
    <section ref={ref} className={`sectors${paused ? " paused" : ""}${off ? " off" : ""}`} id="sectores" aria-labelledby="s-h">
      <div className="wrap sechead">
        <div className="sec-h">
          <span className="eyebrow">Si suena música, necesitas licencia</span>
          <h2 id="s-h">¿Tu negocio está en la lista?</h2>
        </div>
        <button className="pause" type="button" aria-pressed={paused} onClick={() => setPaused((p) => !p)}>
          Pausar movimiento
        </button>
      </div>
      <ul className="sr-only" aria-label="Actividades que necesitan licencia">
        {SECTORS.map((s) => (
          <li key={s}>{s}</li>
        ))}
      </ul>
      {rows.map((list, i) => (
        <div className="marq" aria-hidden="true" id={`m${i + 1}`} key={i}>
          {list.map((t) => (
            <div className="pill" key={t}>
              {t}
            </div>
          ))}
          {list.map((t) => (
            <div className="pill dup" key={`d-${t}`}>
              {t}
            </div>
          ))}
        </div>
      ))}
    </section>
  );
}
