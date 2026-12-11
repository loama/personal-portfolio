import type { HomeActId } from "./home";

type Copy = {
  nickname: string;
  greeting: string;
  role: string;
  since: string;
  navigation: string;
  menu: string;
  close: string;
  links: { work: string; path: string; agents: string; contact: string };
  chapters: string;
  acts: Record<HomeActId, { title: string; kicker: string }>;
  now: string;
  downloadPdf: string;
  fullCv: string;
  email: string;
  statement: [string, string];
  figure: string;
  contactFigure: string;
  stats: { value: string; label: string }[];
  foundingStats: { value: string; label: string }[];
  workKicker: string;
  workTitle: string;
  projectRole: Record<"supervisor" | "constructor" | "live-transit", string>;
  visit: string;
  pathTitle: string;
  more: string;
  publicWork: string;
  background: string;
  programs: string;
  tools: string;
  languages: string;
  agentsKicker: string;
  agentsTitle: string;
  agentsBody: string;
  agentsGuide: string;
  contactKicker: string;
  contactTitle: string;
  contactBody: string;
  privacy: string;
  source: string;
  storyVersion: string;
  employeeCv: string;
  footer: string;
  ycNote: string;
  platanusNote: string;
  outdoorsAlt: string;
  roleAt: string;
  language: string;
  backToTop: string;
  player: {
    open: string;
    pause: string;
    close: string;
    title: string;
    note: string;
    spotify: string;
    frame: string;
  };
};

