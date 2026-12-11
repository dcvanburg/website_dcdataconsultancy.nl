import { hero, type ChatData } from "@/lib/site-content";

// Product pages: the data platform and what we build on it.
// Example figures are fictitious and labelled "Voorbeeld" on the page.

export type PlatformPage = {
  slug: string; // "" = /platform itself
  navLabel: string;
  card: string;
  metaTitle: string;
  metaDescription: string;
  hero: { eyebrow: string; heading: string; subheading: string };
  demo?: ChatData;
  problems: { heading: string; items: readonly string[] };
  features: { heading: string; intro?: string; items: readonly { title: string; text: string }[] };
  steps: { heading: string; items: readonly { title: string; text: string }[] };
  faqs: readonly { q: string; a: string }[];
};

const pick = (...shorts: string[]) => hero.chat.examples.filter((e) => shorts.includes(e.short));

export const platformPages: readonly PlatformPage[] = [
  {
    slug: "",
    navLabel: "Het dataplatform",
    card: "Al je bronnen op één plek, in jouw cloud of de onze. De basis onder alles hieronder.",
    metaTitle: "AI-dataplatform voor je bedrijfsdata | DC Data Consultancy",
    metaDescription:
      "Al je bedrijfsdata op één plek, in je eigen cloud of als dienst. Met vaste definities en rechten per rol. De basis voor chat met je data, prognoses, rapportages, dashboards en eigen apps.",
    hero: {
      eyebrow: "Het dataplatform",
      heading: "Al je bedrijfsdata op één plek. Klaar voor AI.",
      subheading:
        "Wij koppelen je ERP, boekhouding, webshop, CRM en andere bronnen aan één platform. Met vaste definities, rechten per rol en elke nacht verse data. Daarop bouwen we wat je nodig hebt: chat, prognoses, rapportages, een dashboard of een eigen app. Zodat je sneller betere keuzes maakt en je bedrijf stuurt op cijfers die kloppen.",
    },
    problems: {
      heading: "Herkenbaar?",
      items: [
        "Elke afdeling heeft een eigen Excel, en een eigen uitkomst.",
        "De cijfers uit het ERP en de boekhouding sluiten niet op elkaar aan.",
        "Een nieuwe vraag betekent wachten op iemand die een rapport bouwt.",
        "AI-tools willen je data, maar je weet niet waar die dan terechtkomt.",
      ],
    },
    features: {
      heading: "Wat het platform doet.",
      items: [
        { title: "Alle bronnen gekoppeld", text: "ERP, boekhouding, webshop, CRM, marketing en Excel. Heeft een systeem een API of export, dan koppelen we het." },
        { title: "Vaste definities", text: "Marge, omzet en voorraad betekenen overal hetzelfde. Zoals jullie ze hebben vastgelegd, niet zoals een tool ze raadt." },
        { title: "Rechten per rol", text: "Je bepaalt wie wat ziet. Iemand van de klantenservice ziet bijvoorbeeld geen boekhouding." },
        { title: "Automatisch ververst", text: "Elke nacht, of vaker als dat nodig is. Daarna kan het platform uit, zodat de kosten laag blijven." },
        { title: "Jouw cloud of de onze", text: "We bouwen het platform in jouw cloudomgeving, of je neemt het af als dienst bij ons. In beide gevallen blijft de data van jou." },
        { title: "Open standaard", text: "AI-tools praten via MCP met het platform. Je zit niet vast aan één AI-leverancier." },
      ],
    },
    steps: {
      heading: "Zo komt het er.",
      items: [
        { title: "Intake", text: "We bespreken je bronnen, je belangrijkste vragen en wie wat mag zien. Daarna krijg je een voorstel met de prijs." },
        { title: "Bouwen", text: "We koppelen de bronnen, leggen de definities vast en zetten de rechten goed." },
        { title: "Eerste werkende producten binnen 2 weken", text: "Je stelt je eerste vragen. Daarna breiden we uit met meer bronnen en toepassingen." },
      ],
    },
    faqs: [
      { q: "Wat als we al een datawarehouse of Power BI hebben?", a: "Dan bouwen we daarop verder. We gebruiken wat er staat en voegen toe wat ontbreekt, zoals vaste definities en de koppeling met AI-tools." },
      { q: "Waar staat mijn data?", a: "Dat kies je zelf. In je eigen cloudomgeving, waar jij eigenaar bent van data en code. Of in onze omgeving, als dienst: dan regelen wij het beheer. Als dienst staat je data in datacenters van Microsoft in de EU, in een eigen afgeschermde Azure-omgeving met eigen opslag en sleutels. In beide gevallen bepaal jij wie toegang krijgt." },
      { q: "Wat als we willen stoppen?", a: "Dat kan per maand. Je krijgt je data en de code van je platform mee, zonder kosten. Wil je dat we het platform opnieuw opbouwen in je eigen cloud, dan doen we daarvoor een voorstel. Uiterlijk 90 dagen na het einde van de dienst is alles bij ons verwijderd, ook de back-ups. Dat bevestigen we schriftelijk." },
      { q: "Moet ik alle toepassingen afnemen?", a: "Nee. Het platform is de basis. Je kiest zelf wat je erop wilt: chat, prognoses, rapportages, dashboards of een eigen app. Dat kan ook later." },
      { q: "Wat kost het?", a: "Dat hangt af van je bronnen en vragen. Na de intake krijg je een voorstel: welke bronnen, welke vragen en wat het kost." },
    ],
  },
  {
    slug: "chat-met-je-data",
    navLabel: "Chat met je data",
    card: "Stel je vragen in ChatGPT, Copilot of Claude en krijg antwoord uit je eigen cijfers.",
    metaTitle: "Chat met je bedrijfsdata in ChatGPT, Copilot of Claude | DC Data",
    metaDescription:
      "Stel vragen over je eigen bedrijfsdata in ChatGPT, Microsoft Copilot of Claude. Via MCP, met rechten per rol en je data onder jouw controle.",
    hero: {
      eyebrow: "Chat met je data",
      heading: "Vraag het gewoon in ChatGPT, Copilot of Claude.",
      subheading:
        "Je AI-tool krijgt via MCP toegang tot je dataplatform. Je stelt je vraag in gewone taal en krijgt antwoord uit je eigen cijfers, met de bron erbij. Alleen wat jij toestaat.",
    },
    demo: hero.chat,
    problems: {
      heading: "Waarom niet een losse koppeling?",
      items: [
        "Voor elke vraag moet iemand een export maken of een rapport bouwen.",
        "Een losse AI-koppeling ziet maar één systeem.",
        "Medewerkers plakken cijfers in ChatGPT, zonder dat je weet waar ze blijven.",
      ],
    },
    features: {
      heading: "Wat je ermee kunt.",
      items: [
        { title: "Elke vraag", text: "Geen vast lijstje. Je stelt de vragen die vandaag opkomen: marge, voorraad, een bestelling of een klant." },
        { title: "Over al je bronnen heen", text: "Eén vraag combineert ERP, boekhouding, webshop en retouren." },
        { title: "Van vraag naar actie", text: "Laat het antwoord omzetten in een tabel, een grafiek, een presentatie of een conceptmail." },
        { title: "Rechten per rol", text: "Iedereen logt in met een eigen account en ziet alleen het deel van de data dat bij zijn rol hoort." },
        { title: "Standaard alleen lezen", text: "De AI-tool kan je data lezen, niet aanpassen." },
        { title: "Elk AI-model met MCP", text: "ChatGPT, Microsoft Copilot, Claude of Gemini. Wissel je van tool, dan blijft het platform hetzelfde." },
      ],
    },
    steps: {
      heading: "Zo koppel je het.",
      items: [
        { title: "Open de instellingen", text: "In je AI-tool ga je naar de instellingen voor connectors of apps." },
        { title: "Voeg de koppeling toe", text: "Je plakt het adres van je eigen MCP-server. Dat krijg je van ons." },
        { title: "Log in en vraag", text: "Met je eigen account. Daarna stel je je eerste vraag. De eerste keer doen we het samen." },
      ],
    },
    faqs: [
      { q: "Wat is MCP?", a: "Model Context Protocol, een open standaard waarmee AI-tools veilig met andere systemen praten. De AI-tool ziet alleen de data en acties die wij vooraf openzetten." },
      { q: "Welke AI-tools werken ermee?", a: "Elke tool die MCP ondersteunt, zoals ChatGPT, Microsoft Copilot, Claude en Gemini. Sommige tools vragen een zakelijk abonnement voor eigen koppelingen." },
      { q: "Hoe actueel zijn de antwoorden?", a: "Standaard wordt de data elke nacht ververst. Vaker kan ook." },
      { q: "Klopt wat de AI zegt?", a: "De AI rekent met de definities die jullie hebben vastgelegd en noemt bij elk antwoord de bron. Twijfel je, dan vraag je door naar de onderliggende cijfers." },
      { q: "Wordt bijgehouden wie wat vraagt?", a: "Ja. Bij elke vraag leggen we vast welke medewerker hem stelde, wanneer, de vraag zelf en de query die het platform uitvoerde. De antwoorden en cijfers loggen we niet. De vraag is zoals de AI-tool hem doorgeeft, dat kan iets anders geformuleerd zijn dan wat je typte. Als dienst bewaren we dit een jaar. In je eigen cloud bepaal je zelf of het aan staat en hoe lang." },
    ],
  },
  {
    slug: "prognoses",
    navLabel: "Prognoses",
    card: "Weet wat je gaat verkopen en wat je moet bestellen, per artikel.",
    metaTitle: "Verkoopprognose en bestelvoorstel uit je eigen data | DC Data",
    metaDescription:
      "Verkoopprognoses, bestelvoorstellen en signalen bij afwijkingen, berekend op je eigen bedrijfsdata. Op te vragen in je AI-tool of automatisch in je mailbox.",
    hero: {
      eyebrow: "Prognoses",
      heading: "Kijk vooruit, niet alleen terug.",
      subheading:
        "Hoeveel verkopen we deze maand? Wat moeten we bestellen voordat het op raakt? We rekenen het uit op je eigen verkoop, voorraad en levertijden. Je vraagt het op in je AI-tool of krijgt het elke week in je mailbox.",
    },
    demo: {
      label: "Voorbeeld",
      hint: "Kies een vraag",
      examples: [
        ...pick("Wat bestellen?", "Verkoopprognose"),
        {
          short: "Afwijkingen",
          question: "Wat wijkt deze week af van normaal?",
          rows: [
            { label: "Retouren jas navy", value: "18%", delta: "normaal 6%" },
            { label: "Omzet zakelijk", value: "€ 41.200", delta: "−22%" },
            { label: "Bezoek webshop", value: "12.400", delta: "+9%" },
          ],
          conclusion:
            "De retouren van de jas komen vooral door maat L. Drie vaste zakelijke klanten bestelden deze week niet, terwijl ze dat normaal wel doen.",
          source: "Webshop, ERP en retourplatform",
        },
      ],
    },
    problems: {
      heading: "Herkenbaar?",
      items: [
        "Inkoop gaat op gevoel, of op een Excel die één persoon begrijpt.",
        "Je ontdekt pas dat iets op is als de klant erom vraagt.",
        "Te veel voorraad van wat niet loopt, te weinig van wat wel loopt.",
      ],
    },
    features: {
      heading: "Wat je krijgt.",
      items: [
        { title: "Verkoopprognose per artikel", text: "Per week of maand, op basis van je verkoop tot nu toe, het seizoen en lopende acties." },
        { title: "Bestelvoorstel", text: "Wat je moet bestellen en wanneer, rekening houdend met voorraad, openstaande inkoop en levertijd." },
        { title: "Signalen bij afwijkingen", text: "Een seintje als retouren, omzet of marge ineens anders lopen dan normaal." },
        { title: "Uitleg erbij", text: "Elke prognose laat zien waarop hij gebaseerd is. Geen zwarte doos." },
      ],
    },
    steps: {
      heading: "Zo komt het er.",
      items: [
        { title: "Kies wat je wilt voorspellen", text: "Verkoop, voorraad, cashflow of iets anders. We beginnen met wat het meeste oplevert." },
        { title: "We bouwen het model", text: "Op je eigen historie in het dataplatform. We testen het op de afgelopen maanden, zodat je ziet hoe goed het klopt." },
        { title: "Gebruiken", text: "Vraag het op in je AI-tool, of ontvang het automatisch in je mailbox of Teams." },
      ],
    },
    faqs: [
      { q: "Hoeveel historie is nodig?", a: "Liefst twee jaar, zodat seizoenen en trend zichtbaar zijn. Met minder kan ook, dan is de prognose minder scherp." },
      { q: "Hoe nauwkeurig is het?", a: "Dat verschilt per artikel. We testen de prognose op de afgelopen maanden en laten zien hoe groot de afwijking was. Zo weet je hoeveel je erop kunt bouwen." },
      { q: "Heb ik het dataplatform nodig?", a: "Ja. De prognoses rekenen met de data uit het platform. Daardoor kloppen ze met de rest van je cijfers." },
    ],
  },
  {
    slug: "rapportages",
    navLabel: "Automatische rapportages",
    card: "Vaste overzichten automatisch in je mailbox of Teams, en een seintje als iets afwijkt.",
    metaTitle: "Automatische rapportages in je mailbox of Teams | DC Data",
    metaDescription:
      "Je vaste overzichten automatisch in je mailbox of in Teams. Op het moment dat jij kiest, met dezelfde cijfers als in je AI-tool.",
    hero: {
      eyebrow: "Automatische rapportages",
      heading: "Je cijfers komen naar jou toe.",
      subheading:
        "Elke maandag om 8 uur de omzet per kanaal in je mailbox. Elke ochtend de wachtende orders in Teams. Een seintje als de marge zakt. Je hoeft er niet om te vragen.",
    },
    problems: {
      heading: "Herkenbaar?",
      items: [
        "Elke maandag maakt iemand hetzelfde overzicht in Excel.",
        "Dashboards die niemand opent.",
        "Problemen zie je pas aan het eind van de maand.",
      ],
    },
    features: {
      heading: "Wat je krijgt.",
      items: [
        { title: "In je mailbox of Teams", text: "Waar je toch al werkt. Ook naar externe partijen als je dat wilt, zoals een leverancier." },
        { title: "Op jouw moment", text: "Dagelijks, wekelijks, maandelijks, of alleen als er iets afwijkt." },
        { title: "Dezelfde cijfers", text: "De rapporten rekenen met dezelfde definities als je AI-tool. Geen discussie over welk getal klopt." },
        { title: "Per rol", text: "Inkoop krijgt iets anders dan de directie. Iedereen ziet alleen wat hij mag zien." },
      ],
    },
    steps: {
      heading: "Zo komt het er.",
      items: [
        { title: "Kies je overzichten", text: "We kijken welke overzichten nu met de hand worden gemaakt en welke signalen je wilt." },
        { title: "Wij zetten ze klaar", text: "Op het dataplatform, in de vorm en op het moment dat je wilt." },
        { title: "Ze komen vanzelf", text: "Wil je iets aanpassen of toevoegen? Dat regelen we." },
      ],
    },
    faqs: [
      { q: "In welke vorm komt een rapport?", a: "Als mail met de cijfers erin, als bericht in Teams of als bijlage, bijvoorbeeld in Excel." },
      { q: "Kunnen we later rapporten toevoegen?", a: "Ja. Omdat de data al op het platform staat, is een nieuw rapport meestal snel gemaakt." },
      { q: "Kan een leverancier of klant ook een rapport krijgen?", a: "Ja, bijvoorbeeld een leverancier met zijn eigen leverbetrouwbaarheid. Hij ziet dan alleen zijn eigen cijfers." },
    ],
  },
  {
    slug: "bouwen-op-je-data",
    navLabel: "Bouwen op je data",
    card: "Een eigen app of dashboard op dezelfde cijfers. Wij bouwen het, of je team doet het zelf.",
    metaTitle: "Apps en dashboards op je eigen data | DC Data",
    metaDescription:
      "Eigen apps en dashboards, ook in Power BI, op betrouwbare bedrijfsdata. Door ons gebouwd of door je eigen team, op één dataplatform met vaste definities.",
    hero: {
      eyebrow: "Bouwen op je data",
      heading: "Eigen apps en dashboards. Met cijfers die kloppen.",
      subheading:
        "Een Power BI-dashboard voor de directie, een orderbord voor het magazijn of een klantoverzicht voor sales. Alles draait op hetzelfde dataplatform, dus overal dezelfde, actuele cijfers. Wij bouwen het voor je, of je team doet het zelf.",
    },
    problems: {
      heading: "Het probleem met losse dashboards en apps.",
      items: [
        "De data zit als export in het dashboard of de app en is na een week oud.",
        "Elk dashboard rekent marge net anders, dus overal andere cijfers.",
        "Inloggegevens van het ERP staan in de code, en iedereen ziet alles.",
      ],
    },
    features: {
      heading: "Bouwen op het platform.",
      intro:
        "Wisselende vraag? Stel hem in de chat. Een vast dashboard of scherm dat elke dag terugkomt? Bouw het op het platform.",
      items: [
        { title: "Dashboard of een eigen app", text: "Een dashboard, bijvoorbeeld in Power BI, leest direct uit het platform. Voor een eigen app zetten we een API klaar. Allebei met actuele data, geen exports." },
        { title: "Dezelfde definities", text: "De marge in je dashboard is dezelfde marge als in je app, je AI-tool en je rapporten." },
        { title: "Rechten per rol", text: "In een dashboard ziet iedereen alleen de cijfers die bij zijn rol horen. Elke app krijgt een eigen sleutel. ERP-wachtwoorden komen nooit in de code." },
        { title: "Wij bouwen, of jij", text: "We bouwen het dashboard of de app voor je. Of je team maakt het zelf, en wij helpen op weg." },
      ],
    },
    steps: {
      heading: "Zo komt het er.",
      items: [
        { title: "Bespreek je idee", text: "Wat wil je zien, voor wie en hoe vaak?" },
        { title: "Data klaar", text: "We zetten de data klaar die het dashboard of de app nodig heeft, met de juiste rechten." },
        { title: "Bouwen", text: "Wij bouwen het, of je team bouwt zelf met onze hulp." },
      ],
    },
    faqs: [
      { q: "Moet ik kunnen programmeren?", a: "Nee. Wij kunnen het bouwen. Wil je team het zelf doen, dan komt een dashboardtool of Claude Code een heel eind. Wij helpen bij de start." },
      { q: "Wat is het verschil met chat met je data?", a: "Chat is voor vragen die vandaag opkomen. Een dashboard of app is voor een vast scherm dat elke dag terugkomt, zoals een bord in het magazijn of een klantoverzicht." },
      { q: "Is het veilig?", a: "Elke app krijgt een eigen sleutel met alleen de data die hij nodig heeft. Je kunt een sleutel altijd intrekken." },
      { q: "We werken al met Power BI. Kan dat?", a: "Ja. Power BI sluit direct aan op het platform. Bestaande rapporten kunnen we overzetten naar dezelfde data. Nieuwe maak je zelf of bouwen wij." },
    ],
  },
  {
    slug: "datawarehouse",
    navLabel: "Datawarehouse",
    card: "Het fundament: al je data gestructureerd op één plek. Ook los, bijvoorbeeld onder Power BI.",
    metaTitle: "Datawarehouse bouwen voor je bedrijfsdata | DC Data Consultancy",
    metaDescription:
      "Een datawarehouse dat al je bronnen samenbrengt met vaste definities en historie. In je eigen cloud of als dienst, als basis voor Power BI, AI en rapportages.",
    hero: {
      eyebrow: "Datawarehouse",
      heading: "Eén bron voor al je cijfers.",
      subheading:
        "Je ERP is gemaakt om orders te verwerken, niet om vragen te beantwoorden. Een datawarehouse zet al je bronnen netjes naast elkaar, met vaste definities en historie. De basis voor Power BI, AI en rapportages.",
    },
    problems: {
      heading: "Herkenbaar?",
      items: [
        "Vergaderingen gaan over welk getal klopt, niet over wat het betekent.",
        "Rapporten draaien direct op het ERP en maken het traag.",
        "Na een overname of een nieuw systeem passen de cijfers niet meer op elkaar.",
      ],
    },
    features: {
      heading: "Wat je krijgt.",
      items: [
        { title: "Alle bronnen samen", text: "Ook meerdere ERP's of administraties, bijvoorbeeld na een overname of per vestiging." },
        { title: "Vaste definities", text: "Omzet, marge en voorraad zijn één keer vastgelegd en getest." },
        { title: "Historie", text: "Vergelijk dit kwartaal met twee jaar geleden, ook als je bronsysteem dat niet bewaart." },
        { title: "Gangbare techniek", text: "Gebouwd met bijvoorbeeld Microsoft Fabric en dbt. Je eigen IT kan meekijken en meebeheren." },
        { title: "Jouw cloud of de onze", text: "In je eigen omgeving ben je eigenaar van data en code. Als dienst regelen wij het beheer. Overstappen kan altijd." },
      ],
    },
    steps: {
      heading: "Zo komt het er.",
      items: [
        { title: "Inventarisatie", text: "Welke bronnen, welke vragen en welke definities." },
        { title: "Bouwen", text: "Koppelingen, datamodel en tests. De eerste versie staat meestal binnen 2 weken." },
        { title: "Beheer", text: "Verandert er iets in een bronsysteem, dan passen wij het warehouse aan." },
      ],
    },
    faqs: [
      { q: "Wat is het verschil met het dataplatform?", a: "Het datawarehouse is het fundament. Het dataplatform is het warehouse plus de koppeling met AI-tools, rechten per rol en de toepassingen erop." },
      { q: "Kan ik het datawarehouse los afnemen?", a: "Ja, bijvoorbeeld als basis onder Power BI. Je kunt er later altijd AI aan koppelen." },
      { q: "Werkt het met ons ERP?", a: "Heeft je systeem een API, een database of een export, dan kunnen we het koppelen." },
      { q: "Kan onze IT het overnemen?", a: "Ja. Alles staat in je eigen omgeving, met documentatie. Je IT kan meebeheren of het helemaal overnemen." },
      { q: "Zijn er back-ups?", a: "Ja. De ruwe data uit je bronnen gaat elke dag naar een aparte back-up. Een kopie kan 90 dagen lang door niemand worden gewijzigd of verwijderd, ook niet door een beheerder. Alle cijfers en rapportages kunnen we uit die data opnieuw opbouwen. In je eigen cloud bepaal je zelf of de back-up aan staat en hoe lang hij blijft." },
    ],
  },
];

