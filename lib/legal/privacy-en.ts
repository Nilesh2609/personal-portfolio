import { SOCIAL_LINKS } from "@/lib/constants";
import type { LegalPage } from "./types";

export const privacyEn: LegalPage = {
  title: { text: "Privacy", width: 92, viewBoxWidth: 150 },
  lead: "This site collects as little as it can. There is no analytics, no tracking, no advertising and no error reporting, and no cookie is set when you read it. Nothing about you reaches anyone else unless you choose to use the chatbot or send a postcard.",
  sections: [
    {
      heading: "Who is responsible",
      body: [
        `Nilesh Suvarna. Anything on this page can be raised with me at ${SOCIAL_LINKS.email} and I answer it myself.`,
        "There is no data protection officer. The site does not process personal data on the scale that would require one.",
      ],
    },
    {
      heading: "When you open a page",
      body: [
        "The site is hosted by Vercel Inc. in the United States, which records each request in a server log: the IP address it came from, the time, the page requested, the referring page if there is one, and the browser's user-agent string.",
        "That log is what makes it possible to deliver the site and to see when something is broken or being attacked. The legal basis is legitimate interest, Art. 6(1)(f) GDPR. I do not read these logs routinely, and nothing in them is combined with anything else or used to build a profile.",
      ],
    },
    {
      heading: "No cookies, no analytics",
      body: [
        "Reading this site sets no cookie and runs no analytics, tracking pixel, advertising script or error reporter.",
        "Two small values are kept by your own browser and are never transmitted: visited-work, which remembers which case studies you have opened so the cursor can mention it, and splash_seen, which stops the opening animation replaying. Clearing this site's data in your browser removes both.",
        "One cookie, pc_admin, exists only for me. It is set when I sign in to review postcards and lasts twelve hours. You will never be given it.",
      ],
    },
    {
      heading: "Fonts and other assets",
      body: [
        "Every font, image, script and stylesheet is served from this site's own domain. Nothing is fetched from Google Fonts or any other content delivery network, so opening a page does not announce your visit to a third party.",
      ],
    },
    {
      heading: "The chatbot",
      body: [
        "If you use the chat page, the text you type is sent to a language model together with a set of notes about my work, and the reply comes back to your browser. The model is operated by Google LLC in the United States; if Google is temporarily unavailable, the same request goes to Groq, Inc., also in the United States.",
        "The conversation is not stored on any server of mine. It lives in the open tab and disappears when you close it, unless you use the export button to save it yourself.",
        "What those providers do with the text is governed by their own terms, and depending on the plan in use they may retain or review it for a period. So please do not type anything into the chat that you would not want to leave this site. The legal basis is legitimate interest in answering questions about my work, Art. 6(1)(f) GDPR; you are free simply not to use it, and the same questions can go to my email instead.",
        "To stop the feature being run up as a bill, each request also counts against a limit. The counter is keyed to a salted one-way hash of your IP address, never the address itself, and the row is deleted once its window has passed.",
      ],
    },
    {
      heading: "Postcards",
      body: [
        "If you send a postcard, what you put in the form is stored and published on the public postcard wall, where anyone can read it: the city, a name if you give one, your message, the paper you picked and the signature if you draw one. The legal basis is your consent, Art. 6(1)(a) GDPR, given by sending the card. Please treat the name field as optional and do not put anything in the message you would not want read publicly.",
        `Cards are kept until I remove them or until you ask me to. A request to ${SOCIAL_LINKS.email} is enough and needs no reason; tell me roughly which card is yours and I will take it down.`,
        "The same rate limit applies as for the chat, using a salted one-way hash of your IP address. The hash is stored next to the card only for as long as the limit it enforces, one hour, and an automatic job then deletes it. The card outlives the hash.",
      ],
    },
    {
      heading: "Who receives data",
      rows: [
        {
          term: "Vercel Inc., USA",
          detail:
            "Hosting. Sees every request and its server log, including your IP address.",
        },
        {
          term: "Convex, Inc., USA",
          detail:
            "Database. Holds published postcards and the rate-limit counters. Sees no IP address, only the salted hash.",
        },
        {
          term: "Google LLC, USA",
          detail:
            "Language model behind the chatbot. Sees what you type into the chat, and nothing else about you.",
        },
        {
          term: "Groq, Inc., USA",
          detail:
            "Stands in for Google when it is rate limited. Sees the same chat text, and only then.",
        },
      ],
      body: [
        "There is nobody else. No data is sold, and none of it is used for advertising.",
      ],
    },
    {
      heading: "Data outside the EU",
      body: [
        "All four providers above are in the United States, so using the chat or the postcard form involves a transfer there. Those transfers are covered by the providers' data processing terms, which rely on the European Commission's standard contractual clauses and, where the provider is certified, on the EU-US Data Privacy Framework.",
        "US authorities may have access rights that EU law does not provide for, and that risk cannot be fully excluded. Reading the site involves the hosting log; the chat and the postcard form are both optional.",
      ],
    },
    {
      heading: "Your rights",
      body: [
        "You can ask me for a copy of anything held about you (Art. 15), for it to be corrected (Art. 16) or deleted (Art. 17), for its use to be restricted (Art. 18), for it in a portable form (Art. 20), and you can object to processing based on legitimate interest (Art. 21). Where processing rests on consent, as postcards do, you can withdraw it at any time without affecting what was lawful before.",
        `All of it goes to ${SOCIAL_LINKS.email}.`,
        "You also have the right to complain to a supervisory authority. The one responsible for me is Die Landesbeauftragte für den Datenschutz Niedersachsen, though you may approach the authority where you live instead.",
      ],
    },
    {
      heading: "Changes",
      body: [
        "If the site starts doing something new with data, this page changes with it, and the date above changes too. There is no archive of earlier versions.",
      ],
    },
  ],
};
