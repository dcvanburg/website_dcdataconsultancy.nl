// Central content file — single source of truth for all copy.
// Positioning (2026-12): product first, AI on your own company data.
// Freelance hourly work (data/analytics/AI engineer, data analist) is secondary.
// DC Data Consultancy: actief sinds 2021, ervaring sinds 2016.

export const siteConfig = {
  name: "DC Data Consultancy",
  shortName: "DC Data",
  tagline: "Senior Data Consultancy",
  proposition:
    "Wij brengen al je bedrijfsdata samen in je eigen cloud, zodat je vragen kunt stellen in ChatGPT, Copilot of Claude. Live binnen 2 weken.",
  url: "https://www.dcdataconsultancy.nl",
  email: "dennis@dcdataconsultancy.nl",
  linkedin: "https://www.linkedin.com/in/dennisvanburg/",
  city: "Breda",
  country: "Nederland",
  region: "Noord-Brabant",
  postalCode: "4811",
  foundedYear: 2021,
  experienceSince: 2016,
  copyright: `© ${new Date().getFullYear()} DC Data Consultancy. KvK Breda.`,
} as const;

export const navigation = [
  { label: "Diensten", href: "/diensten" },
  { label: "Data Engineering", href: "/diensten/data-engineering" },
  { label: "AI-interface", href: "/diensten/ai-interface" },
  { label: "Over Dennis", href: "/over-dennis" },
  { label: "Contact", href: "/#contact" },
] as const;

export const footerNav = {
  diensten: [
    { label: "Data Engineering", href: "/diensten/data-engineering" },
    { label: "Data Analytics", href: "/diensten/data-analytics" },
    { label: "Analytics Engineering", href: "/diensten/analytics-engineering" },
    { label: "AI-interface (MCP & semantic layer)", href: "/diensten/ai-interface" },
  ],
  bedrijf: [
    { label: "Voorbeelden", href: "/voorbeelden" },
    { label: "Over Dennis", href: "/over-dennis" },
    { label: "Insights", href: "/blog" },
    { label: "Contact", href: "/#contact" },
  ],
} as const;

// ─────────────────────────────────────────────────────────────────────────────
// HOMEPAGE
// ─────────────────────────────────────────────────────────────────────────────

export const hero = {
  badge: "AI OP JE EIGEN BEDRIJFSDATA",
  heading: "Chat met al je bedrijfsdata.",
  subheading:
    "Wij brengen je ERP, boekhouding, webshop en CRM samen op één plek, in je eigen cloud. Daarna stel je je vragen gewoon in ChatGPT, Copilot of Claude. Live binnen 2 weken.",
  primaryCta: { label: "Plan een intake", href: "/#contact" },
  secondaryCta: { label: "Bekijk voorbeeldvragen", href: "/voorbeelden" },
  trustBar: {
    label: "Werkt in elk AI-model dat MCP ondersteunt",
    items: ["ChatGPT", "Microsoft Copilot", "Claude", "Gemini", "Mistral"],
  },
  // Clickable chat demo in the hero. Labelled as example; figures are not client data.
  chat: {
    label: "Voorbeeld",
    hint: "Kies een vraag",
    examples: [
      {
        short: "Marge per kanaal",
        question: "Wat is onze brutomarge per verkoopkanaal deze maand, vergeleken met vorige maand?",
        rows: [
          { label: "Webshop", value: "58%", delta: "+2 pt" },
          { label: "Zakelijke klanten", value: "41%", delta: "−1 pt" },
          { label: "Marketplaces", value: "33%", delta: "0 pt" },
        ],
        conclusion: "De daling bij zakelijke klanten komt vooral door hogere kortingen op twee grote orders.",
        source: "ERP en boekhouding · bijgewerkt vannacht",
      },
      {
        short: "Kosten",
        question: "Welke kosten waren vorige maand hoger dan gemiddeld dit jaar?",
        rows: [
          { label: "Transport", value: "€ 18.400", delta: "+32%" },
          { label: "Marketing", value: "€ 26.100", delta: "+21%" },
          { label: "Inhuur personeel", value: "€ 9.800", delta: "+15%" },
        ],
        conclusion: "Transport stijgt door extra spoedleveringen in de laatste week van de maand.",
        source: "Exact Online · grootboek",
      },
      {
        short: "Wat bestellen?",
        question: "Wat moeten we deze week bestellen, per artikel?",
        rows: [
          { label: "Hoodie zwart M", value: "120 stuks", delta: "nog 9 dagen" },
          { label: "Jas navy L", value: "80 stuks", delta: "nog 14 dagen" },
          { label: "T-shirt wit L", value: "60 stuks", delta: "nog 18 dagen" },
        ],
        conclusion:
          "Berekend op de verkoop van de afgelopen 12 weken, hetzelfde seizoen vorig jaar en 4 weken levertijd. Bestel je later dan vrijdag, dan raakt de hoodie uitverkocht.",
        source: "ERP · voorraad, verkoop en levertijden",
      },
      {
        short: "Verkoopprognose",
        question: "Hoeveel gaan we deze maand verkopen, per artikel?",
        rows: [
          { label: "T-shirt wit", value: "1.150 stuks", delta: "−4%" },
          { label: "Hoodie zwart", value: "640 stuks", delta: "+12%" },
          { label: "Jas navy", value: "210 stuks", delta: "+38%" },
        ],
        conclusion:
          "Verwachting op basis van de verkoop tot nu toe en dezelfde maand vorig jaar. De jas stijgt door de campagne die vorige week startte.",
        source: "Webshop en ERP · prognose ververst vannacht",
      },
      {
        short: "Bestelling opzoeken",
        question: "Geef me de informatie van bestelling 100-48213.",
        rows: [
          { label: "Status", value: "Verzonden", delta: "12 nov" },
          { label: "Bedrag", value: "€ 1.284,50", delta: "betaald" },
          { label: "Regels", value: "6 artikelen", delta: "1 retour" },
        ],
        conclusion:
          "Klant Van Dijk Installatie. Eén artikel is retour gemeld via het retourplatform, de creditnota is nog niet geboekt.",
        source: "ERP, boekhouding en retourplatform",
      },
      {
        short: "Advertenties",
        question: "Wat levert elke euro aan advertenties per kanaal op?",
        rows: [
          { label: "Google Ads", value: "€ 5,10", delta: "+0,30" },
          { label: "Meta", value: "€ 3,40", delta: "−0,60" },
          { label: "Marketplace-advertenties", value: "€ 2,20", delta: "0,00" },
        ],
        conclusion: "Meta levert al drie maanden minder op. Google Ads haalt per euro de meeste omzet.",
        source: "Advertentieplatforms en webshop",
      },
    ],
  },
} as const;

