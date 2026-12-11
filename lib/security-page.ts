// Veiligheid (footer page). Keep in line with the processor agreement in lakeforge-hosting
// docs/legal (it links here for art. 28 Data Act), and update `updated` on every change.
import type { LegalDoc } from "@/components/LegalPage";

export const securityPage: LegalDoc = {
  path: "/veiligheid",
  metaTitle: "Veiligheid | DC Data Consultancy",
  metaDescription: "Hoe DC Data Consultancy je data beschermt als je het dataplatform als dienst afneemt.",
  heading: "Veiligheid",
  intro:
    "Zo beschermen we je data als je het dataplatform als dienst afneemt. Draait het in je eigen cloud, dan beslist je eigen IT hierover.",
  updated: "11 december 2026",
  sections: [
    { heading: "Waar je data staat", blocks: [{ p: "In de EU, bij Microsoft Azure. Elke klant heeft een eigen, afgeschermde omgeving." }] },
    {
      heading: "Wie erbij kan",
      blocks: [{ p: "Alleen onze beheerder, met tweestapsverificatie. Beheeracties worden vastgelegd. AI-tools kunnen alleen lezen." }],
    },
    { heading: "Back-up", blocks: [{ p: "Elke dag, in een back-up die niemand kan wijzigen of wissen." }] },
    { heading: "Datalekken", blocks: [{ p: "Een datalek melden we je binnen 24 uur." }] },
    {
      heading: "Overheden buiten de EU",
      blocks: [
        {
          p: "Microsoft is een Amerikaans bedrijf en kan een verzoek van de Amerikaanse overheid krijgen. Wij geven zelf niets af zonder Europese of Nederlandse wettelijke grondslag, en laten het je vooraf weten als dat mag.",
        },
      ],
    },
    {
      heading: "Stoppen",
      blocks: [{ p: "Je krijgt je data in open formaten en de code van je platform mee. Daarna verwijderen we alles binnen 90 dagen." }],
    },
    { heading: "Afspraken", blocks: [{ p: "Alles staat in de verwerkersovereenkomst. Die krijg je bij elk voorstel." }] },
  ],
};
