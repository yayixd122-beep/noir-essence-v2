export type Gender = "masculino" | "femenino" | "unisex";
export type Family = "ambar" | "amaderado" | "aromatico" | "floral" | "gourmand" | "fresco";
export type House = "arabe" | "disenador" | "nicho";
export type BottleShape = "square" | "tower" | "flask" | "round" | "obelisk" | "facet" | "cylinder";
export type CapStyle = "block" | "dome" | "sphere" | "tall" | "ornate" | "disc";

export interface Size {
  ml: number;
  price: number;
}

export interface Product {
  slug: string;
  name: string;
  brand: string;
  concentration: "Eau de Toilette" | "Eau de Parfum" | "Parfum";
  gender: Gender;
  family: Family;
  house: House;
  year?: number;
  perfumer?: string;
  tagline: string;
  description: string;
  notes: { top: string[]; heart: string[]; base: string[] };
  accords: { name: string; value: number }[];
  longevity: number; // 1-5
  sillage: number; // 1-5
  seasons: string[];
  moment: string;
  sizes: Size[];
  badge?: string;
  featured?: boolean;
  art: {
    shape: BottleShape;
    cap: CapStyle;
    glass: string;
    liquid: string;
    capColor: string;
    label: string;
    labelInk: string;
    bg: string;
    glow: string;
    level: number;
  };
}

export const FAMILIES: Record<Family, { label: string; line: string; tone: string }> = {
  ambar: { label: "Ámbar", line: "Resinas tibias, especias y piel.", tone: "#8a4a1c" },
  amaderado: { label: "Amaderado", line: "Cedro, vetiver, humo de madera.", tone: "#4b3a2a" },
  aromatico: { label: "Aromático", line: "Lavanda, hierbas y aire frío.", tone: "#2f4a52" },
  floral: { label: "Floral", line: "Pétalos blancos en la penumbra.", tone: "#b07a7a" },
  gourmand: { label: "Gourmand", line: "Vainilla, praliné, dátiles.", tone: "#6b3b22" },
  fresco: { label: "Fresco", line: "Cítricos, menta, agua salada.", tone: "#2c6b68" },
};

export const GENDERS: Record<Gender, string> = {
  masculino: "Masculino",
  femenino: "Femenino",
  unisex: "Unisex",
};

export const HOUSES: Record<House, string> = {
  arabe: "Perfumería árabe",
  disenador: "Casas de diseñador",
  nicho: "Nicho",
};