export const aboutSection = {
  sectionId: "over-dennis",
  eyebrow: "Wie ben ik",
  heading: "Dennis van Burg, senior data specialist.",
  role: "Eigenaar · Senior Data Specialist",
  bio: [
    "Sinds 2016 werk ik in data, sinds 2021 met DC Data Consultancy. Ik ontwerp, bouw en denk mee, samen met je team, door heel Nederland.",
  ],
  // highlights are only rendered on /over-dennis.
  highlights: [
    { value: "10+", label: "jaar ervaring in data" },
    { value: "2021", label: "DC Data Consultancy gestart" },
    { value: "6+", label: "sectoren waarvoor gewerkt" },
    { value: "10+", label: "bedrijven waarvoor gewerkt" },
  ],
  profileImage: "/images/profile-dennis.png",
  profileImageAlt: "Dennis van Burg, senior data specialist bij DC Data Consultancy",
  cta: { label: "Lees meer over Dennis", href: "/over-dennis" },
} as const;

export const processSection = {
  sectionId: "aanpak",
  eyebrow: "Aanpak",
  heading: "Intake, bouwen, live. Binnen 2 weken.",
  intro: "Geen lang traject vooraf. Na de intake weet je wat het oplevert en wat het kost.",
  steps: [
    {
      number: "01",
      title: "Intake",
      description:
        "We bespreken welke systemen je gebruikt en welke vragen je wilt kunnen stellen. Daarna krijg je een voorstel met prijs.",
    },
    {
      number: "02",
      title: "Bouwen",
      description:
        "We koppelen je bronnen, leggen de definities vast (wat is omzet, wat is marge) en richten in wie wat mag zien.",
    },
    {
      number: "03",
      title: "Live",
      description:
        "Je team stelt vragen aan de eigen data, in de AI-tool die jullie al gebruiken. Daarna breiden we stap voor stap uit.",
    },
  ],
  note: "Heb je al een dataplatform? Dan sluiten we daarop aan. Zo niet, dan bouwen we de basis mee.",
} as const;

export const quote = {
  text: "To ask the right question is harder than to answer it.",
} as const;

export const projects = {
  sectionId: "ervaring",
  eyebrow: "Ervaring",
  heading: "Van groeiend merk tot bank.",
  intro: "Achter het product zit meer dan tien jaar data engineering, bij onder andere deze organisaties.",
  clients: [
    { name: "DrWorker", logo: "/images/logo-drworker.png" },
    { name: "Gulf", logo: "/images/logo-gulf.png" },
    { name: "de Volksbank", logo: "/images/logo-volksbank.png" },
    { name: "Mileway", logo: "/images/logo-mileway.png" },
    { name: "PostNL", logo: "/images/logo-postnl.png" },
    { name: "Rabobank", logo: "/images/logo-rabobank.png" },
    { name: "Achmea", logo: "/images/logo-achmea.png" },
    { name: "Obvion", logo: "/images/logo-obvion.png" },
    { name: "Brandweer", logo: "/images/logo-brandweer.png" },
    { name: "ABG", logo: "/images/logo-abg.png" },
  ],
} as const;

