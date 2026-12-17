/**
 * License categories and tariffs, transcribed from "Tarifario AGINPRO"
 * (https://aginpro.org/wp-content/uploads/2026/09/Tarifario-2026_V001.pdf, 17 pages).
 *
 * Rules for whoever maintains this file:
 * - Prices are NEVER typed by hand. They are `usmv x USMV_VALUE`. The tarifario prints
 *   1 USMV = Q.124.64 and every table is a multiple of it.
 * - The tarifario states these are "tarifas máximas de tanto alzado" that can be negotiated,
 *   so the UI always shows them as maximum tariffs.
 * - A row with `review` set has a doubt in the transcription. The UI never offers payment for it,
 *   only a quote request. Verify it against the PDF, then remove `review`.
 * - Categories that charge a percentage (of ticket sales, income, billing) have no `tiers`
 *   and only a `rule`: they are quoted, never paid online.
 */

export const USMV_VALUE = 124.64;
export const TARIFARIO_PDF_URL =
  "https://aginpro.org/wp-content/uploads/2026/09/Tarifario-2026_V001.pdf";

export type Period = "mensual" | "por evento" | "anual" | "sin periodicidad impresa";

export type Tier = {
  id: string;
  /** Optional first-level choice (e.g. "Bares y videobares" vs "Cantinas"). */
  variant?: string;
  /** Size / range label as printed in the tarifario. */
  label: string;
  /** Number of USMV. The price in quetzales is derived from it. */
  usmv: number;
  /** When set, the price is per unit and the visitor chooses a quantity. */
  unit?: string;
  /** Doubt in the transcription: quote only. */
  review?: string;
};

export type Category = {
  id: string;
  name: string;
  group: GroupId;
  summary: string;
  period: Period;
  /** Printed page of the PDF (file page = printed page + 1). */
  page: number;
  tiers?: Tier[];
  /** For percentage / formula based categories: how the tariff is calculated. */
  rule?: string;
  /** Extra remark printed in the tarifario. */
  note?: string;
  /** Fixed amount in US dollars (only rockolas). */
  usd?: { amount: number; per: string };
};

export type GroupId = "ocio" | "comercio" | "eventos" | "medios" | "hospedaje" | "transporte" | "otros";

export const GROUPS: { id: GroupId; name: string }[] = [
  { id: "ocio", name: "Bares, restaurantes y discotecas" },
  { id: "comercio", name: "Comercios, gimnasios y servicios" },
  { id: "eventos", name: "Eventos y espectáculos" },
  { id: "medios", name: "Radio, televisión y plataformas" },
  { id: "hospedaje", name: "Hoteles y turismo" },
  { id: "transporte", name: "Transporte" },
  { id: "otros", name: "Otros usos" },
];

const NIGHT_NOTE =
  "El tarifario indica que aplican descuentos por música en vivo y música de producción nacional en horas premium de martes a domingo.";

