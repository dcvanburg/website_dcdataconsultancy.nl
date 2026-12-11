// Privacyverklaring (art. 13 en 14 AVG). Legal text: change only together with the source
// docs in lakeforge-hosting docs/legal, and update `updated` on every change.
import type { LegalDoc } from "@/components/LegalPage";

export const privacyStatement: LegalDoc = {
  path: "/privacy",
  metaTitle: "Privacyverklaring | DC Data Consultancy",
  metaDescription:
    "Welke persoonsgegevens DC Data Consultancy verwerkt, waarom, hoe lang we ze bewaren en welke rechten je hebt. Geen cookies en geen tracking op deze website.",
  heading: "Privacyverklaring",
  intro:
    "Hier lees je welke persoonsgegevens we verwerken als je deze website bezoekt, contact met ons opneemt of met ons samenwerkt. Kort gezegd: we verzamelen zo weinig mogelijk, we plaatsen geen cookies en we verkopen niets door.",
  updated: "11 december 2026",
  sections: [
    {
      heading: "Wie wij zijn",
      blocks: [
        {
          p: "DC Data B.V., handelend onder de naam DC Data Consultancy, is verantwoordelijk voor de verwerkingen in deze verklaring. Ons adres is Zuilenstraat 82, 4813 AC Breda, KvK 85170518. Vragen over privacy stel je aan Dennis van Burg via dennis@dcdataconsultancy.nl.",
        },
      ],
    },
    {
      heading: "Waar deze verklaring niet over gaat",
      blocks: [
        {
          p: "Bouwen of beheren we een dataplatform voor je werkgever of opdrachtgever, dan verwerken we de gegevens in dat platform in opdracht van die organisatie. Denk aan gegevens uit het ERP of de boekhouding, je werkaccount en de vragen die je via je AI-tool stelt. Die organisatie is daarvoor verantwoordelijk en heeft met ons een verwerkersovereenkomst. Met vragen over die gegevens ga je eerst naar die organisatie. Hoe we het platform beveiligen, lees je op de pagina Veiligheid.",
        },
      ],
    },
    {
      heading: "Welke gegevens we verwerken en waarom",
      blocks: [
        { h3: "Je bezoekt deze website" },
        {
          list: [
            "Welke gegevens: Je IP-adres, het type browser en apparaat, de pagina die je opvraagt en het tijdstip. Je browser stuurt die gegevens mee met elk verzoek.",
            "Waarvoor: Om de website te tonen, storingen op te sporen en misbruik zoals aanvallen tegen te gaan.",
            "Grondslag: Ons gerechtvaardigd belang bij een veilige en werkende website (art. 6 lid 1 sub f AVG).",
            "Hoe lang: In ons overzicht zijn ze na hoogstens een dag weg. Vercel noemt voor zijn eigen beveiligingslogs geen vaste termijn en bewaart ze volgens zijn privacyverklaring niet langer dan nodig voor zijn wettelijke en contractuele plichten. We bekijken ze alleen bij een storing of aanval.",
          ],
        },
        { h3: "Je neemt contact met ons op" },
        {
          list: [
            "Welke gegevens: Je naam, e-mailadres, eventueel je telefoonnummer, bedrijf en functie, en de inhoud van je bericht.",
            "Waarvoor: Om je vraag te beantwoorden en, als je dat wilt, een kennismaking of offerte te plannen.",
            "Grondslag: Ons gerechtvaardigd belang om vragen te beantwoorden, of stappen op jouw verzoek voordat we een overeenkomst sluiten (art. 6 lid 1 sub b en f AVG).",
            "Hoe lang: Tot 2 jaar na het laatste contact. Wordt het een opdracht, dan geldt de termijn hieronder.",
          ],
        },
        { h3: "Je organisatie is klant of opdrachtgever" },
        {
          list: [
            "Welke gegevens: Naam, functie en zakelijke contactgegevens van contactpersonen, offertes, overeenkomsten, urenregistraties, facturen en betalingen.",
            "Waarvoor: Om de opdracht uit te voeren, te factureren en onze administratie bij te houden.",
            "Grondslag: De uitvoering van de overeenkomst en onze wettelijke bewaarplicht (art. 6 lid 1 sub b en c AVG). Ben je contactpersoon van een klant, dan is de grondslag ons gerechtvaardigd belang om met je organisatie samen te werken (art. 6 lid 1 sub f AVG).",
            "Hoe lang: Administratie en facturen 7 jaar, omdat de wet dat eist. Overige gegevens tot 2 jaar na het einde van de samenwerking.",
            "Herkomst: Krijgen we je gegevens niet van jou zelf, dan komen ze van je organisatie, bijvoorbeeld omdat een collega je als contactpersoon opgeeft.",
          ],
        },
        {
          p: "Je bent niet verplicht ons gegevens te geven. Zonder contactgegevens kunnen we je vraag niet beantwoorden, en zonder factuurgegevens kunnen we geen opdracht uitvoeren.",
        },
      ],
    },
    {
      heading: "Geen cookies en geen tracking",
      blocks: [
        {
          p: "Deze website plaatst geen cookies en gebruikt geen analysediensten, advertentienetwerken of trackingpixels. De lettertypen staan op onze eigen server, dus je browser maakt geen verbinding met Google Fonts. Klik je op de link naar LinkedIn, dan geldt vanaf dat moment de privacyverklaring van LinkedIn.",
        },
      ],
    },
    {
      heading: "Met wie we gegevens delen",
      blocks: [
        {
          p: "We verkopen geen persoonsgegevens en delen ze niet voor marketing. We werken met een paar dienstverleners die gegevens alleen in onze opdracht verwerken:",
        },
        {
          list: [
            "Vercel, voor het hosten van deze website.",
            "Google, voor onze e-mail en agenda (Google Workspace).",
            "Anthropic, voor de AI-assistent Claude, die we bij ons werk gebruiken, ook bij e-mail, agenda en administratie. We gebruiken een zakelijk abonnement: Anthropic gebruikt die gegevens niet om modellen te trainen.",
            "e-Boekhouden.nl, voor onze boekhouding en facturen.",
          ],
        },
        {
          p: "Daarnaast kan onze boekhouder of accountant onze administratie inzien, en geven we gegevens aan de Belastingdienst of een andere instantie als de wet ons daartoe verplicht. Stuur je ons een bericht via LinkedIn, dan verwerkt LinkedIn dat bericht onder zijn eigen privacyverklaring.",
        },
      ],
    },
    {
      heading: "Gegevens buiten de EU",
      blocks: [
        {
          p: "Vercel en Google zijn Amerikaanse bedrijven. Daardoor kunnen gegevens in de Verenigde Staten worden verwerkt. Beide bedrijven zijn aangesloten bij het EU-VS Data Privacy Framework. Voor dat kader heeft de Europese Commissie besloten dat de bescherming passend is. Daarnaast gelden de standaardcontractbepalingen van de Europese Commissie. Een kopie daarvan kun je bij ons opvragen. Voor e-mail is onze contractpartij Google Cloud EMEA in Ierland. Anthropic is ook een Amerikaans bedrijf. Onze contractpartij is Anthropic Ireland. Voor doorgifte naar de Verenigde Staten gelden de standaardcontractbepalingen. e-Boekhouden.nl verwerkt onze administratie binnen de EU.",
        },
      ],
    },
    {
      heading: "Hoe we je gegevens beveiligen",
      blocks: [
        {
          p: "We gebruiken accounts met tweestapsverificatie, versleutelde verbindingen en opslag, en geven alleen toegang aan wie die nodig heeft. Gaat er toch iets mis met persoonsgegevens, dan melden we dat waar nodig aan de Autoriteit Persoonsgegevens en aan jou.",
        },
      ],
    },
    {
      heading: "Je rechten",
      blocks: [
        { p: "Je hebt het recht om:" },
        {
          list: [
            "je gegevens in te zien;",
            "onjuiste gegevens te laten verbeteren;",
            "je gegevens te laten verwijderen, behalve wat we volgens de wet moeten bewaren;",
            "de verwerking te laten beperken;",
            "bezwaar te maken tegen een verwerking op basis van ons gerechtvaardigd belang;",
            "gegevens die je zelf gaf, in een gangbaar bestand te ontvangen.",
          ],
        },
        {
          p: "Stuur je verzoek naar dennis@dcdataconsultancy.nl. We reageren binnen een maand. Soms vragen we je eerst te laten zien wie je bent, zodat we gegevens niet aan de verkeerde persoon geven.",
        },
        {
          p: "Ben je het niet eens met hoe we met je gegevens omgaan, laat het ons dan eerst weten. Je kunt ook een klacht indienen bij de Autoriteit Persoonsgegevens via autoriteitpersoonsgegevens.nl.",
        },
      ],
    },
    {
      heading: "Geen geautomatiseerde besluiten",
      blocks: [
        {
          p: "We nemen geen besluiten over jou die alleen door een computer worden genomen, en we maken geen profielen van bezoekers.",
        },
      ],
    },
    {
      heading: "Wijzigingen",
      blocks: [
        {
          p: "Verandert er iets in hoe we met persoonsgegevens omgaan, dan passen we deze verklaring aan. Bovenaan staat de datum van de laatste wijziging.",
        },
      ],
    },
  ],
};
