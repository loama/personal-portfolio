import type { HomeActId } from "./home";

type Heading = { kicker: string; lines: string[] };
type Statement = Heading & { body: string };

type Copy = {
  title: string;
  enter: string;
  enterNote: string;
  menu: string;
  close: string;
  cv: string;
  language: string;
  listen: string;
  heroKicker: string;
  chapters: string;
  chapterLabels: Record<HomeActId, string>;
  storyTitle: string;
  roleAt: string;
  more: string;
  amilozSplit: { label: string; words: string[] };
  yc: Statement;
  beforeFundraising: Statement;
  raised: Statement & { aside: string };
  supervisor: Heading;
  nixtlaSpread: { title: string[]; spaced: string };
  nixtla: Heading;
  constructorTitle: { lines: string[] };
  credo: Heading;
  next: { kicker: string; lines: string[]; body: string };
  footer: { write: string; agents: string; links: string; home: string; images: string };
  nav: { story: string; founding: string; supervisor: string; nixtla: string; contact: string };
};

export const v3Copy: Record<"en" | "es", Copy> = {
  en: {
    title: "Poster version",
    enter: "Enter",
    enterNote: "With sound: Parachute by Paul Kalkbrenner",
    menu: "Menu",
    close: "Close",
    cv: "CV",
    language: "Language",
    listen: "Listen",
    heroKicker: "Paul Kalkbrenner",
    chapters: "Chapters",
    chapterLabels: { "first-products": "I. First products", founding: "II. Founding", "building-with-ai": "III. Building with AI" },
    storyTitle: "The story",
    roleAt: "at",
    more: "More about this work",
    amilozSplit: { label: "2021, amiloz", words: ["20", "AMI", "21", "LOZ"] },
    yc: { kicker: "2022", lines: ["Y Combinator", "W22"], body: "We went through Y Combinator W22 and served hundreds of business customers." },
    beforeFundraising: { kicker: "2021", lines: ["Built the first API,", "website and apps", "before", "fundraising."], body: "iOS, Android and web apps for customers, warehouses and deliveries, plus the internal tools and analytics." },
    raised: { kicker: "amiloz", lines: ["We raised", "more than", "USD 3.5", "million"], aside: "with a team of seven", body: "I hired and led the technology team of seven, in a company of 80 people." },
    supervisor: { kicker: "Founder, 2023", lines: ["Super", "visor"] },
    nixtlaSpread: { title: ["Time", "series"], spaced: "Nixtla" },
    nixtla: { kicker: "Nixtla", lines: ["The first", "web engineer", "at Nixtla."] },
    constructorTitle: { lines: ["Construc", "tor"] },
    credo: { kicker: "Since 2015", lines: ["I build the", "first version.", "Then the team", "that keeps", "building it."] },
    next: { kicker: "Now", lines: ["What are", "we building", "next?"], body: "Building something, hiring, or just curious about Supervisor? Email or WhatsApp is the fastest way." },
    footer: { write: "Write to me", agents: "For agents", links: "Elsewhere", home: "Home", images: "The landscapes are illustrations." },
    nav: { story: "The story", founding: "Founding", supervisor: "Supervisor", nixtla: "Nixtla", contact: "Contact" },
  },
  es: {
    title: "Versión póster",
    enter: "Entrar",
    enterNote: "Con sonido: Parachute de Paul Kalkbrenner",
    menu: "Menú",
    close: "Cerrar",
    cv: "CV",
    language: "Idioma",
    listen: "Escuchar",
    heroKicker: "Paul Kalkbrenner",
    chapters: "Capítulos",
    chapterLabels: { "first-products": "I. Primeros productos", founding: "II. Fundar", "building-with-ai": "III. Construir con IA" },
    storyTitle: "La historia",
    roleAt: "en",
    more: "Más sobre este trabajo",
    amilozSplit: { label: "2021, amiloz", words: ["20", "AMI", "21", "LOZ"] },
    yc: { kicker: "2022", lines: ["Y Combinator", "W22"], body: "Pasamos por Y Combinator W22 y atendimos a cientos de clientes empresariales." },
    beforeFundraising: { kicker: "2021", lines: ["La primera API,", "el sitio y las apps,", "antes de", "levantar capital."], body: "Apps de iOS, Android y web para clientes, almacenes y reparto, además de las herramientas internas y la analítica." },
    raised: { kicker: "amiloz", lines: ["Levantamos", "más de", "USD 3.5", "millones"], aside: "con un equipo de siete", body: "Contraté y dirigí al equipo de tecnología de siete personas, en una empresa de 80 empleados." },
    supervisor: { kicker: "Fundador, 2023", lines: ["Super", "visor"] },
    nixtlaSpread: { title: ["Series de", "tiempo"], spaced: "Nixtla" },
    nixtla: { kicker: "Nixtla", lines: ["El primer", "ingeniero web", "de Nixtla."] },
    constructorTitle: { lines: ["Construc", "tor"] },
    credo: { kicker: "Desde 2015", lines: ["Construyo la", "primera versión.", "Después, el", "equipo que la", "sigue construyendo."] },
    next: { kicker: "Ahora", lines: ["¿Qué", "construimos", "después?"], body: "¿Estás construyendo algo, contratando o te da curiosidad Supervisor? Correo o WhatsApp son lo más rápido." },
    footer: { write: "Escríbeme", agents: "Para agentes", links: "En otros sitios", home: "Inicio", images: "Los paisajes son ilustraciones." },
    nav: { story: "La historia", founding: "Fundar", supervisor: "Supervisor", nixtla: "Nixtla", contact: "Contacto" },
  },
};