// Product homepage sections. Example questions are derived from real client usage,
// rewritten without names or amounts. Do not name the case client on the site.
export const productHome = {
  nowVsWith: {
    eyebrow: "Herkenbaar?",
    heading: "Eén vraag, drie antwoorden.",
    intro: "Je cijfers staan in het ERP, de boekhouding en de webshop. Elk systeem vertelt een deel van het verhaal.",
    question: "Wat was onze marge vorige maand?",
    now: {
      label: "Nu",
      answers: [
        { who: "Finance", text: "38%, volgens de boekhouding." },
        { who: "Sales", text: "44%, volgens het ERP." },
        { who: "Controller", text: "Ik zoek het uit. Donderdag heb je een Excel." },
      ],
      note: "Drie systemen, drie definities. En de volgende vraag begint weer bij nul.",
    },
    with: {
      label: "Met DC Data",
      answer: "40,6% vorige maand: omzet uit het ERP min inkoopwaarde en retouren, zoals jullie marge hebben vastgelegd.",
      source: "ERP, boekhouding en retourplatform",
      note: "Eén definitie, vastgelegd bij de intake. Iedereen krijgt hetzelfde antwoord, binnen een paar seconden.",
    },
  },
  howItWorks: {
    eyebrow: "Zo werkt het",
    heading: "Je systemen, jouw platform, jouw AI-tool.",
    intro:
      "Wij koppelen je systemen aan één dataplatform in je eigen cloud. Je AI-tool praat met dat platform via MCP, de open standaard voor AI-koppelingen.",
    sources: { title: "Je systemen", items: ["ERP", "Boekhouding", "Webshop", "CRM", "Marketing", "Excel"] },
    platform: {
      title: "Jouw dataplatform",
      subtitle: "In je eigen cloud",
      items: ["Alle bronnen gekoppeld", "Vaste definities", "Rechten per rol", "Automatisch ververst"],
    },
    ai: { title: "Je AI-tool", items: ["ChatGPT", "Microsoft Copilot", "Claude", "Gemini", "Mistral"] },
    link: "MCP",
  },
  benefits: {
    eyebrow: "Wat je krijgt",
    heading: "Eén plek voor al je data. Vragen stel je zelf.",
    items: [
      {
        icon: "Database",
        title: "Al je bronnen op één plek",
        description:
          "ERP, boekhouding, webshop, CRM en marketing komen samen in één dataplatform. Gekoppeld, opgeschoond en klaar voor analyse met AI.",
      },
      {
        icon: "MessagesSquare",
        title: "Chat met je data",
        description:
          "Stel je vraag in gewone taal, in de AI-tool die je al gebruikt. ChatGPT, Copilot, Claude of een ander model dat MCP ondersteunt.",
      },
      {
        icon: "ShieldCheck",
        title: "Volledig in eigen beheer",
        description:
          "Het platform draait in je eigen cloud. Jij bepaalt waar de data staat en wie wat te zien krijgt.",
      },
      {
        icon: "Repeat",
        title: "Geen dashboard per vraag",
        description:
          "Een nieuwe vraag stel je gewoon. Terugkerende overzichten laat je automatisch maken, bijvoorbeeld elke maandagochtend.",
      },
      {
        icon: "Coins",
        title: "Lage vaste lasten",
        description:
          "Het platform draait alleen als het nodig is. Je betaalt geen capaciteit die de hele dag stilstaat.",
      },
      {
        icon: "Timer",
        title: "Live binnen 2 weken",
        description:
          "Van intake tot de eerste vragen aan je eigen data. Daarna breiden we uit met meer bronnen en vragen.",
      },
    ],
  },
  examples: {
    eyebrow: "Uit de praktijk",
    heading: "Dit vragen teams dagelijks aan hun eigen data.",
    intro: "Een greep uit de vragen die dagelijks gesteld worden, door directie, finance, sales en inkoop.",
    questions: [
      "Welke kosten waren vorige maand hoger dan gemiddeld dit jaar?",
      "Wat is onze brutomarge per verkoopkanaal, per maand?",
      "Klopt de omzet in ons ERP met wat er in de boekhouding is geboekt?",
      "Wat leveren onze advertentiekosten per kanaal op?",
      "Wat moeten we bestellen, per artikel, voordat het op raakt?",
      "Hoeveel gaan we deze maand verkopen, per artikel?",
      "Geef me de informatie van bestelling 100-48213.",
      "Wat heeft deze klant het afgelopen jaar besteld?",
    ],
    cta: { label: "Bekijk alle voorbeelden", href: "/voorbeelden" },
  },
  comparison: {
    eyebrow: "Vergelijking",
    heading: "Waarom niet een losse koppeling of een dashboard?",
    columns: ["Losse AI-koppeling", "BI-dashboard", "DC Data"],
    rows: [
      { label: "Bronnen", values: ["Eén systeem", "Meerdere", "Alle, gecombineerd"] },
      { label: "Waar staat de data", values: ["Bij de leverancier", "Bij de leverancier", "In je eigen cloud"] },
      { label: "Nieuwe vraag", values: ["Kan, binnen één systeem", "Nieuw rapport bouwen", "Gewoon stellen"] },
      { label: "Wie ziet wat", values: ["Per koppeling", "Per rapport", "Per rol, door jou bepaald"] },
      { label: "AI-model", values: ["Vast lijstje", "Niet van toepassing", "Elk model met MCP"] },
    ],
  },
  case: {
    eyebrow: "Case",
    heading: "Groeiend kledingmerk: vier systemen, één plek om vragen te stellen.",
    intro:
      "Een groeiend kledingmerk verkoopt via de eigen webshop en aan zakelijke klanten. De cijfers zaten verspreid over het ERP, de boekhouding, de webshop en het retourplatform.",
    points: [
      "Vier bronnen gekoppeld: IT's Perfect, Exact Online, Shopify en Returnless.",
      "Directie en personeel stellen vragen in Claude, ieder met eigen rechten.",
      "Marge per kanaal, aansluiting tussen ERP en boekhouding en een voorraadprognose op één plek.",
      "Elke nacht ververst. Daarna gaat het platform weer uit, zodat de kosten laag blijven.",
    ],
    stats: [
      { value: "4", label: "bronnen gekoppeld" },
      { value: "1", label: "plek om vragen te stellen" },
      { value: "Elke nacht", label: "ververst" },
    ],
  },
  faq: {
    eyebrow: "Veelgestelde vragen",
    heading: "Wat je wilt weten voor de intake.",
    items: [
      {
        q: "Waar staat mijn data?",
        a: "In je eigen cloudomgeving, bijvoorbeeld Microsoft Azure. Wij bouwen het platform daarin, jij bent eigenaar. Je kiest zelf in welke regio de data staat.",
      },
      {
        q: "Wie kan wat zien?",
        a: "Dat bepaal je per groep gebruikers. Bijvoorbeeld: de directie ziet de boekhouding en marges, het personeel alleen orders en voorraad. Inloggen gaat met je bestaande Microsoft-account.",
      },
      {
        q: "Met welke AI-tools werkt het?",
        a: "Met elk AI-model dat MCP ondersteunt, de open standaard om AI aan data te koppelen. Denk aan ChatGPT, Microsoft Copilot, Claude, Gemini en Mistral. Je zit dus niet vast aan één leverancier.",
      },
      {
        q: "Krijgt de AI-leverancier al mijn data?",
        a: "Nee. De AI-tool krijgt alleen het antwoord op de vraag die je stelt, niet je hele database. Wat de leverancier daarmee mag, hangt af van je abonnement. Kies een zakelijk abonnement waarbij je data niet wordt gebruikt om modellen te trainen.",
      },
      {
        q: "Welke bronnen kunnen gekoppeld worden?",
        a: "Vrijwel alles met een API of export: ERP, boekhouding (zoals Exact Online, AFAS of Twinfield), webshop (zoals Shopify of WooCommerce), CRM, marketing en Excel-bestanden. Bij de intake kijken we welke bronnen voor jou tellen.",
      },
      {
        q: "We hebben al een dataplatform. Kan dat ook?",
        a: "Ja. Dan sluiten we aan op wat er staat en bouwen we alleen de laag waarmee AI je data veilig kan bevragen.",
      },
      {
        q: "Wat kost het?",
        a: "Dat hangt af van het aantal bronnen en wat er al staat. Na de intake krijg je een voorstel met de prijs voor de bouw en een inschatting van de maandelijkse kosten.",
      },
      {
        q: "Is live binnen 2 weken realistisch?",
        a: "Ja, voor de eerste versie met je belangrijkste bronnen. We bouwen op een vaste basis die bij elke klant hetzelfde is. Alleen de koppelingen en definities zijn maatwerk. Daarna breiden we stap voor stap uit.",
      },
    ],
  },
  freelance: {
    heading: "Liever een data-specialist op uurbasis?",
    text: "Naast het product zijn we in te huren als data engineer, analytics engineer, data analist of AI engineer.",
    cta: { label: "Bekijk de mogelijkheden", href: "/diensten" },
  },
  cta: {
    heading: "Voor bedrijven die vooruit willen, en weten dat dat begint bij hun eigen data.",
    subheading:
      "Een intake van 30 minuten: welke bronnen, welke vragen, en wat er binnen 2 weken live kan staan.",
    cta: { label: "Plan een intake", href: "/#contact" },
  },
} as const;

// ─────────────────────────────────────────────────────────────────────────────
// VOORBEELDEN
// ─────────────────────────────────────────────────────────────────────────────

