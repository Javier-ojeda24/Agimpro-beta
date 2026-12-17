export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL ?? "https://aginpro.org").replace(/\/$/, "");

export const site = {
  name: "AGINPRO",
  legalName:
    "Asociación Guatemalteca de Gestión de la Industria de Productores de Fonogramas y Afines",
  tagline: "Centro de licenciamiento de música grabada en Guatemala",
  description:
    "AGINPRO es el centro de licenciamiento guatemalteco de música grabada. Adquiere tu licencia para radio, bar, restaurante, hotel, gimnasio o evento, o hazte socio como productor o sello.",
  foundingYear: 2004,
  address: "21 av. B 00-10, Vista Hermosa 2, Zona 15, Ciudad de Guatemala",
  /** Real links taken from the current aginpro.org. */
  whatsapp: "https://wa.link/1lwtdb",
  maps: "https://goo.gl/maps/VPBAadzXgWyf3mkQ7",
  social: {
    facebook: "https://www.facebook.com/profile.php?id=100077520320094",
    instagram: "https://www.instagram.com/aginpro/",
    youtube: "https://www.youtube.com/channel/UCbRde40ypJKfUPjJKxyaI9A",
    linkedin: "https://www.linkedin.com/company/20173062/",
  },
  estela: {
    days: ["Miércoles", "Jueves", "Viernes", "Sábado"],
    venues: [
      "Universidad UPANA Spazio",
      "Cara Luna",
      "Universidad del Valle (UVG)",
      "Parque de la Industria",
    ],
    url: "https://premiosestela.com/",
  },
} as const;

export const NAV = [
  { href: "/licencias", label: "Licencias" },
  { href: "/hazte-socio", label: "Hazte socio" },
  { href: "/isrc", label: "ISRC" },
  { href: "/#proceso", label: "Cómo funciona" },
  { href: "/#estela", label: "Premios Estela" },
  { href: "/contacto", label: "Contacto" },
] as const;

export const SECTORS = [
  "Radios",
  "Televisión",
  "Bares",
  "Restaurantes",
  "Hoteles",
  "Gimnasios",
  "Discotecas",
  "Centros comerciales",
  "Eventos públicos",
  "Aeropuertos",
  "Cines",
  "Spas",
  "Supermercados",
  "Hilo musical",
  "Podcasts y radio en internet",
  "Karaokes",
] as const;