export const homeCopy: Record<"en" | "es", Copy> = {
  en: {
    nickname: "you can call me Edu",
    greeting: "Hi, I'm Edu.",
    role: "Founder and full stack AI engineer",
    since: "Building products since 2015",
    navigation: "Main",
    menu: "Menu",
    close: "Close",
    links: { work: "Work", path: "Path", agents: "Agents", contact: "Contact" },
    chapters: "Chapters",
    acts: {
      "first-products": { title: "First products", kicker: "Act I" },
      founding: { title: "Founding", kicker: "Act II" },
      "building-with-ai": { title: "Building with AI", kicker: "Act III" },
    },
    now: "now",
    downloadPdf: "Download CV",
    fullCv: "Full CV",
    email: "Write to me",
    statement: ["I build the first version.", "Then the team that keeps building it."],
    figure: "Fig. 01, outside",
    contactFigure: "Fig. 02, studio",
    stats: [
      { value: "2015", label: "Shipping software since" },
      { value: "3.5M+", label: "USD raised by amiloz" },
      { value: "W22", label: "Y Combinator batch" },
      { value: "7", label: "People on the tech team I hired and led" },
    ],
    foundingStats: [
      { value: "W22", label: "Y Combinator" },
      { value: "3.5M+", label: "USD raised" },
      { value: "80", label: "People at the company" },
      { value: "7", label: "In the tech team I led" },
    ],
    workKicker: "On my desk right now",
    workTitle: "Now building",
    projectRole: { supervisor: "Founder", constructor: "A Supervisor product", "live-transit": "Open source side project" },
    visit: "Visit",
    pathTitle: "The path",
    more: "More about this work",
    publicWork: "Selected public work",
    background: "Background",
    programs: "Programs",
    tools: "Tools",
    languages: "Languages",
    agentsKicker: "For people and agents",
    agentsTitle: "Machines read this too",
    agentsBody: "The same profile is a JSON API, a PDF and an MCP server. No account, no key.",
    agentsGuide: "Agent guide",
    contactKicker: "Contact",
    contactTitle: "Say hi",
    contactBody: "Building something, hiring, or just curious about Supervisor? Email or WhatsApp is the fastest way.",
    privacy: "Privacy",
    source: "Source code",
    storyVersion: "Story version",
    employeeCv: "Employee CV",
    footer: "Footer",
    ycNote: "amiloz cofounder",
    platanusNote: "2023 cohort",
    outdoorsAlt: "Eduardo López smiling outdoors",
    roleAt: "at",
    language: "Language",
    backToTop: "Back to top",
    player: {
      open: "Play Parachute by Paul Kalkbrenner",
      pause: "Pause Parachute",
      close: "Close player",
      title: "Soundtrack",
      note: "Spotify plays the full track when you are signed in, and a preview otherwise.",
      spotify: "Open in Spotify",
      frame: "Spotify player: Parachute by Paul Kalkbrenner",
    },
  },
  es: {
    nickname: "puedes llamarme Edu",
    greeting: "Hola, soy Edu.",
    role: "Fundador e ingeniero full stack de IA",
    since: "Creo productos desde 2015",
    navigation: "Principal",
    menu: "Menú",
    close: "Cerrar",
    links: { work: "Trabajo", path: "Trayectoria", agents: "Agentes", contact: "Contacto" },
    chapters: "Capítulos",
    acts: {
      "first-products": { title: "Primeros productos", kicker: "Acto I" },
      founding: { title: "Fundar", kicker: "Acto II" },
      "building-with-ai": { title: "Construir con IA", kicker: "Acto III" },
    },
    now: "hoy",
    downloadPdf: "Descargar CV",
    fullCv: "CV completo",
    email: "Escríbeme",
    statement: ["Construyo la primera versión.", "Después, el equipo que la sigue construyendo."],
    figure: "Fig. 01, al aire libre",
    contactFigure: "Fig. 02, estudio",
    stats: [
      { value: "2015", label: "Lanzando software desde" },
      { value: "3.5M+", label: "USD levantados por amiloz" },
      { value: "W22", label: "Generación de Y Combinator" },
      { value: "7", label: "Personas en el equipo de tecnología que contraté y dirigí" },
    ],
    foundingStats: [
      { value: "W22", label: "Y Combinator" },
      { value: "3.5M+", label: "USD levantados" },
      { value: "80", label: "Personas en la empresa" },
      { value: "7", label: "En el equipo de tecnología que dirigí" },
    ],
    workKicker: "En mi mesa ahora mismo",
    workTitle: "Construyendo",
    projectRole: { supervisor: "Fundador", constructor: "Un producto de Supervisor", "live-transit": "Proyecto personal de código abierto" },
    visit: "Visitar",
    pathTitle: "El camino",
    more: "Más sobre este trabajo",
    publicWork: "Trabajo público seleccionado",
    background: "Formación",
    programs: "Programas",
    tools: "Herramientas",
    languages: "Idiomas",
    agentsKicker: "Para personas y agentes",
    agentsTitle: "Las máquinas también lo leen",
    agentsBody: "El mismo perfil es una API JSON, un PDF y un servidor MCP. Sin cuenta ni clave.",
    agentsGuide: "Guía para agentes",
    contactKicker: "Contacto",
    contactTitle: "Hablemos",
    contactBody: "¿Construyes algo, buscas a alguien o te da curiosidad Supervisor? Correo o WhatsApp es lo más rápido.",
    privacy: "Privacidad",
    source: "Código fuente",
    storyVersion: "Versión historia",
    employeeCv: "CV de empleado",
    footer: "Pie de página",
    ycNote: "Cofundador de amiloz",
    platanusNote: "Generación 2023",
    outdoorsAlt: "Eduardo López sonriendo al aire libre",
    roleAt: "en",
    language: "Idioma",
    backToTop: "Volver arriba",
    player: {
      open: "Escuchar Parachute de Paul Kalkbrenner",
      pause: "Pausar Parachute",
      close: "Cerrar reproductor",
      title: "Banda sonora",
      note: "Spotify reproduce la canción completa si tienes sesión iniciada y un adelanto si no.",
      spotify: "Abrir en Spotify",
      frame: "Reproductor de Spotify: Parachute de Paul Kalkbrenner",
    },
  },
};