export const examplesPage = {
  metaTitle: "Voorbeeldvragen: chat met je bedrijfsdata",
  metaDescription:
    "Wat je aan je eigen bedrijfsdata kunt vragen in ChatGPT, Copilot of Claude. Echte voorbeelden voor directie, finance, sales, inkoop en personeel.",
  hero: {
    eyebrow: "Voorbeelden",
    heading: "Wat je aan je eigen data kunt vragen.",
    subheading:
      "Deze vragen komen uit de praktijk. Teams stellen ze dagelijks aan hun eigen data, in Claude. Geen vaste rapporten: elke vraag levert direct een antwoord op.",
  },
  roles: [
    {
      id: "directie-finance",
      title: "Directie en finance",
      intro: "Resultaat, kosten en de aansluiting met de boekhouding, zonder te wachten op de maandrapportage.",
      questions: [
        "Hoe ontwikkelt ons resultaat zich per maand dit jaar?",
        "Welke kosten waren vorige maand hoger dan gemiddeld dit jaar?",
        "Is de maand al afgesloten, en welke posten staan nog open?",
        "Klopt de omzet in ons ERP met wat er in de boekhouding is geboekt?",
        "Wat is al verzonden maar nog niet geboekt?",
        "Waar is de factuur van deze leverancier geboekt?",
        "Welke klanten hebben nog openstaande facturen?",
        "Hoeveel omzet en btw hebben we per EU-land?",
      ],
    },
    {
      id: "sales-marketing",
      title: "Sales en marketing",
      intro: "Marge, klanten en campagnes over alle kanalen heen.",
      questions: [
        "Wat is onze brutomarge per verkoopkanaal, per maand?",
        "Wie zijn onze grootste zakelijke klanten, en wanneer bestelden ze voor het laatst?",
        "Hoeveel omzet komt van nieuwe klanten?",
        "Wat leveren onze advertentiekosten per kanaal op?",
        "Hoeveel korting gaven we in de webshop, per soort korting?",
        "Hoeveel producten hebben we weggegeven, en wat kostte dat?",
        "Hoeveel gaan we deze maand verkopen, per artikel?",
        "Halen we het omzetdoel van dit kwartaal als het tempo zo blijft?",
      ],
    },
    {
      id: "inkoop-voorraad",
      title: "Inkoop en voorraad",
      intro: "Beter inkopen op basis van wat er echt verkoopt.",
      questions: [
        "Welke maten verkopen het best in deze productgroep?",
        "Hoeveel voorraad hebben we per artikel, kleur en maat?",
        "Welke artikelen raken de komende weken op?",
        "Wat moeten we deze week bestellen, per artikel?",
        "Hoeveel voorraad hebben we nodig voor het komende seizoen?",
        "Welke orders wachten nog op voorraad?",
        "Wanneer komt deze inkooporder binnen?",
        "Hoeveel wordt er per maand omgeruild of geretourneerd?",
      ],
    },
    {
      id: "personeel",
      title: "Klantenservice en personeel",
      intro: "Met beperkte rechten: medewerkers zien alleen wat jij toestaat, bijvoorbeeld geen boekhouding.",
      questions: [
        "Welke facturen hebben we deze maand naar deze klant gestuurd?",
        "Wat is de status van deze inkooporder?",
        "Wat heeft deze klant het afgelopen jaar besteld?",
        "Geef me de informatie van bestelling 100-48213.",
        "Is de retour van deze klant al verwerkt en terugbetaald?",
      ],
    },
  ],
  automation: {
    eyebrow: "Automatiseren",
    heading: "Vragen die je elke week stelt, laat je automatisch beantwoorden.",
    intro:
      "Een terugkerende vraag zet je op een vast moment. Het antwoord staat klaar in je mailbox of chat, zonder dat iemand een rapport hoeft te bouwen.",
    items: [
      { when: "Elke maandag", what: "Omzet en marge van vorige week, per kanaal." },
      { when: "Elke ochtend", what: "Orders die wachten op voorraad." },
      { when: "Elke maand", what: "Kosten die duidelijk afwijken van het gemiddelde." },
      { when: "Na de maandafsluiting", what: "Verschillen tussen ERP en boekhouding." },
    ],
  },
  cta: {
    heading: "Welke vragen wil jij aan je eigen data stellen?",
    subheading: "In een intake van 30 minuten kijken we welke bronnen en vragen voor jou tellen.",
    cta: { label: "Plan een intake", href: "/#contact" },
  },
} as const;

export const testimonialsSection = {
  eyebrow: "Wat opdrachtgevers zeggen",
  heading: "Senior, hands-on en met oog voor de business.",
  intro:
    "Aanbevelingen van opdrachtgevers.",
  quotes: [
    {
      text: "Dennis is energiek, onderzoekend en een volwaardig sparringpartner die snel kan schakelen en oplossingen levert. De combinatie van analytische vaardigheden en conceptueel denkvermogen stelt hem in staat om complexe data uitdagingen met gemak aan te pakken. Als teamplayer blinkt hij uit door zijn social skills en heldere communicatie. Dennis is stressbestendig en pragmatisch wat hem slagvaardig maakt, zelfs onder de druk. Ik ben er zeker van dat Dennis een waardevolle aanwinst is voor ieder team dat op zoek is naar data expertise.",
      role: "Product Manager, financial services",
    },
    {
      text: "De afgelopen periode heb ik met veel plezier met Dennis samengewerkt. Samen hebben we een automatische document tagging systeem ontwikkeld dat gebruik maakt van AI. Dit systeem heeft ons in staat gesteld om documenten sneller en efficiënter te taggen, waardoor we onze processen konden versnellen en de nauwkeurigheid van onze data konden verhogen. Dennis is zeer ervaren in het gebruik van AI technologie en heeft veel kennis op het gebied van data analyse. Hij is een goede teamspeler die altijd bereid is om te helpen en te ondersteunen. Ik kan hem van harte aanbevelen aan iedereen die op zoek is naar een data analist met ervaring in AI technologie.",
      role: "Product Owner, vastgoed",
    },
    {
      text: "I worked with Dennis on a complicated data migration project. Dennis showed good communication skills and he looks at problems from different angles. I enjoyed working together with Dennis, he is a real teamplayer. Also, I gained more programming experience because of his good explanations. Highly recommend Dennis in any fast-paced environment!",
      role: "Collega, data engineering",
    },
    {
      text: "Dennis heeft 1,5 jaar voor ons gewerkt als Data Scientist in een hoog complexe, zeer dynamische omgeving. Hij is extreem kundig, communicatief sterk, denkt in oplossingen, neemt het team mee vooruit en zorgt zelf dat zijn werk er op tijd ligt. Als je de kans krijgt om Dennis in te huren als Data Scientist, en je laat die kans lopen ben je gek (in mijn ogen).",
      role: "Program manager, financial services",
    },
  ],
} as const;

