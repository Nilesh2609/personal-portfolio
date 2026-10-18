import { POSTAL_ADDRESS, SOCIAL_LINKS } from "@/lib/constants";
import type { LegalPage } from "./types";

/**
 * A reading of the German page, which is the one that counts: the obligation
 * is German and so is its wording. The headings keep their statutes so the two
 * versions line up section for section.
 */
export const impressumEn: LegalPage = {
  title: { text: "Impressum", width: 117, viewBoxWidth: 191 },
  lead: "Who runs this site, how to reach me, and who answers for what is on it. These are the particulars German law asks for under § 5 DDG, and the person responsible for the content under § 18 (2) MStV. The German version of this page is the authoritative one.",
  sections: [
    {
      heading: "Particulars under § 5 DDG",
      rows: [
        { term: "Name", detail: "Nilesh Suvarna" },
        { term: "Address", detail: POSTAL_ADDRESS.join(", ") },
        { term: "Email", detail: SOCIAL_LINKS.email },
        { term: "Occupation", detail: "Product designer" },
      ],
      body: [
        "Email reaches me fastest; I read and answer it myself.",
        "There is no VAT identification number under § 27a UStG.",
      ],
    },
    {
      heading: "Responsible for the content under § 18 (2) MStV",
      body: ["Nilesh Suvarna, at the address above."],
    },
    {
      heading: "Liability for content",
      body: [
        "I have written what is on this site to the best of my knowledge. I cannot guarantee that all of it is accurate, complete or current.",
        "As a service provider I am responsible for my own content under § 7 (1) DDG, but §§ 8 to 10 DDG do not oblige me to monitor third-party information or to investigate circumstances suggesting unlawful activity. Once a specific infringement is brought to my attention, I remove the content.",
      ],
    },
    {
      heading: "Liability for links",
      body: [
        "This site links to other sites, over whose content I have no influence. At the time of linking, nothing unlawful was apparent on them.",
        "Permanently monitoring linked sites is not reasonable without concrete grounds for suspicion. If an infringement is brought to my attention, I remove the link.",
      ],
    },
    {
      heading: "Copyright",
      body: [
        "The writing, the drawings, the photographs and the code on this site are mine and are protected by German copyright law. Reproducing, adapting or distributing them beyond what copyright permits needs my agreement — just ask me, the answer is usually yes.",
        "A few of the photographs on the About page are other people's work, used under a Creative Commons licence. They are named individually on the Credits page.",
      ],
    },
    {
      heading: "Dispute resolution",
      body: [
        "The European Commission's online dispute resolution platform was discontinued in July 2025, so a link to it would lead nowhere and is not given here.",
        "I am neither willing nor obliged to take part in dispute resolution proceedings before a consumer arbitration board.",
      ],
    },
  ],
};
