import type { Locale } from "@/lib/i18n";

export interface Favourite {
  title: string;
  caption: string;
}

export const favourites: Record<Locale, Favourite[][]> = {
  en: [
    [
      { title: "The Design of Everyday Things", caption: "Still the clearest book on affordance" },
      { title: "Kinfolk, issue 42", caption: "Editorial pacing I keep returning to" },
      { title: "Thinking in Systems", caption: "Feedback loops, patiently explained" },
      { title: "The Shape of Design", caption: "Craft as a moral position" },
    ],
    [
      { title: "Perfect Days", caption: "Routine as a form of care" },
      { title: "Jiro Dreams of Sushi", caption: "Repetition until it becomes taste" },
      { title: "Paterson", caption: "Small noticing, every day" },
      { title: "Rear Window", caption: "One room, complete world" },
    ],
    [
      { title: "Dieter Rams", caption: "Less, but done thoroughly" },
      { title: "Hideaki Anno", caption: "Restraint next to excess" },
      { title: "Jony Chen", caption: "A former manager who taught me editing" },
      { title: "Sumi-e masters", caption: "One gesture, no correction" },
    ],
    [
      { title: "Teenage Engineering OP-1", caption: "Constraint as an interface" },
      { title: "Muji notebook", caption: "The lowest-friction thinking tool" },
      { title: "Kinto travel tumbler", caption: "Quiet objects age better" },
      { title: "Linear", caption: "Software that respects momentum" },
    ],
    [
      { title: "Kyoto, in the rain", caption: "Paper, wood, and grey light" },
      { title: "Tempelhofer Feld", caption: "An airport that became a field" },
      { title: "Bandra, evening", caption: "The city I keep measuring against" },
      { title: "Any long train", caption: "Best desk I have ever had" },
    ],
  ],
  de: [
    [
      { title: "The Design of Everyday Things", caption: "Immer noch das klarste Buch über Affordanzen" },
      { title: "Kinfolk, Ausgabe 42", caption: "Ein redaktioneller Rhythmus, zu dem ich zurückkehre" },
      { title: "Thinking in Systems", caption: "Rückkopplungsschleifen, geduldig erklärt" },
      { title: "The Shape of Design", caption: "Handwerk als Haltung" },
    ],
    [
      { title: "Perfect Days", caption: "Routine als Form von Fürsorge" },
      { title: "Jiro Dreams of Sushi", caption: "Wiederholung, bis daraus Geschmack wird" },
      { title: "Paterson", caption: "Kleines Bemerken, jeden Tag" },
      { title: "Das Fenster zum Hof", caption: "Ein Zimmer, eine ganze Welt" },
    ],
    [
      { title: "Dieter Rams", caption: "Weniger, aber gründlich" },
      { title: "Hideaki Anno", caption: "Zurückhaltung direkt neben Exzess" },
      { title: "Jony Chen", caption: "Ein früherer Chef, der mir das Kürzen beibrachte" },
      { title: "Sumi-e-Meister", caption: "Eine Geste, keine Korrektur" },
    ],
    [
      { title: "Teenage Engineering OP-1", caption: "Beschränkung als Interface" },
      { title: "Muji-Notizbuch", caption: "Das reibungsloseste Denkwerkzeug" },
      { title: "Kinto-Thermobecher", caption: "Stille Objekte altern besser" },
      { title: "Linear", caption: "Software, die Schwung respektiert" },
    ],
    [
      { title: "Kyoto, im Regen", caption: "Papier, Holz und graues Licht" },
      { title: "Tempelhofer Feld", caption: "Ein Flughafen, der ein Feld wurde" },
      { title: "Bandra, abends", caption: "Die Stadt, an der ich alles messe" },
      { title: "Irgendein langer Zug", caption: "Der beste Schreibtisch, den ich je hatte" },
    ],
  ],
};