export const CATEGORIES: Category[] = [
  {
    id: "bares-videobares-cantinas",
    name: "Bares, videobares y cantinas",
    group: "ocio",
    summary: "Tarifa mensual según el aforo del local.",
    period: "mensual",
    page: 5,
    note: NIGHT_NOTE,
    tiers: [
      { id: "b-25-bar", variant: "Bares y videobares", label: "Hasta 25 personas", usmv: 10 },
      { id: "b-99-bar", variant: "Bares y videobares", label: "De 25 a 99 personas", usmv: 15 },
      { id: "b-100-bar", variant: "Bares y videobares", label: "100 personas o más", usmv: 20 },
      { id: "b-25-can", variant: "Cantinas", label: "Hasta 25 personas", usmv: 5 },
      { id: "b-99-can", variant: "Cantinas", label: "De 25 a 99 personas", usmv: 7 },
      { id: "b-100-can", variant: "Cantinas", label: "100 personas o más", usmv: 10 },
    ],
  },
  {
    id: "discotecas-barra-shows",
    name: "Discotecas y barra-shows",
    group: "ocio",
    summary: "Tarifa mensual según el aforo del local.",
    period: "mensual",
    page: 5,
    note: NIGHT_NOTE,
    tiers: [
      { id: "d-25-dis", variant: "Discotecas", label: "Hasta 25 personas", usmv: 9 },
      { id: "d-99-dis", variant: "Discotecas", label: "De 25 a 99 personas", usmv: 17 },
      { id: "d-300-dis", variant: "Discotecas", label: "De 100 a 300 personas", usmv: 27 },
      { id: "d-500-dis", variant: "Discotecas", label: "De 300 a 500 personas", usmv: 35 },
      { id: "d-500m-dis", variant: "Discotecas", label: "500 personas o más", usmv: 45 },
      { id: "d-25-bs", variant: "Barra-shows", label: "Hasta 25 personas", usmv: 10 },
      { id: "d-99-bs", variant: "Barra-shows", label: "De 25 a 99 personas", usmv: 20 },
      { id: "d-300-bs", variant: "Barra-shows", label: "De 100 a 300 personas", usmv: 30 },
      { id: "d-500-bs", variant: "Barra-shows", label: "De 300 a 500 personas", usmv: 40 },
      { id: "d-500m-bs", variant: "Barra-shows", label: "500 personas o más", usmv: 50 },
    ],
  },
  {
    id: "salones-de-baile",
    name: "Salones de baile",
    group: "ocio",
    summary: "Tarifa mensual según el aforo del salón.",
    period: "mensual",
    page: 6,
    note: NIGHT_NOTE,
    tiers: [
      { id: "sb-25", label: "Hasta 25 personas", usmv: 8 },
      { id: "sb-99", label: "De 25 a 99 personas", usmv: 15 },
      { id: "sb-300", label: "De 100 a 300 personas", usmv: 25 },
      { id: "sb-500", label: "De 300 a 500 personas", usmv: 30 },
      { id: "sb-500m", label: "500 personas o más", usmv: 40 },
    ],
  },
  {
    id: "restaurantes",
    name: "Restaurantes",
    group: "ocio",
    summary: "Tarifa mensual según el aforo, con o sin bar.",
    period: "mensual",
    page: 7,
    tiers: [
      {
        id: "r-25-sin",
        variant: "Sin bar",
        label: "Hasta 25 personas",
        usmv: 10,
        review: "El tarifario imprime Q.1,869.60, que no coincide con 10 USMV. Confirmar en el PDF.",
      },
      { id: "r-50-sin", variant: "Sin bar", label: "De 26 a 50 personas", usmv: 15 },
      { id: "r-100-sin", variant: "Sin bar", label: "De 51 a 100 personas", usmv: 20 },
      { id: "r-101-sin", variant: "Sin bar", label: "101 personas en adelante", usmv: 25 },
      { id: "r-25-con", variant: "Con bar", label: "Hasta 25 personas", usmv: 15 },
      { id: "r-50-con", variant: "Con bar", label: "De 26 a 50 personas", usmv: 20 },
      { id: "r-100-con", variant: "Con bar", label: "De 51 a 100 personas", usmv: 25 },
      { id: "r-101-con", variant: "Con bar", label: "101 personas en adelante", usmv: 30 },
    ],
  },
  {
    id: "locales-comerciales",
    name: "Locales comerciales, boutiques y supermercados",
    group: "comercio",
    summary: "Tarifa mensual según los metros cuadrados del local.",
    period: "mensual",
    page: 9,
    tiers: [
      { id: "l-25", label: "Hasta 25 m²", usmv: 1 },
      { id: "l-100", label: "De 26 a 100 m²", usmv: 2 },
      { id: "l-500", label: "De 100 a 500 m²", usmv: 5 },
      { id: "l-1000", label: "De 500 a 1,000 m²", usmv: 10 },
      { id: "l-5000", label: "De 1,000 a 5,000 m²", usmv: 15 },
      { id: "l-5001", label: "Más de 5,000 m²", usmv: 25 },
    ],
  },
  {
    id: "centros-comerciales",
    name: "Centros comerciales",
    group: "comercio",
    summary: "1 USMV por cada local comercial en funcionamiento.",
    period: "sin periodicidad impresa",
    page: 10,
    note: "Cubre áreas comunes, pasillos, parqueos, baños, áreas de recreación, atracciones y eventos.",
    tiers: [
      {
        id: "cc-local",
        label: "Por local comercial en funcionamiento",
        usmv: 1,
        unit: "local",
        review: "El tarifario no imprime el monto en quetzales ni la periodicidad.",
      },
    ],
  },
  {
    id: "gimnasios",
    name: "Gimnasios y similares",
    group: "comercio",
    summary: "El valor de una mensualidad por cada 50 socios.",
    period: "mensual",
    page: 10,
    rule: "Mensualmente, el valor de una mensualidad por cada cincuenta (50) socios, miembros o alumnos, o su fracción proporcional.",
  },
  {
    id: "escuelas-academias",
    name: "Escuelas y academias de danza, artes marciales, pintura u otras artes",
    group: "comercio",
    summary: "El valor de una mensualidad por cada 100 alumnos.",
    period: "sin periodicidad impresa",
    page: 10,
    rule: "Una mensualidad por cada cien (100) socios o alumnos, o su fracción proporcional.",
  },
  {
    id: "casinos-bingos",
    name: "Casinos, video loterías, bingos y similares",
    group: "comercio",
    summary: "Tarifa por local de juego.",
    period: "sin periodicidad impresa",
    page: 10,
    tiers: [
      {
        id: "cas-1",
        label: "Tarifa general",
        usmv: 20,
        review: "La fila no imprime aforo ni periodicidad.",
      },
    ],
  },
  {
    id: "clubes-privados",
    name: "Clubes privados, sociales o deportivos",
    group: "comercio",
    summary: "Uso de música en áreas comunes, de descanso y de recreación.",
    period: "mensual",
    page: 11,
    tiers: [{ id: "club-1", label: "Tarifa mensual", usmv: 10 }],
  },
  {
    id: "spas",
    name: "Spas, talleres de musicoterapia y salas de masaje",
    group: "comercio",
    summary: "Tarifa mensual por local.",
    period: "mensual",
    page: 11,
    tiers: [{ id: "spa-1", label: "Tarifa mensual", usmv: 5 }],
  },
  {
    id: "salas-de-espera",
    name: "Salas de espera y similares",
    group: "comercio",
    summary: "Consultorios, bancos, centros de atención al público y espacios de trabajo abiertos.",
    period: "sin periodicidad impresa",
    page: 14,
    tiers: [
      {
        id: "se-1",
        label: "Tarifa general",
        usmv: 20,
        review: "La fila no imprime periodicidad.",
      },
    ],
  },
  {
    id: "espectaculos-bailes",
    name: "Espectáculos públicos y bailes",
    group: "eventos",
    summary: "Porcentaje de la taquilla.",
    period: "por evento",
    page: 6,
    rule: "5 % de la taquilla si el uso de fonogramas prevalece y es necesario para el espectáculo principal. 1 % de la taquilla si el uso es complementario o accesorio.",
  },
  {
    id: "salones-de-convenciones",
    name: "Salones de convenciones y fiestas por eventos privados no públicos",
    group: "eventos",
    summary: "Tarifa por evento según el aforo.",
    period: "por evento",
    page: 8,
    note: "Si el evento es público con fines políticos o comerciales se aplica además la tarifa correspondiente. El tarifario no imprime el rango de 200 a 300 personas.",
    tiers: [
      { id: "sc-100", label: "Hasta 100 personas", usmv: 2 },
      { id: "sc-200", label: "De 100 a 200 personas", usmv: 4 },
      { id: "sc-500", label: "De 300 a 500 personas", usmv: 10 },
      { id: "sc-1000", label: "De 500 a 1,000 personas", usmv: 12 },
      { id: "sc-1000m", label: "1,000 personas o más", usmv: 15 },
    ],
  },
  {
    id: "eventos-sin-entrada",
    name: "Eventos públicos sin pago de entrada",
    group: "eventos",
    summary: "Meetings y eventos políticos, comerciales o publicitarios.",
    period: "sin periodicidad impresa",
    page: 8,
    tiers: [
      { id: "ev-com-500", variant: "Comerciales y publicitarios", label: "Menos de 500 personas", usmv: 15, review: "El tarifario no imprime la periodicidad." },
      { id: "ev-com-500m", variant: "Comerciales y publicitarios", label: "500 personas o más", usmv: 30, review: "El tarifario no imprime la periodicidad." },
      { id: "ev-pol-500", variant: "Políticos", label: "Menos de 500 personas", usmv: 20, review: "El tarifario no imprime la periodicidad." },
      { id: "ev-pol-500m", variant: "Políticos", label: "500 personas o más", usmv: 40, review: "El tarifario no imprime la periodicidad." },
    ],
  },
  {
    id: "circos-teatro",
    name: "Circos, teatro y similares",
    group: "eventos",
    summary: "Porcentaje de la taquilla.",
    period: "por evento",
    page: 9,
    rule: "0.5 % de la taquilla por el uso de fonogramas antes, después de la función y en los intermedios, y 0.5 % de la taquilla por el uso durante la función.",
  },
  {
    id: "eventos-deportivos",
    name: "Eventos deportivos",
    group: "eventos",
    summary: "Porcentaje de la taquilla o mínimo por aforo gratuito.",
    period: "sin periodicidad impresa",
    page: 11,
    rule: "1.5 % de la taquilla, o un mínimo de 1 USMV por cada 100 personas de aforo con entrada gratuita.",
  },
  {
    id: "cines",
    name: "Cines",
    group: "eventos",
    summary: "El valor de un boleto por cada 10 personas de aforo.",
    period: "mensual",
    page: 11,
    rule: "Mensualmente, el valor de un boleto de taquilla por cada diez (10) personas de aforo permitido.",
  },
  {
    id: "parques-diversiones",
    name: "Parques de diversiones, centros turísticos, salas de juegos, billares, boliches, ferias y balnearios",
    group: "hospedaje",
    summary: "Tarifa según el aforo y la temporada.",
    period: "sin periodicidad impresa",
    page: 12,
    note: "Temporada alta: marzo, abril, junio, noviembre y diciembre.",
    tiers: [
      { id: "p-100-b", variant: "Temporada baja", label: "Menos de 100 personas", usmv: 1, review: "El tarifario no imprime la periodicidad." },
      { id: "p-250-b", variant: "Temporada baja", label: "De 100 a 250 personas", usmv: 5, review: "El tarifario no imprime la periodicidad." },
      { id: "p-500-b", variant: "Temporada baja", label: "De 250 a 500 personas", usmv: 10, review: "El tarifario no imprime la periodicidad." },
      { id: "p-1000-b", variant: "Temporada baja", label: "De 501 a 1,000 personas", usmv: 15, review: "El tarifario no imprime la periodicidad." },
      { id: "p-1001-b", variant: "Temporada baja", label: "1,001 personas en adelante", usmv: 25, review: "El tarifario no imprime la periodicidad." },
      { id: "p-100-a", variant: "Temporada alta", label: "Menos de 100 personas", usmv: 2, review: "El tarifario no imprime la periodicidad." },
      { id: "p-250-a", variant: "Temporada alta", label: "De 100 a 250 personas", usmv: 10, review: "El tarifario no imprime la periodicidad." },
      { id: "p-500-a", variant: "Temporada alta", label: "De 250 a 500 personas", usmv: 15, review: "El tarifario no imprime la periodicidad." },
      { id: "p-1000-a", variant: "Temporada alta", label: "De 501 a 1,000 personas", usmv: 20, review: "El tarifario no imprime la periodicidad." },
      { id: "p-1001-a", variant: "Temporada alta", label: "1,001 personas en adelante", usmv: 40, review: "El tarifario imprime Q.4.985.60 con punto. Confirmar en el PDF y la periodicidad." },
    ],
  },
  {
    id: "radioemisoras",
    name: "Radioemisoras abiertas y cerradas",
    group: "medios",
    summary: "Porcentaje de ingresos o mínimo mensual por categoría.",
    period: "mensual",
    page: 3,
    rule: "Con ingresos por publicidad, abonados, concesiones o similares: categoría A 3 %, B 2 % y C 1 % de los ingresos mensuales brutos. Sin esos ingresos se aplica el mínimo mensual de la categoría. Las categorías dependen del tiempo de emisión de fonogramas (A: más del 70 %, B: entre 70 % y 20 %, C: menos del 20 %) y tienen descuentos de hasta 5 %, 20 % y 30 %.",
  },
  {
    id: "television-abierta",
    name: "Televisión abierta",
    group: "medios",
    summary: "1.5 % de los ingresos o mínimo mensual.",
    period: "mensual",
    page: 4,
    rule: "1.5 % de los ingresos mensuales por publicidad, concesiones o similares. Sin esos ingresos, la tarifa mínima mensual es de 30 USMV.",
  },
  {
    id: "television-cerrada",
    name: "Televisión cerrada por suscripción o similares",
    group: "medios",
    summary: "1 % del ingreso bruto por suscriptor.",
    period: "mensual",
    page: 4,
    rule: "Tarifa mensual del 1 % del ingreso bruto por suscriptor, para quienes transmiten por cable, vía satelital o similares.",
  },
  {
    id: "radios-internet",
    name: "Radios en internet, podcasting y puesta a disposición",
    group: "medios",
    summary: "Porcentaje de ingresos o tarifa por fonograma.",
    period: "mensual",
    page: 14,
    rule: "Tarifa A: 20 % de los ingresos brutos totales mensuales del portal o servicio. Tarifa B: el mayor entre US$ 0.0014 por fonograma transmitido a cada IP o el 15 % de los ingresos brutos. Sin ingresos por ventas, el mínimo es de 10 USMV mensuales. La tarifa C está en el tarifario oficial.",
  },
  {
    id: "hilo-musical",
    name: "Hilo musical",
    group: "medios",
    summary: "Porcentaje de la facturación.",
    period: "mensual",
    page: 14,
    rule: "5 % del valor de la facturación.",
  },
  {
    id: "hoteles",
    name: "Hoteles, hostales, moteles y similares",
    group: "hospedaje",
    summary: "Uso de música en habitaciones, pasillos, lobby y salas comunes.",
    period: "sin periodicidad impresa",
    page: 7,
    rule: "El 50 % del precio de lista de una noche en habitación sencilla por cada 20 habitaciones.",
  },
  {
    id: "autobuses-turisticos",
    name: "Autobuses turísticos",
    group: "transporte",
    summary: "Tarifa mensual por unidad según el tipo de bus.",
    period: "mensual",
    page: 13,
    tiers: [
      { id: "bus-pullman", label: "Pullman", usmv: 2, unit: "unidad" },
      { id: "bus-coaster", label: "Coaster o similar", usmv: 3, unit: "unidad" },
      { id: "bus-primera", label: "Pullman primera clase", usmv: 4, unit: "unidad" },
      { id: "bus-doble", label: "Doble piso", usmv: 5, unit: "unidad" },
      { id: "bus-chivas", label: "Chivas, trolley o similar", usmv: 10, unit: "unidad" },
    ],
  },
  {
    id: "aeropuertos",
    name: "Aeropuertos",
    group: "transporte",
    summary: "5 USMV mensuales por cada puerta de abordaje.",
    period: "mensual",
    page: 9,
    tiers: [{ id: "aero-1", label: "Por puerta de abordaje", usmv: 5, unit: "puerta de abordaje" }],
  },
  {
    id: "lineas-aereas",
    name: "Líneas aéreas y cruceros de bandera nacional",
    group: "transporte",
    summary: "1 USMV mensual por cada espacio para pasajeros.",
    period: "mensual",
    page: 13,
    rule: "1 USMV mensual por cada espacio disponible para pasajeros en sus naves.",
  },
  {
    id: "linea-de-espera",
    name: "Línea de espera telefónica",
    group: "otros",
    summary: "1 USMV mensual por línea telefónica conectada a planta.",
    period: "mensual",
    page: 13,
    tiers: [{ id: "le-1", label: "Por línea telefónica conectada a planta", usmv: 1, unit: "línea" }],
  },
  {
    id: "perifoneo",
    name: "Perifoneo",
    group: "otros",
    summary: "5 USMV mensuales por unidad.",
    period: "mensual",
    page: 15,
    tiers: [{ id: "peri-1", label: "Por unidad", usmv: 5, unit: "unidad" }],
  },
  {
    id: "rockolas",
    name: "Rockolas y video rockolas",
    group: "otros",
    summary: "Tarifa anual por aparato, en dólares.",
    period: "anual",
    page: 15,
    usd: { amount: 220, per: "aparato al año" },
  },
  {
    id: "discomoviles-karaokes",
    name: "Discomóviles y karaokes",
    group: "otros",
    summary: "15 USMV mensuales por equipo, computadora o dispositivo.",
    period: "mensual",
    page: 15,
    note: "Aplica a la reproducción pública en espacios no destinados a la renta para eventos o fiestas.",
    tiers: [{ id: "dm-1", label: "Por equipo, computadora o dispositivo", usmv: 15, unit: "equipo" }],
  },
];

/** Quetzales for a number of USMV, rounded to cents. */
export function priceQ(usmv: number, quantity = 1): number {
  return Math.round(usmv * USMV_VALUE * quantity * 100) / 100;
}

export function formatQ(amount: number): string {
  return `Q.${amount.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
}

export function isPayable(tier: Tier): boolean {
  return !tier.review;
}

export function getCategory(id: string): Category | undefined {
  return CATEGORIES.find((c) => c.id === id);
}
