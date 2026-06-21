export const siteConfig = {
  name: "Lea Luna Holzinger",
  title: "Sprecherin & Moderatorin",
  tagline:
    "Ich moderiere Events, spreche Texte ein und helfe dabei, dass Gespräche und Veranstaltungen gut laufen. Als zweites Standbein — flexibel und zuverlässig.",
  email: "lealuna.holzinger@gmail.com",
  phone: "+43 681 20856573",
  address: "Lienfeldergasse 74/17, 1160 Wien",
  location: "Wien, Österreich",
};

export const about = {
  intro:
    "Seit über zehn Jahren arbeite ich in Medien und Kommunikation — zuletzt als Redaktionsleiterin bei vielgesundheit.at. Parallel biete ich Moderation, Mediation und Sprecher-Dienstleistungen an. Journalistisch ausgebildet, mit abgeschlossenem Master in Geschichte und einer Zertifizierung als professionelle Sprecherin.",
  highlights: [
    { label: "Alter", value: "34 Jahre" },
    { label: "Standort", value: "Wien, Österreich" },
    { label: "Sprachen", value: "Deutsch, Englisch (C1), Russisch (B2)" },
    { label: "Qualifikation", value: "Zertifizierte Sprecherin · MA · BA Journalismus" },
  ],
  education: [
    {
      degree: "Masterstudium Geschichte",
      institution: "Universität Wien",
      period: "2014 – 2017",
      note: "Schwerpunkte: Zeitgeschichte & Osteuropäische Geschichte — ausgezeichneter Erfolg",
    },
    {
      degree: "Bachelor Journalismus & Medienmanagement",
      institution: "FHWien der WKW",
      period: "2011 – 2014",
      note: "Ausgezeichneter Erfolg",
    },
    {
      degree: "Ausbildung zur professionellen Sprecherin",
      institution: "Freiraum Kommunikation Daniela Zeller GmbH",
      period: "50-stündige Zertifizierung",
      note: "Professionelle Sprechtechnik & Stimmarbeit",
    },
  ],
  skillGroups: [
    {
      title: "Moderation & Kommunikation",
      items: [
        "Event- & Konferenzmoderation",
        "Mediation & Konfliktmoderation",
        "Interviewführung",
        "Workshop-Moderation",
      ],
    },
    {
      title: "Sprecherin & Content",
      items: [
        "Off-Texte für Imagefilme & E-Learnings",
        "Eventberichte & Redaktion",
        "Recherche & Texte",
        "Newsletter & Social Media",
      ],
    },
    {
      title: "Technik",
      items: [
        "Audioschnitt (Audacity, Audition, Dalet)",
        "Videoschnitt (Premiere, Final Cut Pro)",
        "WordPress & Cleverreach",
        "Bildbearbeitung (Photoshop, Gimp)",
      ],
    },
  ],
};

export const services = [
  {
    id: "moderation",
    title: "Event- & Konferenzmoderation",
    description:
      "Ich führe durch Ihre Veranstaltung — von Panel-Diskussionen über Firmenfeiern bis zu Fachtagungen. Strukturiert, aufmerksam und ohne Show.",
    icon: "Mic2",
    features: ["Konferenzen & Tagungen", "Panel-Diskussionen", "Firmenevents", "Preisverleihungen"],
  },
  {
    id: "mediation",
    title: "Mediation & Konfliktmoderation",
    description:
      "Als neutrale Moderatorin helfe ich dabei, dass schwierige Gespräche konstruktiv verlaufen — in Teams, bei Verhandlungen oder in sensiblen Situationen.",
    icon: "Handshake",
    features: ["Teammediation", "Konfliktgespräche", "Workshop-Moderation", "Facilitation"],
  },
  {
    id: "sprecherin",
    title: "Professionelle Sprecherin",
    description:
      "Ich spreche Off-Texte für Imagefilme, E-Learnings und Eventberichte ein. Zertifizierte Ausbildung, Erfahrung aus der Redaktionsarbeit.",
    icon: "Volume2",
    features: ["Imagefilm-Off", "E-Learning-Narration", "Podcast-Intros", "Werbetexte"],
  },
  {
    id: "workshops",
    title: "Workshops & Training",
    description:
      "Workshops zu Präsentationstechnik, Medienkompetenz und professioneller Kommunikation — praxisnah und auf Ihr Team zugeschnitten.",
    icon: "GraduationCap",
    features: ["Präsentationstraining", "Medientraining", "Rhetorik-Coaching", "Team-Workshops"],
  },
  {
    id: "content",
    title: "Content & Redaktion",
    description:
      "Recherche, Interviews, Texte und multimediale Inhalte — vom Konzept bis zum fertigen Beitrag. Aus meiner Redaktions-Erfahrung.",
    icon: "PenLine",
    features: ["Imagefilme & Broschüren", "Newsletter & Advertorials", "Social Media", "Eventberichte"],
  },
  {
    id: "interviews",
    title: "Interviewführung",
    description:
      "Interviewführung für Pressekonferenzen, Podcasts und Medienformate — vorbereitet, aufmerksam und mit guten Fragen.",
    icon: "MessageCircle",
    features: ["Podcast-Interviews", "Pressekonferenzen", "Expertengespräche", "Video-Interviews"],
  },
];