export const platformHref = (slug: string) => (slug ? `/platform/${slug}` : "/platform");

export const getPlatformPage = (slug: string) => {
  const page = platformPages.find((p) => p.slug === slug);
  if (!page) throw new Error(`Unknown platform page: ${slug}`);
  return page;
};

// Page-specific sections.

export const hosting = {
  eyebrow: "Twee manieren",
  heading: "In jouw cloud, of als dienst bij ons.",
  intro: "Je kiest zelf waar het platform draait. De toepassingen en de rechten per rol zijn in beide gevallen hetzelfde.",
  options: [
    {
      title: "In jouw cloud",
      text: "Wij bouwen het platform in je eigen cloudomgeving, bijvoorbeeld Microsoft Azure.",
      points: [
        "Jij bent eigenaar van data en code",
        "Past binnen je eigen IT- en beveiligingsbeleid",
        "Je IT kan meekijken en meebeheren",
      ],
    },
    {
      title: "Als dienst bij ons",
      text: "Het platform draait in onze omgeving. Jij gebruikt het, wij regelen de rest.",
      points: [
        "Geen eigen cloudomgeving nodig",
        "Eigen afgeschermde omgeving per klant",
        "Data in de EU",
        "Beheer, updates en monitoring geregeld",
        "Later naar je eigen cloud verhuizen kan",
      ],
    },
  ],
} as const;

