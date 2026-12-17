import Link from "next/link";
import { site } from "@/data/site";
import { TARIFARIO_PDF_URL } from "@/data/licenses";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="wrap foot">
        <div>
          <strong>aginpro</strong>
          <br />
          {site.legalName}.
          <br />
          {site.address}.
          <br />© {new Date().getFullYear()} AGINPRO. Todos los derechos reservados.
        </div>
        <ul>
          <li>
            <a href={site.whatsapp} target="_blank" rel="noopener noreferrer">
              WhatsApp
            </a>
          </li>
          <li>
            <a href={TARIFARIO_PDF_URL} target="_blank" rel="noopener noreferrer">
              Tarifario
            </a>
          </li>
          <li>
            <Link href="/contacto">Contáctenos</Link>
          </li>
          <li>
            <a href={site.social.facebook} target="_blank" rel="noopener noreferrer">
              Facebook
            </a>
          </li>
          <li>
            <a href={site.social.instagram} target="_blank" rel="noopener noreferrer">
              Instagram
            </a>
          </li>
        </ul>
      </div>
    </footer>
  );
}