export const products: Product[] = [
  {
    slug: "bharara-king",
    name: "King",
    brand: "Bharara",
    concentration: "Eau de Parfum",
    gender: "masculino",
    family: "aromatico",
    house: "nicho",
    tagline: "Una corona de cítricos sobre un trono de ámbar.",
    description:
      "Abre con una luz cítrica casi metálica y se asienta en un fondo de ámbar y almizcle que permanece horas en la piel. Un perfume de presencia: pulido, seguro, magnético.",
    notes: {
      top: ["Naranja", "Bergamota", "Limón"],
      heart: ["Pimienta rosa", "Notas frutales", "Lavanda"],
      base: ["Ámbar", "Almizcle", "Vainilla", "Notas amaderadas"],
    },
    accords: [
      { name: "Cítrico", value: 88 },
      { name: "Ámbar", value: 74 },
      { name: "Afrutado", value: 62 },
      { name: "Almizclado", value: 55 },
      { name: "Aromático", value: 40 },
    ],
    longevity: 5,
    sillage: 4,
    seasons: ["Primavera", "Otoño", "Invierno"],
    moment: "Noche · Ocasiones especiales",
    sizes: [{ ml: 100, price: 449 }],
    badge: "Favorito de la casa",
    featured: true,
    art: {
      shape: "facet",
      cap: "block",
      glass: "#1c1f26",
      liquid: "#3a4458",
      capColor: "#c9ccd2",
      label: "#e8e4dc",
      labelInk: "#16181d",
      bg: "#161a21",
      glow: "#7d8aa8",
      level: 0.86,
    },
  },
  {
    slug: "versace-eros",
    name: "Eros",
    brand: "Versace",
    concentration: "Eau de Toilette",
    gender: "masculino",
    family: "aromatico",
    house: "disenador",
    year: 2012,
    tagline: "Menta helada, manzana verde y una vainilla que arde.",
    description:
      "Un contraste mitológico: frescura vibrante de menta y manzana que se rinde a un corazón de haba tonka y un fondo de vainilla de Madagascar y cedro. Intenso, seductor, imposible de ignorar.",
    notes: {
      top: ["Menta", "Manzana verde", "Limón"],
      heart: ["Haba tonka", "Ambroxan", "Geranio"],
      base: ["Vainilla de Madagascar", "Cedro de Virginia", "Vetiver", "Musgo de roble"],
    },
    accords: [
      { name: "Vainilla", value: 84 },
      { name: "Fresco", value: 78 },
      { name: "Aromático", value: 70 },
      { name: "Atalcado", value: 52 },
      { name: "Amaderado", value: 44 },
    ],
    longevity: 4,
    sillage: 4,
    seasons: ["Otoño", "Invierno", "Primavera"],
    moment: "Noche · Salidas",
    sizes: [
      { ml: 50, price: 289 },
      { ml: 100, price: 399 },
      { ml: 200, price: 529 },
    ],
    badge: "Más vendido",
    featured: true,
    art: {
      shape: "obelisk",
      cap: "tall",
      glass: "#0f6f6c",
      liquid: "#1aa39c",
      capColor: "#c8a24e",
      label: "#c8a24e",
      labelInk: "#10302f",
      bg: "#0b2b2a",
      glow: "#3fd1c6",
      level: 0.9,
    },
  },
  {
    slug: "lattafa-khamrah",
    name: "Khamrah",
    brand: "Lattafa",
    concentration: "Eau de Parfum",
    gender: "unisex",
    family: "gourmand",
    house: "arabe",
    year: 2022,
    tagline: "Dátiles, canela y praliné en una noche de Arabia.",
    description:
      "Un elixir dulce y especiado que evoca un zoco al anochecer: canela y nuez moscada encendidas, dátiles y praliné en el corazón, y un fondo resinoso de vainilla, mirra y benjuí.",
    notes: {
      top: ["Canela", "Nuez moscada", "Bergamota"],
      heart: ["Dátiles", "Praliné", "Nardo", "Mahonial"],
      base: ["Vainilla", "Haba tonka", "Amberwood", "Mirra", "Benjuí", "Akigalawood"],
    },
    accords: [
      { name: "Dulce", value: 92 },
      { name: "Especiado", value: 80 },
      { name: "Ámbar", value: 72 },
      { name: "Vainilla", value: 70 },
      { name: "Afrutado", value: 48 },
    ],
    longevity: 5,
    sillage: 5,
    seasons: ["Otoño", "Invierno"],
    moment: "Noche · Frío",
    sizes: [{ ml: 100, price: 189 }],
    badge: "Ícono árabe",
    featured: true,
    art: {
      shape: "round",
      cap: "ornate",
      glass: "#5b240b",
      liquid: "#a2481a",
      capColor: "#d2a84f",
      label: "#d2a84f",
      labelInk: "#2b1206",
      bg: "#241006",
      glow: "#f08a3c",
      level: 0.82,
    },
  },
  {
    slug: "dior-sauvage-edp",
    name: "Sauvage",
    brand: "Dior",
    concentration: "Eau de Parfum",
    gender: "masculino",
    family: "aromatico",
    house: "disenador",
    year: 2018,
    tagline: "El desierto al anochecer: bergamota, lavanda, humo azul.",
    description:
      "Una interpretación más envolvente del clásico: la bergamota jugosa se encuentra con la pimienta de Sichuan y una lavanda ahumada, sobre un fondo de ambroxan y vainilla.",
    notes: {
      top: ["Bergamota de Calabria"],
      heart: ["Pimienta de Sichuan", "Lavanda", "Anís estrellado", "Nuez moscada"],
      base: ["Ambroxan", "Vainilla", "Notas amaderadas"],
    },
    accords: [
      { name: "Aromático", value: 86 },
      { name: "Fresco especiado", value: 78 },
      { name: "Cítrico", value: 66 },
      { name: "Ámbar", value: 58 },
      { name: "Lavanda", value: 50 },
    ],
    longevity: 4,
    sillage: 4,
    seasons: ["Todo el año"],
    moment: "Día y noche",
    sizes: [
      { ml: 60, price: 489 },
      { ml: 100, price: 629 },
    ],
    art: {
      shape: "square",
      cap: "block",
      glass: "#22324a",
      liquid: "#33507a",
      capColor: "#121418",
      label: "#c7ccd4",
      labelInk: "#0f1520",
      bg: "#101a26",
      glow: "#6b8fc4",
      level: 0.88,
    },
  },
  {
    slug: "bleu-de-chanel-edp",
    name: "Bleu",
    brand: "Chanel",
    concentration: "Eau de Parfum",
    gender: "masculino",
    family: "amaderado",
    house: "disenador",
    year: 2014,
    tagline: "Pomelo, incienso y sándalo: la elegancia de la libertad.",
    description:
      "Un amaderado aromático de gran refinamiento. La frescura del pomelo y la menta se entrelaza con jengibre y jazmín, y descansa en un fondo profundo de incienso, cedro y sándalo.",
    notes: {
      top: ["Pomelo", "Limón", "Menta", "Pimienta rosa"],
      heart: ["Jengibre", "Nuez moscada", "Jazmín"],
      base: ["Incienso", "Vetiver", "Cedro", "Sándalo", "Labdanum"],
    },
    accords: [
      { name: "Amaderado", value: 86 },
      { name: "Cítrico", value: 76 },
      { name: "Aromático", value: 64 },
      { name: "Incienso", value: 58 },
      { name: "Fresco especiado", value: 50 },
    ],
    longevity: 4,
    sillage: 3,
    seasons: ["Todo el año"],
    moment: "Oficina · Cenas",
    sizes: [
      { ml: 50, price: 499 },
      { ml: 100, price: 699 },
    ],
    art: {
      shape: "square",
      cap: "block",
      glass: "#0e1630",
      liquid: "#1a2b5c",
      capColor: "#0b0d14",
      label: "#0b0d14",
      labelInk: "#d9dce6",
      bg: "#0a1022",
      glow: "#4a64b8",
      level: 0.9,
    },
  },
  {
    slug: "ysl-libre-edp",
    name: "Libre",
    brand: "Yves Saint Laurent",
    concentration: "Eau de Parfum",
    gender: "femenino",
    family: "floral",
    house: "disenador",
    year: 2019,
    tagline: "Lavanda francesa y azahar marroquí, en tensión perfecta.",
    description:
      "La libertad en un frasco: la lavanda, tradicionalmente masculina, se funde con un azahar sensual y una vainilla de Madagascar ardiente. Audaz, luminoso, contemporáneo.",
    notes: {
      top: ["Lavanda", "Mandarina", "Grosella negra"],
      heart: ["Lavanda", "Azahar", "Jazmín"],
      base: ["Vainilla de Madagascar", "Almizcle", "Cedro", "Ámbar gris"],
    },
    accords: [
      { name: "Floral blanco", value: 84 },
      { name: "Vainilla", value: 76 },
      { name: "Lavanda", value: 70 },
      { name: "Cítrico", value: 48 },
      { name: "Almizclado", value: 44 },
    ],
    longevity: 4,
    sillage: 4,
    seasons: ["Otoño", "Primavera"],
    moment: "Día y noche",
    sizes: [
      { ml: 50, price: 499 },
      { ml: 90, price: 659 },
    ],
    art: {
      shape: "tower",
      cap: "block",
      glass: "#c9a466",
      liquid: "#e2c07a",
      capColor: "#141210",
      label: "#141210",
      labelInk: "#e6c98b",
      bg: "#cbb895",
      glow: "#fff1c9",
      level: 0.86,
    },
  },
  {
    slug: "lancome-la-vie-est-belle",
    name: "La Vie Est Belle",
    brand: "Lancôme",
    concentration: "Eau de Parfum",
    gender: "femenino",
    family: "gourmand",
    house: "disenador",
    year: 2012,
    tagline: "Iris, praliné y una sonrisa que dura todo el día.",
    description:
      "Una declaración de felicidad: el iris pallida ilumina un corazón floral de jazmín y azahar, sobre un fondo goloso de praliné, vainilla y pachulí.",
    notes: {
      top: ["Grosella negra", "Pera"],
      heart: ["Iris", "Jazmín", "Azahar"],
      base: ["Praliné", "Vainilla", "Pachulí", "Haba tonka"],
    },
    accords: [
      { name: "Dulce", value: 90 },
      { name: "Vainilla", value: 76 },
      { name: "Afrutado", value: 64 },
      { name: "Atalcado", value: 56 },
      { name: "Floral", value: 50 },
    ],
    longevity: 5,
    sillage: 4,
    seasons: ["Otoño", "Invierno", "Primavera"],
    moment: "Día · Celebraciones",
    sizes: [
      { ml: 50, price: 449 },
      { ml: 100, price: 599 },
    ],
    art: {
      shape: "flask",
      cap: "disc",
      glass: "#e4b3ad",
      liquid: "#efc2bb",
      capColor: "#efe9e2",
      label: "#efe9e2",
      labelInk: "#5c3631",
      bg: "#e7cfc9",
      glow: "#fff4ef",
      level: 0.84,
    },
  },
  {
    slug: "mfk-baccarat-rouge-540",
    name: "Baccarat Rouge 540",
    brand: "Maison Francis Kurkdjian",
    concentration: "Eau de Parfum",
    gender: "unisex",
    family: "ambar",
    house: "nicho",
    year: 2015,
    perfumer: "Francis Kurkdjian",
    tagline: "Azafrán y ámbar gris: cristal fundido a la luz del fuego.",
    description:
      "Una alquimia luminosa y mineral. El jazmín y el azafrán se elevan sobre un acorde de amberwood y ámbar gris, con una estela de resina de abeto y cedro que se reconoce a distancia.",
    notes: {
      top: ["Azafrán", "Jazmín"],
      heart: ["Amberwood", "Ámbar gris"],
      base: ["Resina de abeto", "Cedro"],
    },
    accords: [
      { name: "Ámbar", value: 92 },
      { name: "Amaderado", value: 72 },
      { name: "Cálido especiado", value: 64 },
      { name: "Dulce", value: 58 },
      { name: "Mineral", value: 46 },
    ],
    longevity: 5,
    sillage: 5,
    seasons: ["Todo el año"],
    moment: "Noche · Firma personal",
    sizes: [
      { ml: 70, price: 1490 },
      { ml: 200, price: 2990 },
    ],
    badge: "Nicho",
    featured: true,
    art: {
      shape: "facet",
      cap: "dome",
      glass: "#8e2a1a",
      liquid: "#c0432b",
      capColor: "#d9b26a",
      label: "#f1e7da",
      labelInk: "#5a160c",
      bg: "#2c0d08",
      glow: "#ff7a52",
      level: 0.8,
    },
  },
  {
    slug: "tom-ford-tobacco-vanille",
    name: "Tobacco Vanille",
    brand: "Tom Ford",
    concentration: "Eau de Parfum",
    gender: "unisex",
    family: "ambar",
    house: "nicho",
    year: 2007,
    perfumer: "Olivier Gillotin",
    tagline: "Un club londinense: hoja de tabaco, cacao y vainilla.",
    description:
      "Opulento y cálido, como un sillón de cuero junto al fuego. Hojas de tabaco y especias abren paso a vainilla, cacao y haba tonka, sobre un fondo de frutos secos y maderas.",
    notes: {
      top: ["Hoja de tabaco", "Notas especiadas"],
      heart: ["Vainilla", "Cacao", "Haba tonka", "Flor de tabaco"],
      base: ["Frutos secos", "Notas amaderadas"],
    },
    accords: [
      { name: "Tabaco", value: 92 },
      { name: "Vainilla", value: 84 },
      { name: "Dulce", value: 70 },
      { name: "Cálido especiado", value: 64 },
      { name: "Cacao", value: 48 },
    ],
    longevity: 5,
    sillage: 4,
    seasons: ["Otoño", "Invierno"],
    moment: "Noche · Frío",
    sizes: [
      { ml: 50, price: 1290 },
      { ml: 100, price: 1790 },
    ],
    art: {
      shape: "square",
      cap: "block",
      glass: "#4a2611",
      liquid: "#7a3f19",
      capColor: "#5a3a22",
      label: "#d8c3a0",
      labelInk: "#2a160a",
      bg: "#1e1108",
      glow: "#d58a46",
      level: 0.86,
    },
  },
  {
    slug: "creed-aventus",
    name: "Aventus",
    brand: "Creed",
    concentration: "Eau de Parfum",
    gender: "masculino",
    family: "amaderado",
    house: "nicho",
    year: 2010,
    tagline: "Piña, abedul ahumado y musgo: el triunfo hecho aroma.",
    description:
      "Una leyenda moderna. La piña y la grosella negra abren con energía; el abedul ahumado y el pachulí construyen carácter; el almizcle y el musgo de roble firman la victoria.",
    notes: {
      top: ["Piña", "Bergamota", "Grosella negra", "Manzana"],
      heart: ["Abedul", "Pachulí", "Jazmín marroquí", "Rosa"],
      base: ["Almizcle", "Musgo de roble", "Ámbar gris", "Vainilla"],
    },
    accords: [
      { name: "Afrutado", value: 86 },
      { name: "Amaderado", value: 76 },
      { name: "Ahumado", value: 64 },
      { name: "Almizclado", value: 56 },
      { name: "Musgoso", value: 46 },
    ],
    longevity: 4,
    sillage: 4,
    seasons: ["Primavera", "Verano", "Otoño"],
    moment: "Día · Negocios",
    sizes: [
      { ml: 50, price: 1490 },
      { ml: 100, price: 1990 },
    ],
    badge: "Leyenda",
    art: {
      shape: "cylinder",
      cap: "block",
      glass: "#2a2a2a",
      liquid: "#d9d0b2",
      capColor: "#c2c4c8",
      label: "#c2c4c8",
      labelInk: "#151515",
      bg: "#1a1a1a",
      glow: "#cfc6a8",
      level: 0.84,
    },
  },
  {
    slug: "rabanne-1-million",
    name: "1 Million",
    brand: "Rabanne",
    concentration: "Eau de Toilette",
    gender: "masculino",
    family: "ambar",
    house: "disenador",
    year: 2008,
    tagline: "Mandarina sanguina, canela y cuero dorado.",
    description:
      "Un lingote de pura seducción. Mandarina sanguina y menta abren con brillo; canela y rosa calientan el corazón; el cuero y el ámbar dejan una estela imposible de olvidar.",
    notes: {
      top: ["Mandarina sanguina", "Pomelo", "Menta"],
      heart: ["Canela", "Notas especiadas", "Rosa"],
      base: ["Ámbar", "Cuero", "Notas amaderadas", "Pachulí"],
    },
    accords: [
      { name: "Cálido especiado", value: 86 },
      { name: "Cuero", value: 70 },
      { name: "Dulce", value: 66 },
      { name: "Ámbar", value: 60 },
      { name: "Cítrico", value: 48 },
    ],
    longevity: 4,
    sillage: 4,
    seasons: ["Otoño", "Invierno"],
    moment: "Noche · Fiesta",
    sizes: [
      { ml: 100, price: 379 },
      { ml: 200, price: 499 },
    ],
    art: {
      shape: "square",
      cap: "block",
      glass: "#b48a2e",
      liquid: "#d9ae4a",
      capColor: "#e6c46a",
      label: "#e6c46a",
      labelInk: "#3a2a08",
      bg: "#221a08",
      glow: "#ffd36b",
      level: 0.88,
    },
  },
  {
    slug: "armaf-club-de-nuit-intense",
    name: "Club de Nuit Intense",
    brand: "Armaf",
    concentration: "Eau de Toilette",
    gender: "masculino",
    family: "amaderado",
    house: "arabe",
    year: 2015,
    tagline: "Limón, abedul y almizcle: noche cerrada, traje negro.",
    description:
      "Afrutado, ahumado y elegante. Un arranque vibrante de limón y piña, un corazón de abedul y jazmín, y un fondo de almizcle y ámbar gris con gran proyección.",
    notes: {
      top: ["Limón", "Piña", "Bergamota", "Grosella negra", "Manzana"],
      heart: ["Abedul", "Jazmín", "Rosa"],
      base: ["Almizcle", "Ámbar gris", "Pachulí", "Vainilla"],
    },
    accords: [
      { name: "Cítrico", value: 82 },
      { name: "Ahumado", value: 74 },
      { name: "Afrutado", value: 70 },
      { name: "Amaderado", value: 62 },
      { name: "Almizclado", value: 50 },
    ],
    longevity: 5,
    sillage: 5,
    seasons: ["Primavera", "Otoño"],
    moment: "Noche · Eventos",
    sizes: [{ ml: 105, price: 199 }],
    art: {
      shape: "tower",
      cap: "block",
      glass: "#121212",
      liquid: "#2b2b2b",
      capColor: "#b9bcc2",
      label: "#b9bcc2",
      labelInk: "#0e0e0e",
      bg: "#111111",
      glow: "#9aa0ad",
      level: 0.9,
    },
  },
  {
    slug: "carolina-herrera-good-girl",
    name: "Good Girl",
    brand: "Carolina Herrera",
    concentration: "Eau de Parfum",
    gender: "femenino",
    family: "floral",
    house: "disenador",
    year: 2016,
    tagline: "Nardo y cacao: la dualidad entre luz y sombra.",
    description:
      "Un floral oriental de contrastes. Almendra y café abren con misterio; nardo y jazmín sambac iluminan el corazón; haba tonka y cacao cierran con una sensualidad oscura.",
    notes: {
      top: ["Almendra", "Café", "Bergamota", "Limón"],
      heart: ["Nardo", "Jazmín sambac", "Azahar", "Rosa búlgara"],
      base: ["Haba tonka", "Cacao", "Vainilla", "Praliné", "Sándalo"],
    },
    accords: [
      { name: "Floral blanco", value: 84 },
      { name: "Dulce", value: 76 },
      { name: "Cacao", value: 62 },
      { name: "Atalcado", value: 50 },
      { name: "Café", value: 44 },
    ],
    longevity: 4,
    sillage: 4,
    seasons: ["Otoño", "Invierno"],
    moment: "Noche · Citas",
    sizes: [
      { ml: 50, price: 469 },
      { ml: 80, price: 589 },
    ],
    art: {
      shape: "obelisk",
      cap: "sphere",
      glass: "#172248",
      liquid: "#22337a",
      capColor: "#d3ae62",
      label: "#d3ae62",
      labelInk: "#0e1430",
      bg: "#0d1430",
      glow: "#7c8fe0",
      level: 0.86,
    },
  },
  {
    slug: "lattafa-asad",
    name: "Asad",
    brand: "Lattafa",
    concentration: "Eau de Parfum",
    gender: "masculino",
    family: "ambar",
    house: "arabe",
    year: 2021,
    tagline: "Pimienta negra, tabaco y café: el rugido del león.",
    description:
      "Especiado y profundo. Pimienta negra y piña se encienden sobre tabaco; un corazón de café e iris; un fondo de ámbar, maderas secas y vainilla que perdura toda la noche.",
    notes: {
      top: ["Pimienta negra", "Piña", "Tabaco"],
      heart: ["Café", "Iris", "Pachulí"],
      base: ["Ámbar", "Maderas secas", "Benjuí", "Vainilla", "Labdanum"],
    },
    accords: [
      { name: "Cálido especiado", value: 88 },
      { name: "Ámbar", value: 74 },
      { name: "Tabaco", value: 62 },
      { name: "Vainilla", value: 56 },
      { name: "Amaderado", value: 48 },
    ],
    longevity: 5,
    sillage: 4,
    seasons: ["Otoño", "Invierno"],
    moment: "Noche · Frío",
    sizes: [{ ml: 100, price: 159 }],
    art: {
      shape: "facet",
      cap: "ornate",
      glass: "#16120c",
      liquid: "#3b2a14",
      capColor: "#c9a24f",
      label: "#c9a24f",
      labelInk: "#16120c",
      bg: "#140f08",
      glow: "#e0a94a",
      level: 0.86,
    },
  },
];

export function getProduct(slug: string) {
  return products.find((p) => p.slug === slug);
}

export function minPrice(p: Product) {
  return Math.min(...p.sizes.map((s) => s.price));
}

export function relatedProducts(p: Product, n = 4) {
  return products
    .filter((x) => x.slug !== p.slug)
    .map((x) => ({
      x,
      score:
        (x.family === p.family ? 3 : 0) +
        (x.gender === p.gender ? 1 : 0) +
        (x.house === p.house ? 1 : 0) +
        x.notes.base.filter((n) => p.notes.base.includes(n)).length,
    }))
    .sort((a, b) => b.score - a.score)
    .slice(0, n)
    .map((r) => r.x);
}

export const FREE_SHIPPING_FROM = 350;