export const reportGroups = {
  eyebrow: "Voorbeelden",
  heading: "Welke rapporten teams vaak automatisch krijgen.",
  groups: [
    { team: "Directie", items: ["Omzet en marge per week", "Maandcijfers tegenover vorig jaar", "Signaal als de marge zakt"] },
    { team: "Finance", items: ["Openstaande posten voor de afsluiting", "Debiteuren op ouderdom", "Aansluiting ERP en boekhouding"] },
    { team: "Inkoop", items: ["Orders die op voorraad wachten", "Bestelvoorstel per artikel", "Leverbetrouwbaarheid per leverancier"] },
    { team: "Sales", items: ["Omzet per klant deze maand", "Klanten die minder bestellen dan normaal", "Openstaande offertes"] },
    { team: "Marketing", items: ["Opbrengst per advertentie-euro", "Retouren per product", "Nieuwe tegenover terugkerende klanten"] },
  ],
} as const;

export const buildIdeas = [
  "Dashboard voor de directie",
  "Margedashboard per kanaal",
  "Orderbord voor het magazijn",
  "Klantoverzicht voor sales",
  "Doelenbord op kantoor",
  "Voorraadscherm met minimumvoorraad",
  "Debiteurenlijst voor finance",
  "Projectcockpit met nacalculatie",
] as const;

export const warehouseExplainer = {
  eyebrow: "Uitleg",
  heading: "Waarom niet gewoon rapporteren uit je ERP?",
  left: {
    title: "Je ERP",
    text: "Gemaakt om het werk te doen: orders invoeren, voorraad bijhouden, facturen maken. Vragen over meerdere maanden of systemen maken het traag, en oude gegevens worden vaak overschreven.",
  },
  right: {
    title: "Je datawarehouse",
    text: "Gemaakt om vragen te beantwoorden. Alle bronnen staan netjes naast elkaar, de historie blijft bewaard en definities zijn één keer vastgelegd en getest.",
  },
} as const;
