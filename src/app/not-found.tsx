import Link from "next/link";
import PageHero from "@/components/PageHero";

export default function NotFound() {
  return (
    <main>
      <PageHero
        eyebrow="Error 404"
        title={
          <>
            No encontramos esa <em>página.</em>
          </>
        }
        lead="Puede que el enlace haya cambiado. Estos son los lugares más buscados."
      >
        <Link className="btn primary" href="/licencias">
          Ver licencias
        </Link>
        <Link className="btn ghost" href="/">
          Ir al inicio
        </Link>
      </PageHero>
    </main>
  );
}