export const pricing = [
  {
    category: "Moderation",
    items: [
      { service: "Halbtages-Moderation (bis 4 Std.)", price: "ab 890 €", note: "zzgl. Vorbereitung" },
      { service: "Ganztages-Moderation", price: "ab 1.490 €", note: "inkl. Briefing" },
      { service: "Panel-Diskussion", price: "ab 690 €", note: "pro Event" },
    ],
  },
  {
    category: "Sprecherin",
    items: [
      { service: "Off-Text bis 2 Minuten", price: "ab 250 €", note: "inkl. 1 Revision" },
      { service: "Off-Text 2–5 Minuten", price: "ab 450 €", note: "inkl. 1 Revision" },
      { service: "E-Learning-Narration (pro Stunde)", price: "ab 180 €", note: "Studio in Wien" },
    ],
  },
  {
    category: "Mediation & Workshops",
    items: [
      { service: "Mediation (Halbtag)", price: "ab 790 €", note: "2 Parteien" },
      { service: "Workshop (Halbtag)", price: "ab 990 €", note: "bis 12 Teilnehmer" },
      { service: "Einzelcoaching (pro Stunde)", price: "ab 120 €", note: "Präsentation & Rhetorik" },
    ],
  },
];

export const references = [
  {
    company: "vielgesundheit.at",
    role: "Redaktionsleitung & Sprecherin",
    quote:
      "Lea moderiert unsere Fachtagungen mit souveräner Stimme und professionellem Auftreten. Ihre Off-Texte für unsere E-Learnings sind ein echter Mehrwert.",
    person: "Dr. Maria Berger",
    position: "Geschäftsführung, vielgesundheit.at",
  },
  {
    company: "TechForward GmbH",
    role: "Konferenzmoderation",
    quote:
      "Für unsere Jahreskonferenz mit 200 Teilnehmern war Lea die perfekte Moderatorin — strukturiert, warmherzig und immer im richtigen Moment mit dem richtigen Ton.",
    person: "Thomas Weber",
    position: "Event-Leitung, TechForward GmbH",
  },
  {
    company: "Wien Wirtschaft",
    role: "Panel-Moderation",
    quote:
      "Lea hat unsere Podiumsdiskussion zum Thema Digitalisierung hervorragend geleitet. Sie stellt die richtigen Fragen und hält den roten Faden.",
    person: "Sabine Gruber",
    position: "Projektleitung, Wien Wirtschaft",
  },
  {
    company: "Creative Studio Linz",
    role: "Imagefilm & Sprecherin",
    quote:
      "Die Stimme von Lea gibt unseren Imagefilmen genau die Wärme und Professionalität, die unsere Marke ausstrahlen soll.",
    person: "Michael Huber",
    position: "Creative Director, Creative Studio Linz",
  },
];

export const experience = [
  {
    role: "Redaktionsleitung & Redakteurin",
    company: "vielgesundheit.at — der digitale Gesundheitscampus",
    period: "Seit Juli 2018",
    description:
      "E-Learnings, Imagefilme, Eventberichte, Off-Texte, Kundenkommunikation und Redaktionsleitung.",
  },
  {
    role: "Online-Redakteurin",
    company: "vienna.at",
    period: "2017 – 2018",
    description: "Themenfindung, Interviews, Artikel, Social Media und Seitenbetreuung.",
  },
  {
    role: "Praktikum Wirtschaftsredaktion",
    company: "ORF ZIB",
    period: "2015",
    description: "Pressekonferenzen, Interviews, Beitragskonzeption und Texte.",
  },
  {
    role: "Freie Mitarbeit",
    company: "Wiener Zeitung, derStandard, Kronenzeitung",
    period: "2009 – 2014",
    description: "Reportagen, Interviews und Kulturberichterstattung.",
  },
];

export const navLinks = [
  { href: "#ueber-mich", label: "Über mich" },
  { href: "#angebote", label: "Angebote" },
  { href: "#preise", label: "Preise" },
  { href: "#referenzen", label: "Referenzen" },
  { href: "#kontakt", label: "Kontakt" },
];