export const contactSection = {
  sectionId: "contact",
  eyebrow: "Plan een intake",
  heading: "Mail ons of stuur Dennis een bericht via LinkedIn.",
  intro: "Vertel welke systemen je gebruikt en welke vragen je nu niet snel beantwoord krijgt. Dan plannen we een intake van 30 minuten.",
  person: {
    name: "Dennis van Burg",
    role: "Oprichter DC Data Consultancy",
    image: "/images/profile-dennis.png",
  },
  promises: [
    "Je krijgt zo snel mogelijk antwoord.",
    "Na de intake krijg je een voorstel: welke bronnen, welke vragen en wat het kost.",
  ],
} as const;

export const finalCta = {
  heading: "Klaar om serieus met Data en AI aan de slag te gaan?",
  subheading: "Een kennismaking van 30 minuten: waar sta je nu en wat is realistisch haalbaar.",
  cta: { label: "Plan een kennismaking", href: "/#contact" },
} as const;

// ─────────────────────────────────────────────────────────────────────────────
// SERVICE PAGES — DATA ENGINEERING (FLAGSHIP)
// ─────────────────────────────────────────────────────────────────────────────

export const dataEngineeringPage = {
  slug: "data-engineering",
  title: "Data Engineering Consultancy",
  metaTitle: "Data Engineering Consultancy | DC Data Consultancy",
  metaDescription:
    "Senior data engineering consultancy. Schaalbare pipelines, cloud datawarehousing en geteste datamodellen als fundering voor BI, analytics en AI. Zonder betrouwbare data hallucineren LLM's.",
  hero: {
    eyebrow: "Hoofdspecialisatie",
    heading: "Data engineering die de basis legt voor alles wat erna komt.",
    subheading:
      "Een dashboard of LLM is nooit beter dan de pipeline eronder. Ik bouw data-architectuur waar BI, analytics en AI op kunnen vertrouwen.",
  },
  problems: [
    "Pipelines breken regelmatig en niemand krijgt een alert.",
    "Het datawarehouse is een spaghetti van views en stored procedures.",
    "Geen CI/CD, geen tests, geen lineage. Iedere wijziging duurt weken.",
    "AI-pilots stranden op inconsistente of verouderde data.",
  ],
  solution: {
    heading: "Een fundering die schaalt, niet weer een set losse oplossingen.",
    paragraphs: [
      "Ik bouw op bewezen patronen: een Medallion-architectuur (bronze, silver, gold), ELT op een cloud datawarehouse, tests en monitoring. Welk platform je gebruikt maakt weinig uit, het patroon eronder wel. Dat doe ik al meer dan tien jaar, onder andere bij Rabobank, waar pipelines miljarden transacties verwerken.",
    ],
  },
  capabilities: [
    {
      title: "Data pipelines (ELT/ETL)",
      description: "Ingestion en transformatie van bronsystemen naar het warehouse, met idempotente runs, retries en alerting.",
    },
    {
      title: "Lakehouse & Medallion",
      description: "Ruwe, geschoonde en business-klare data netjes gescheiden in bronze, silver en gold.",
    },
    {
      title: "Orchestration",
      description: "Geplande en afhankelijke runs met heldere status, retries en observability.",
    },
    {
      title: "Data quality & CI/CD",
      description: "Automatische tests, data contracts, Git-workflows en gescheiden dev- en prod-omgevingen.",
    },
    {
      title: "Cost & performance",
      description: "Partitionering, clustering en monitoring, zodat het platform betaalbaar blijft als volumes groeien.",
    },
  ],
  process: [
    {
      title: "Architectuur-review",
      description: "In één of twee sessies brengen we je stack, pijnpunten en doelarchitectuur in kaart.",
    },
    {
      title: "Iteratief bouwen",
      description: "Sprints van twee weken met demo's, zodat de eerste pipelines snel werken.",
    },
    {
      title: "Overdracht",
      description: "Documentatie, coaching en pair engineering, zodat je team het zelf overneemt.",
    },
  ],
  outcomes: [
    "Eén bron van waarheid voor business metrics, in code, getest en gedocumenteerd.",
    "Pipelines die voorspelbaar draaien, met alerting en duidelijke ownership.",
    "AI-agents die dezelfde metrics lezen als je dashboards.",
    "Een intern team dat zelfstandig doorbouwt, zonder afhankelijkheid van consultants.",
  ],
  faqs: [
    {
      q: "Wat onderscheidt jouw aanpak van een grote consultancy?",
      a: "Je werkt direct met de persoon die ontwerpt én bouwt, zonder accountmanager en team van junioren. Ik lever iteratief werkende oplossingen, geen dik rapport. En ik bouw zo dat je team het zelf kan voortzetten.",
    },
    {
      q: "We hebben al een dataplatform dat niet lekker loopt. Wat dan?",
      a: "Ik begin met een eerlijke review: wat houden, wat refactoren, wat stoppen. Geen rip-and-replace tenzij het echt nodig is. Gericht opschonen levert vaak snel vertrouwen terug.",
    },
    {
      q: "Hoe kies je welke technologie past?",
      a: "Ik kijk eerst naar je bestaande stack, de skills in het team, volumes en budget. Vaak volg ik de cloudstrategie die er al is en kies ik waar mogelijk voor oplossingen die je niet aan één leverancier binden.",
    },
    {
      q: "Doe je ook interim-rollen?",
      a: "Ja, als senior of lead data engineer, meestal voor 3 tot 9 maanden. Dan zit ik midden in het team: bouwen, richting geven en collega's meenemen.",
    },
  ],
} as const;

// ─────────────────────────────────────────────────────────────────────────────
// SERVICE PAGE — DATA ANALYTICS
// ─────────────────────────────────────────────────────────────────────────────

