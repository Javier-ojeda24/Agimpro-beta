import type { MetadataRoute } from "next";
import { SITE_URL } from "@/data/site";

const ROUTES: { path: string; priority: number }[] = [
  { path: "/", priority: 1 },
  { path: "/licencias", priority: 0.9 },
  { path: "/hazte-socio", priority: 0.8 },
  { path: "/isrc", priority: 0.8 },
  { path: "/contacto", priority: 0.7 },
];

export default function sitemap(): MetadataRoute.Sitemap {
  return ROUTES.map(({ path, priority }) => ({
    url: `${SITE_URL}${path === "/" ? "" : path}`,
    changeFrequency: "monthly",
    priority,
  }));
}
