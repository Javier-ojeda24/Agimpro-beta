"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { NAV } from "@/data/site";
import { Isotype } from "./Logo";

export default function Header() {
  const pathname = usePathname();
  const [solid, setSolid] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    const onResize = () => {
      if (window.innerWidth > 980) setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    window.addEventListener("resize", onResize);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("resize", onResize);
    };
  }, []);

  const classes = ["site-header", solid ? "solid" : "", open ? "menu-open" : ""].filter(Boolean).join(" ");

  return (
    <header className={classes}>
      <div className="wrap nav">
        <Link className="brand" href="/" aria-label="AGINPRO inicio">
          <Isotype />
          aginpro
        </Link>
        <nav aria-label="Principal">
          <ul>
            {NAV.map((item) => (
              <li key={item.href}>
                <Link href={item.href} aria-current={pathname === item.href ? "page" : undefined}>
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="right">
          <Link className="btn primary sm" href="/licencias">
            Adquiere tu licencia
          </Link>
          <button
            className="burger"
            type="button"
            aria-expanded={open}
            aria-controls="mnav"
            aria-label={open ? "Cerrar menú" : "Abrir menú"}
            onClick={() => setOpen((v) => !v)}
          >
            <span />
            <span />
            <span />
          </button>
        </div>
      </div>
      <nav className={`mnav${open ? " open" : ""}`} id="mnav" aria-label="Menú móvil">
        <div className="wrap">
          <ul>
            {NAV.map((item) => (
              <li key={item.href}>
                <Link href={item.href} onClick={() => setOpen(false)}>
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
          <Link className="btn primary" href="/licencias" onClick={() => setOpen(false)}>
            Adquiere tu licencia
          </Link>
        </div>
      </nav>
    </header>
  );
}
