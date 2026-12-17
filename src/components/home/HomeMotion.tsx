"use client";

import { useCallback, useEffect, useRef, useState } from "react";

/**
 * All the motion of the home page lives here: the entrance intro, the vinyl that follows the
 * pointer and the scroll, the card reveal and tilt, and the pause of off-screen animations.
 *
 * The content itself is rendered on the server (good for SEO and for visitors without JavaScript):
 * this component only adds classes to it. `html.js` is set by a tiny script in the layout, so
 * without JavaScript nothing is hidden. With "reduce motion" the intro is skipped and the vinyl
 * keeps a still pose.
 */

const WORD = "aginpro".split("");

function setInert(value: boolean) {
  for (const selector of ["header", "main", "footer"]) {
    document.querySelector(selector)?.toggleAttribute("inert", value);
  }
}

function getScene() {
  return document.querySelector<HTMLElement>(".scene");
}

export default function HomeMotion() {
  const [phase, setPhase] = useState<"run" | "go" | "done">("run");
  const [run, setRun] = useState(0);
  const timers = useRef<number[]>([]);
  const pos = useRef({ px: 0, py: 0, sy: 0 });
  const reduce = useRef(false);

  const clear = useCallback(() => {
    timers.current.forEach((id) => window.clearTimeout(id));
    timers.current = [];
  }, []);
  const later = useCallback((fn: () => void, ms: number) => {
    timers.current.push(window.setTimeout(fn, ms));
  }, []);

  // The vinyl never turns edge-on: the scroll contribution is clamped.
  const apply = useCallback(() => {
    const scene = getScene();
    if (!scene || reduce.current || !scene.classList.contains("live")) return;
    const { px, py, sy } = pos.current;
    scene.style.setProperty("--rx", `${8 - py * 10 + Math.min(sy * 0.02, 8)}deg`);
    scene.style.setProperty("--ry", `${-14 + px * 16 + Math.min(sy * 0.05, 20)}deg`);
  }, []);

  const finish = useCallback(() => {
    clear();
    setPhase("done");
    document.body.classList.add("ready");
    getScene()?.classList.add("live");
    setInert(false);
    apply();
  }, [apply, clear]);

  const play = useCallback(() => {
    clear();
    window.scrollTo({ top: 0, behavior: "instant" });
    pos.current = { px: 0, py: 0, sy: 0 };
    const scene = getScene();
    scene?.classList.remove("live");
    scene?.style.removeProperty("--rx");
    scene?.style.removeProperty("--ry");
    document.body.classList.remove("ready");
    setInert(true);
    later(() => {
      setPhase("run");
      setRun((n) => n + 1);
    }, 0);
    later(() => setPhase("go"), 60);
    later(() => {
      document.body.classList.add("ready");
      setInert(false);
    }, 2300);
    later(() => {
      getScene()?.classList.add("live");
      setPhase("done");
      apply();
    }, 4400);
  }, [apply, clear, later]);

  // Intro
  useEffect(() => {
    reduce.current = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce.current) {
      later(() => {
        document.body.classList.add("ready");
        getScene()?.classList.add("live");
        setPhase("done");
      }, 0);
    } else {
      play();
    }
    return () => {
      clear();
      setInert(false);
    };
  }, [clear, later, play]);

  // Escape skips the intro
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape" && phase !== "done" && !reduce.current) finish();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [finish, phase]);

  // Vinyl follows pointer and scroll; the steps line follows the scroll
  useEffect(() => {
    const onScroll = () => {
      pos.current.sy = window.scrollY;
      apply();
      const steps = document.getElementById("steps");
      if (steps && !reduce.current) {
        const top = steps.getBoundingClientRect().top;
        const p = Math.min(1, Math.max(0, (window.innerHeight * 0.8 - top) / (window.innerHeight * 0.5)));
        steps.style.setProperty("--p", String(p));
      }
    };
    const onMove = (e: PointerEvent) => {
      if (reduce.current) return;
      pos.current.px = e.clientX / window.innerWidth - 0.5;
      pos.current.py = e.clientY / window.innerHeight - 0.5;
      apply();
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("pointermove", onMove);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("pointermove", onMove);
    };
  }, [apply]);

  // Reveal on scroll, and pause the hero animations when the hero is off screen
  useEffect(() => {
    const reveal = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            e.target.classList.add("in");
            reveal.unobserve(e.target);
          }
        }
      },
      { threshold: 0.2 },
    );
    document.querySelectorAll(".card, .step").forEach((n) => reveal.observe(n));

    const hero = document.querySelector(".hero");
    const pause = new IntersectionObserver((entries) => {
      for (const e of entries) e.target.classList.toggle("off", !e.isIntersecting);
    });
    if (hero) pause.observe(hero);

    const onVisibility = () => document.documentElement.classList.toggle("hid", document.hidden);
    document.addEventListener("visibilitychange", onVisibility);
    return () => {
      reveal.disconnect();
      pause.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, []);

  // 3D tilt and glare on cards
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const cleanups: (() => void)[] = [];
    document.querySelectorAll<HTMLElement>("[data-tilt]").forEach((card) => {
      const move = (e: PointerEvent) => {
        const r = card.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width;
        const y = (e.clientY - r.top) / r.height;
        card.style.transform = `perspective(1000px) rotateX(${(0.5 - y) * 12}deg) rotateY(${(x - 0.5) * 14}deg) translateZ(10px)`;
        card.style.setProperty("--mx", `${x * 100}%`);
        card.style.setProperty("--my", `${y * 100}%`);
      };
      const leave = () => {
        card.style.transform = "";
      };
      card.addEventListener("pointermove", move);
      card.addEventListener("pointerleave", leave);
      cleanups.push(() => {
        card.removeEventListener("pointermove", move);
        card.removeEventListener("pointerleave", leave);
      });
    });
    return () => cleanups.forEach((fn) => fn());
  }, []);

  return (
    <>
      <div key={run} className={`intro${phase === "go" ? " go" : ""}${phase === "done" ? " done" : ""}`} role="presentation">
        <div className="half top" />
        <div className="half bot" />
        <div className="mark" aria-hidden="true">
          <svg viewBox="0 0 100 100">
            <g>
              <rect className="fillb" x="18" y="6" width="20" height="74" rx="10" transform="rotate(22 28 43)" />
              <rect className="draw b" x="18" y="6" width="20" height="74" rx="10" transform="rotate(22 28 43)" />
              <path className="fillg" d="M62 94 L78 56 L94 94 Z" stroke="#00ef9d" strokeWidth="10" strokeLinejoin="round" />
              <path className="draw g" d="M62 94 L78 56 L94 94 Z" />
            </g>
          </svg>
          <div className="word">
            {WORD.map((c, i) => (
              <span key={i} style={{ animationDelay: `${0.7 + i * 0.07}s` }}>
                {c}
              </span>
            ))}
          </div>
          <div className="sub">Guatemala</div>
        </div>
        <button className="skip" type="button" onClick={finish}>
          Saltar intro
        </button>
      </div>
      {/* Review tool: only rendered when NEXT_PUBLIC_SHOW_INTRO_REPLAY=1 (never in production). */}
      {process.env.NEXT_PUBLIC_SHOW_INTRO_REPLAY === "1" && (
        <button className="replay" type="button" onClick={play}>
          ↻ Repetir intro
        </button>
      )}
    </>
  );
}
