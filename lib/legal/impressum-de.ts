import { POSTAL_ADDRESS, SOCIAL_LINKS } from "@/lib/constants";
import type { LegalPage } from "./types";

/** The authoritative version: the Impressum is a requirement of German law. */
export const impressumDe: LegalPage = {
  title: { text: "Impressum", width: 117, viewBoxWidth: 191 },
  lead: "Wer hinter dieser Seite steht, wie Sie mich erreichen und wer für den Inhalt geradesteht. Die Angaben, die § 5 DDG verlangt, und die Person, die nach § 18 Abs. 2 MStV verantwortlich ist.",
  sections: [
    {
      heading: "Angaben gemäß § 5 DDG",
      rows: [
        { term: "Name", detail: "Nilesh Suvarna" },
        { term: "Anschrift", detail: POSTAL_ADDRESS.join(", ") },
        { term: "E-Mail", detail: SOCIAL_LINKS.email },
        { term: "Tätigkeit", detail: "Produktdesigner" },
      ],
      body: [
        "Am schnellsten erreichen Sie mich per E-Mail; ich lese und beantworte sie selbst.",
        "Eine Umsatzsteuer-Identifikationsnummer nach § 27a UStG liegt nicht vor.",
      ],
    },
    {
      heading: "Verantwortlich für den Inhalt nach § 18 Abs. 2 MStV",
      body: ["Nilesh Suvarna, Anschrift wie oben."],
    },
    {
      heading: "Haftung für Inhalte",
      body: [
        "Die Inhalte dieser Seite habe ich nach bestem Wissen erstellt. Für ihre Richtigkeit, Vollständigkeit und Aktualität kann ich keine Gewähr übernehmen.",
        "Als Diensteanbieter bin ich nach § 7 Abs. 1 DDG für eigene Inhalte verantwortlich, nach §§ 8 bis 10 DDG aber nicht verpflichtet, fremde Informationen zu überwachen oder nach Umständen zu forschen, die auf eine rechtswidrige Tätigkeit hinweisen. Sobald mir eine konkrete Rechtsverletzung bekannt wird, entferne ich den Inhalt.",
      ],
    },
    {
      heading: "Haftung für Links",
      body: [
        "Diese Seite verlinkt auf externe Seiten, auf deren Inhalte ich keinen Einfluss habe. Zum Zeitpunkt der Verlinkung war dort nichts Rechtswidriges erkennbar.",
        "Eine dauerhafte inhaltliche Kontrolle verlinkter Seiten ist ohne konkrete Anhaltspunkte nicht zumutbar. Werde ich auf eine Rechtsverletzung hingewiesen, entferne ich den Link.",
      ],
    },
    {
      heading: "Urheberrecht",
      body: [
        "Die Texte, Zeichnungen, Fotografien und der Code dieser Seite stammen von mir und unterliegen dem deutschen Urheberrecht. Vervielfältigung, Bearbeitung und Verbreitung außerhalb der Schranken des Urheberrechts brauchen meine Zustimmung — fragen Sie mich einfach, meistens sage ich ja.",
        "Einige Fotografien auf der Seite Über mich stammen von anderen und stehen unter einer Creative-Commons-Lizenz. Sie sind auf der Seite Bildnachweise einzeln genannt.",
      ],
    },
    {
      heading: "Streitbeilegung",
      body: [
        "Die Online-Streitbeilegungsplattform der Europäischen Kommission wurde im Juli 2025 eingestellt; ein Link darauf führte ins Leere und fehlt hier deshalb.",
        "Zur Teilnahme an einem Streitbeilegungsverfahren vor einer Verbraucherschlichtungsstelle bin ich weder bereit noch verpflichtet.",
      ],
    },
  ],
};