export const dataAnalyticsPage = {
  slug: "data-analytics",
  title: "Data Analytics Consultancy",
  metaTitle: "Data Analytics Consultancy | Dashboards & Semantic Layers",
  metaDescription:
    "Data analytics consultancy gericht op heldere business metrics, self service dashboards en analytics engineering op één gemodelleerde laag.",
  hero: {
    eyebrow: "Analytics dat staat",
    heading: "Van losse rapporten naar één betrouwbare bron van waarheid.",
    subheading:
      "Dashboards waarvan iedereen de cijfers vertrouwt, gebouwd op één set heldere business definities.",
  },
  problems: [
    "Drie afdelingen, drie verschillende omzetdefinities.",
    "Rapportbestanden die niemand meer durft aan te raken.",
    "Rapporten die elke maand handmatig worden bijgewerkt.",
    "Self-service is een ramp omdat de onderliggende data niet klopt.",
  ],
  solution: {
    heading: "Dashboards en rapportage waar de directie op kan sturen.",
    paragraphs: [
      "Eerst brengen we met finance, sales en operations de KPI-definities op één lijn. Daarna bouw ik dashboards op één gemodelleerde laag, zodat dezelfde KPI overal dezelfde waarde heeft. Handmatige spreadsheetrapportages verdwijnen en self-service gaat eindelijk werken.",
    ],
  },
  capabilities: [
    {
      title: "KPI-definitie & data dictionary",
      description: "Werksessies met finance, sales en operations om tot ondubbelzinnige business definities te komen.",
    },
    {
      title: "BI-architectuur",
      description: "Van losse rapportbestanden naar een schaalbare structuur met gedeelde datasets en row level security.",
    },
    {
      title: "Management reporting",
      description: "KPI-dashboards voor directie en MT op dezelfde metrics als finance en sales.",
    },
    {
      title: "Reporting automation",
      description: "Handmatige spreadsheetrapportages vervangen door subscriptions, alerts en automatische verspreiding.",
    },
    {
      title: "Self-service enablement",
      description: "Business users trainen zodat ze zelf rapporten bouwen zonder de data te corrumperen.",
    },
  ],
  process: [
    {
      title: "KPI-inventarisatie",
      description: "Welke metrics worden waar gebruikt en hoe zijn ze gedefinieerd? Bijna altijd vinden we tegenstrijdigheden.",
    },
    {
      title: "BI implementatie",
      description: "Dashboards bouwen op één gemodelleerde laag met geteste definities.",
    },
    {
      title: "Adoptie & training",
      description: "Workshops en documentatie, zodat het gebruik niet stopt na oplevering.",
    },
  ],
  outcomes: [
    "Eén consistente set business metrics in alle dashboards.",
    "Dashboards die de directie daadwerkelijk gebruikt om te sturen.",
    "Geen handmatige spreadsheetrapportages meer in de maandafsluiting.",
    "Self-service dat schaalt zonder data chaos.",
  ],
  faqs: [
    {
      q: "Hoe pak je conflicterende KPI-definities aan?",
      a: "Met mensen, niet met een tool. In werksessies brengen we grain, uitsluitingen en timing op één lijn, en pas daarna leggen we het vast.",
    },
    {
      q: "We hebben al tientallen rapporten. Moet alles opnieuw?",
      a: "Nee. Ik inventariseer welke rapporten echt gebruikt worden en start met één kritieke KPI-set, bijvoorbeeld omzet. Bestaande dashboards migreren we gefaseerd, niet in één big bang.",
    },
    {
      q: "Kunnen business users zelf rapporten maken?",
      a: "Ja, mits de laag eronder goed is ingericht met geteste data, documentatie en row level security. Anders krijg je weer losse spreadsheetvarianten.",
    },
    {
      q: "Hoe snel zien we iets werkends?",
      a: "Binnen enkele weken kan er een dashboard staan dat de directie gebruikt. Het eerste resultaat is vaak klein, maar wel betrouwbaar.",
    },
  ],
} as const;

// ─────────────────────────────────────────────────────────────────────────────
// SERVICE PAGE — ANALYTICS ENGINEERING
// ─────────────────────────────────────────────────────────────────────────────

export const analyticsEngineeringPage = {
  slug: "analytics-engineering",
  title: "Analytics Engineering Consultancy",
  metaTitle: "Analytics Engineering Consultancy | Betrouwbare metrics en marts",
  metaDescription:
    "Senior analytics engineering consultant. Datamodellering, geteste marts en semantic layers: business metrics die BI, stakeholders én AI-agents vertrouwen.",
  hero: {
    eyebrow: "Analytics engineering",
    heading: "Data die niet alleen technisch klopt, maar ook betekenis heeft voor de business.",
    subheading:
      "De brug tussen ruwe data en betrouwbare business metrics. Getest, gedocumenteerd en klaar voor BI én AI-agents.",
  },
  problems: [
    "Twee dashboards, twee omzetten, en niemand weet welk cijfer klopt.",
    "SQL-spaghetti in losse scripts zonder versiebeheer, tests of documentatie.",
    "Business logic leeft in losse rapporten en spreadsheets, niet in een gedeelde modellaag.",
    "AI-tools improviseren over ruwe tabellen omdat metrics nergens vastliggen.",
  ],
  solution: {
    heading: "Analytics engineering als discipline, niet als afterthought.",
    paragraphs: [
      "Ik modelleer data in gelaagde, geteste tabellen (bronze, silver, gold), waar business logic één keer wordt vastgelegd. Met CI/CD en documentatie krijgen finance, marketing, operations én AI-agents dezelfde cijfers. Zonder die laag moet een LLM business logic raden, en dat gaat overtuigend én stilzwijgend fout.",
    ],
  },
  capabilities: [
    {
      title: "Metric & KPI modellering",
      description: "Business metrics in code, met duidelijke definities, grain en aggregatielogica.",
    },
    {
      title: "Project design",
      description: "Structuur, naming conventions, sources en packages in een codebase die andere engineers snel oppakken.",
    },
    {
      title: "Testing & data quality",
      description: "Tests en freshness checks die regressies vangen voordat ze in BI landen.",
    },
    {
      title: "Semantic layer & BI-aansluiting",
      description: "Marts die aansluiten op elke BI-tool, zonder dubbele logica in het dashboard.",
    },
    {
      title: "Documentation & lineage",
      description: "Documentatie als data catalog: waar komt een metric vandaan en welke rapporten hangen eraan?",
    },
  ],
  process: [
    { title: "Metrics audit", description: "Welke KPI's bestaan er, waar leven ze nu en waar conflicteren ze?" },
    { title: "Bouwen & migreren", description: "Marts opbouwen of legacy SQL migreren, met conventies, peer review en CI/CD." },
    { title: "Enablement", description: "Workshops zodat het interne team zelfstandig verder modelleert." },
  ],
  outcomes: [
    "Eén set cijfers waar de hele organisatie op vertrouwt.",
    "Business logic die getest, geversioneerd en gedocumenteerd is.",
    "Minder discussie over definities, meer sturen op data.",
    "Een team dat zelfstandig marts en metrics uitbreidt.",
  ],
  faqs: [
    {
      q: "Wat is analytics engineering precies?",
      a: "Ruwe data omzetten naar betrouwbare, business-gerichte tabellen met versiebeheer, tests, documentatie en CI/CD. Het is de brug tussen data engineering (pipelines) en data analytics (BI en rapportages).",
    },
    {
      q: "Gaat dit vooral over een tool?",
      a: "Nee. Analytics engineering gaat over metric-definities met stakeholders, modelleringsstrategie, BI-aansluiting en een manier van werken in je team. De tooling volgt daaruit.",
    },
    {
      q: "Hebben we eerst data engineering nodig?",
      a: "Idealiter wel, want modelleren op onbetrouwbare data is vechten tegen datakwaliteit. In de praktijk pak ik beide vaak in één traject aan.",
    },
  ],
} as const;

