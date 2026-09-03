import type { Locale } from "@/lib/i18n";

export interface Favourite {
  title: string;
  caption: string;
  image?: string;
}

export const favourites: Record<Locale, Favourite[][]> = {
  en: [
    [
      { title: "The Alchemist", caption: "Paulo Coelho" },
      { title: "The Immortals of Meluha", caption: "Amish Tripathi" },
      { title: "The Design of Everyday Things", caption: "Don Norman" },
      {
        title: "100 Things Every Designer Needs to Know About People",
        caption: "Susan Weinschenk",
      },
    ],
    [
      { title: "Perfect Days", caption: "Ut enim ad minim veniam" },
      { title: "Jiro Dreams of Sushi", caption: "Quis nostrud exercitation" },
      { title: "Paterson", caption: "Ullamco laboris nisi" },
      { title: "Rear Window", caption: "Aliquip ex ea commodo" },
    ],
    [
      {
        title: "Monil Gosar",
        caption: "My best friend",
        image: "/monil-gosar.jpg",
      },
      { title: "Rick Rubin", caption: "Creative thinker" },
      { title: "Cristiano Ronaldo", caption: "Footballer" },
      { title: "Sir Alex Ferguson", caption: "Football manager" },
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
      { title: "Luxembourg City/Heisdorf", caption: "Luxembourg" },
    ],
  ],
  de: [
    [
      { title: "Der Alchimist", caption: "Paulo Coelho" },
      { title: "The Immortals of Meluha", caption: "Amish Tripathi" },
      { title: "The Design of Everyday Things", caption: "Don Norman" },
      {
        title: "100 Things Every Designer Needs to Know About People",
        caption: "Susan Weinschenk",
      },
    ],
    [
      { title: "Perfect Days", caption: "Ut enim ad minim veniam" },
      { title: "Jiro Dreams of Sushi", caption: "Quis nostrud exercitation" },
      { title: "Paterson", caption: "Ullamco laboris nisi" },
      { title: "Das Fenster zum Hof", caption: "Aliquip ex ea commodo" },
    ],
    [
      {
        title: "Monil Gosar",
        caption: "Mein bester Freund",
        image: "/monil-gosar.jpg",
      },
      { title: "Rick Rubin", caption: "Kreativer Denker" },
      { title: "Cristiano Ronaldo", caption: "Fußballer" },
      { title: "Sir Alex Ferguson", caption: "Fußballtrainer" },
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
      { title: "Luxemburg-Stadt/Heisdorf", caption: "Luxemburg" },
    ],
  ],
};
