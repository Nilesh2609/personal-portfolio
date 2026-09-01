import type { Locale } from "@/lib/i18n";

export interface Favourite {
  title: string;
  caption: string;
}

export const favourites: Record<Locale, Favourite[][]> = {
  en: [
    [
      { title: "The Design of Everyday Things", caption: "Lorem ipsum dolor sit amet" },
      { title: "Kinfolk, issue 42", caption: "Consectetur adipiscing elit" },
      { title: "Thinking in Systems", caption: "Sed do eiusmod tempor" },
      { title: "The Shape of Design", caption: "Incididunt ut labore" },
    ],
    [
      { title: "Perfect Days", caption: "Ut enim ad minim veniam" },
      { title: "Jiro Dreams of Sushi", caption: "Quis nostrud exercitation" },
      { title: "Paterson", caption: "Ullamco laboris nisi" },
      { title: "Rear Window", caption: "Aliquip ex ea commodo" },
    ],
    [
      { title: "Dieter Rams", caption: "Duis aute irure dolor" },
      { title: "Hideaki Anno", caption: "In reprehenderit voluptate" },
      { title: "Jony Chen", caption: "Velit esse cillum dolore" },
      { title: "Sumi-e masters", caption: "Eu fugiat nulla pariatur" },
    ],
    [
      { title: "Teenage Engineering OP-1", caption: "Excepteur sint occaecat" },
      { title: "Muji notebook", caption: "Cupidatat non proident" },
      { title: "Kinto travel tumbler", caption: "Sunt in culpa qui officia" },
      { title: "Linear", caption: "Deserunt mollit anim" },
    ],
    [
      { title: "Mumbai", caption: "India" },
      { title: "Hamburg", caption: "Germany" },
      { title: "Munich", caption: "Germany" },
      { title: "Heisdorf", caption: "Luxembourg" },
    ],
  ],
  de: [
    [
      { title: "The Design of Everyday Things", caption: "Lorem ipsum dolor sit amet" },
      { title: "Kinfolk, Ausgabe 42", caption: "Consectetur adipiscing elit" },
      { title: "Thinking in Systems", caption: "Sed do eiusmod tempor" },
      { title: "The Shape of Design", caption: "Incididunt ut labore" },
    ],
    [
      { title: "Perfect Days", caption: "Ut enim ad minim veniam" },
      { title: "Jiro Dreams of Sushi", caption: "Quis nostrud exercitation" },
      { title: "Paterson", caption: "Ullamco laboris nisi" },
      { title: "Das Fenster zum Hof", caption: "Aliquip ex ea commodo" },
    ],
    [
      { title: "Dieter Rams", caption: "Duis aute irure dolor" },
      { title: "Hideaki Anno", caption: "In reprehenderit voluptate" },
      { title: "Jony Chen", caption: "Velit esse cillum dolore" },
      { title: "Sumi-e-Meister", caption: "Eu fugiat nulla pariatur" },
    ],
    [
      { title: "Teenage Engineering OP-1", caption: "Excepteur sint occaecat" },
      { title: "Muji-Notizbuch", caption: "Cupidatat non proident" },
      { title: "Kinto-Thermobecher", caption: "Sunt in culpa qui officia" },
      { title: "Linear", caption: "Deserunt mollit anim" },
    ],
    [
      { title: "Mumbai", caption: "Indien" },
      { title: "Hamburg", caption: "Deutschland" },
      { title: "München", caption: "Deutschland" },
      { title: "Heisdorf", caption: "Luxemburg" },
    ],
  ],
};