// ─────────────────────────────────────────────────────────────────────────────
// SERVICE PAGE — AI INTERFACE (MCP · SEMANTISCHE LAAG · CONTEXT ENGINEERING)
// ─────────────────────────────────────────────────────────────────────────────

export const aiInterfacePage = {
  slug: "ai-interface",
  title: "De interface voor AI-agents",
  metaTitle: "MCP, semantic layer & context engineering | DC Data Consultancy",
  metaDescription:
    "De datalaag waar AI-agents op draaien: MCP-servers, een semantische laag (semantic layer of geteste gold-laag) en context engineering. Tool-neutraal, want LLM-toepassingen staan of vallen met data engineering en analytics engineering.",
  hero: {
    eyebrow: "AI-interface",
    heading: "De interface bouwen waar AI-agents je organisatie door lezen.",
    subheading:
      "Een agent ziet alleen de tools, metrics en context die je hem geeft. Dat is data engineering, geen prompt-werk.",
  },
  pillars: [
    {
      id: "mcp",
      eyebrow: "Laag 01",
      title: "MCP: het stopcontact tussen model en dataplatform",
      lead:
        "Een open standaard waarmee een LLM tools en bronnen aanroept. Je koppelt je dataplatform één keer, niet per AI-tool.",
      body: [
        "Zo'n server is een productiekoppeling op je warehouse, met een agent die zelf kiest wat hij aanroept. Elke tool heeft dus een strak contract nodig: afgebakende input, voorspelbare output, duidelijke foutmeldingen.",
      ],
      whyEngineering: {
        heading: "Waar het op aankomt",
        points: [
          "Toegangsrechten reizen mee: row-level security en identity pass-through in de datalaag, niet in de prompt.",
          "Tools geven aan hoe actueel de data is, zodat een gebroken load niet verzwegen wordt.",
          "Exposeer gemodelleerde marts en metrics, geen ruwe brontabellen.",
          "Elke aanroep is gelogd: welke agent, namens wie, welke data.",
        ],
      },
    },
    {
      id: "semantic-layer",
      eyebrow: "Laag 02",
      title: "De semantische laag: metrics als contract",
      lead:
        "Business logic één keer vastleggen, zodat dashboard en agent hetzelfde cijfer geven. Met een semantic layer of een geteste gold-laag.",
      body: [
        "Laat je een model zelf SQL schrijven over ruwe tabellen, dan raadt het de business logic en klinkt een fout antwoord overtuigend. Laat het kiezen uit gedefinieerde metrics, dan zegt het 'bestaat niet' in plaats van iets te verzinnen.",
      ],
      whyEngineering: {
        heading: "Waar het op aankomt",
        points: [
          "Definities zijn met de business afgesproken: wat telt als omzet, hoe gaan we om met storno's.",
          "Tests op uniciteit, niet-null, integriteit en freshness lopen mee in CI.",
          "Documentatie en lineage zijn machineleesbaar, zodat het model de juiste bron kiest.",
        ],
      },
    },
    {
      id: "context-engineering",
      eyebrow: "Laag 03",
      title: "Context engineering: bepalen wat het model wél ziet",
      lead:
        "Welke documenten, metadata en metrics gaan het contextvenster in, en hoe vers zijn ze. Daar zit de meeste kwaliteitswinst, niet in de prompt.",
      body: [
        "In de praktijk is dat een retrieval-pipeline: ontsluiten, dedupliceren, chunken, embeddings verversen en permissies meenemen. Met een evaluatieset meet je of een wijziging het beter of slechter maakt.",
      ],
      whyEngineering: {
        heading: "Waar het op aankomt",
        points: [
          "Een vector store is een dataproduct, met eigenaar, verversing en monitoring.",
          "Verouderde context is de meest voorkomende bron van hallucinaties.",
          "Filteren op autorisatie gebeurt vóór het ophalen, niet in de prompt.",
          "Een gouden set vragen in CI maakt kwaliteit meetbaar.",
        ],
      },
    },
  ],
  problems: [
    "Indrukwekkende demo's, maar niemand vertrouwt de antwoorden in productie.",
    "De chatbot schrijft zelf SQL en geeft andere cijfers dan het dashboard.",
    "De assistent citeert documentatie die al maanden achterhaald is.",
    "Security blokkeert de uitrol omdat rechten niet meereizen.",
  ],
  useCases: [
    {
      title: "Praten met je cijfers",
      description:
        "Vragen in gewone taal over omzet of marge, beantwoord uit dezelfde definities als het dashboard.",
      icon: "MessageSquare",
    },
    {
      title: "Kennisassistent op interne documenten",
      description:
        "Beleid, procedures en contracten doorzoekbaar voor een LLM, actueel en binnen ieders rechten.",
      icon: "BookOpen",
    },
    {
      title: "Agents die acties uitvoeren",
      description:
        "Een case aanmaken of een run herstarten, via MCP-tools met strakke contracten en audit logging.",
      icon: "Bot",
    },
    {
      title: "Je dataplatform zelf bevraagbaar",
      description:
        "Catalog, lineage en documentatie via MCP ontsluiten: waar komt deze metric vandaan, wat breekt er als ik dit wijzig.",
      icon: "Plug",
    },
  ],
  process: [
    {
      title: "AI-readiness review",
      description: "Welke use case, data, definities en rechten? In één of twee sessies helder wat er al kan.",
    },
    {
      title: "Fundering op orde",
      description: "Pipelines en marts verbeteren voor precies de data die de use case raakt.",
    },
    {
      title: "Interface bouwen",
      description: "Semantische laag, retrieval en MCP-server, met authenticatie, logging en evaluatie.",
    },
    {
      title: "Meten en overdragen",
      description: "Monitoring op kwaliteit, kosten en versheid. Je team breidt daarna zelf uit.",
    },
  ],
  faqs: [
    {
      q: "Waarom niet gewoon text-to-SQL op ons warehouse?",
      a: "Dan moet het model de business logic raden: annuleringen, valuta, fiscaal jaar. Het antwoord ziet er goed uit en is fout. Met gedefinieerde metrics of gecureerde gold-tabellen is die gokruimte weg.",
    },
    {
      q: "Hebben we een semantic layer nodig, of is onze gold-laag genoeg?",
      a: "Vaak is een geteste, gedocumenteerde gold-laag genoeg. Een aparte semantic layer loont vooral bij veel metric-varianten, meerdere BI-tools of zware governance-eisen.",
    },
    {
      q: "Moeten onze pipelines eerst helemaal op orde zijn?",
      a: "Nee, alleen het deel dat de use case raakt. Ik werk vanuit één concrete vraag terug naar de data die daarvoor nodig is.",
    },
    {
      q: "Hoe voorkom je dat een agent data laat zien die iemand niet mag zien?",
      a: "Door autorisatie in de datalaag te regelen, niet in de prompt. Identity pass-through, row-level security, permissiefilters vóór retrieval en audit logging op elke aanroep.",
    },
  ],
} as const;

// ─────────────────────────────────────────────────────────────────────────────
// ABOUT PAGE
// ─────────────────────────────────────────────────────────────────────────────

export const aboutPage = {
  metaTitle: "Over Dennis van Burg | AI/Data Engineering Consultant",
  metaDescription:
    "Dennis van Burg is AI/Data Engineering Consultant en oprichter van DC Data Consultancy. Sinds 2016 actief in data, sinds 2021 als zelfstandig consultant.",
  hero: {
    eyebrow: "Over Dennis van Burg",
    // Two lines; U+2060 word joiner stops the browser breaking "Hands-on" at the hyphen.
    heading: ["Senior data specialist.", "Hands-\u2060on, met oog voor de business."],
    intro:
      "Sinds 2016 werk ik in data, sinds 2021 met DC Data Consultancy. Ik ontwerp, bouw en denk mee over wat de business nodig heeft.",
  },
  story: [
    {
      heading: "Van analytics naar engineering naar AI",
      paragraphs: [
        "Ik begon in analytics en data science en liep steeds tegen hetzelfde aan: de fundering onder de analyses was niet betrouwbaar. Dus ging ik die fundering zelf bouwen. Pipelines, datamodellen, complete dataplatforms.",
        "Nu verschuift het weer. Organisaties willen niet meer wekenlang wachten op een rapport of een analist. Ze willen zelf vragen stellen aan hun eigen data, in gewone taal, en direct een betrouwbaar antwoord. AI maakt dat mogelijk, maar alleen als de data eronder klopt en de definities vastliggen. Precies daar komen analytics, engineering en AI samen.",
      ],
    },
    {
      heading: "Eigen consultancy sinds 2021",
      paragraphs: [
        "Ik werk rechtstreeks voor opdrachtgevers, zonder bureau ertussen. Meestal als senior consultant of lead, op het snijvlak van business, engineering en AI.",
        "Ik zit aan tafel met de mensen die de vragen hebben, en bouw daarna zelf wat het antwoord geeft. Naar AI kijk ik nuchter: het is een krachtig middel als de basis staat, geen doel op zich.",
      ],
    },
    {
      heading: "Hoe ik werk",
      paragraphs: [
        "In de eerste iteratie staat er al iets werkends: een eerste pipeline, een dashboard of een AI-assistent op je eigen data. Geen maanden plannen vooraf, maar snel iets in handen waar je op kunt reageren.",
        "Daarna bouwen we samen verder, met je team erbij, zodat het blijft draaien als ik weer weg ben. Techniek is een middel; wat de business ermee kan, telt.",
      ],
    },
  ],
  expertise: [
    {
      area: "Data Engineering",
      description:
        "De fundering: pipelines, datawarehouses en lakehouses, met testing en data quality ingebouwd. Betrouwbaar, schaalbaar en betaalbaar in de cloud.",
    },
    {
      area: "Analytics Engineering",
      description:
        "Van ruwe data naar eenduidige cijfers. Ik leg KPI's en definities samen met de business vast, zodat iedereen met dezelfde getallen werkt.",
    },
    {
      area: "Data Analytics & BI",
      description:
        "Dashboards en rapportages waar je op kunt sturen, plus analyses zoals forecasting en anomaly detection die verder kijken dan wat er gebeurd is.",
    },
    {
      area: "AI op je eigen data",
      description:
        "In gewone taal vragen stellen aan je eigen data en documenten. Ik koppel AI veilig aan je dataplatform, met de context en governance die het betrouwbaar maken.",
    },
  ],
  industries: [
    { name: "Financial services", clients: "Rabobank, de Volksbank, Achmea, Obvion", icon: "Banknote" },
    { name: "Logistiek", clients: "PostNL", icon: "Truck" },
    { name: "Energie", clients: "Gulf", icon: "Zap" },
    { name: "Publieke sector", clients: "Brandweer, ABG", icon: "Landmark" },
    { name: "Vastgoed", clients: "Mileway", icon: "Building2" },
    { name: "Retail & e-commerce", clients: "DrWorker", icon: "ShoppingCart" },
  ],
  values: [
    {
      title: "Senior aan tafel",
      description: "Eén senior die ontwerpt en zelf bouwt, met korte lijnen.",
    },
    {
      title: "Werkende oplossingen",
      description: "Liever snel een eerste werkend resultaat dan een perfect plan na maanden.",
    },
    {
      title: "Geen vendor lock-in",
      description: "Ik bouw zo dat jouw team het zelf kan overnemen.",
    },
  ],
} as const;

export const footer = {
  tagline:
    "Senior data engineering consultancy voor organisaties in heel Nederland die meer uit hun data willen halen.",
  linkedinUrl: siteConfig.linkedin,
  copyright: siteConfig.copyright,
} as const;
