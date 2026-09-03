import type { Locale } from "@/lib/i18n";

export interface Favourite {
  title: string;
  caption: string;
  image?: string;
  credit?: string;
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
      {
        title: "Rick Rubin",
        caption: "Creative thinker",
        image: "/rick-rubin.jpg",
        credit: "jasontheexploder · CC BY 3.0 · cropped",
      },
      {
        title: "Cristiano Ronaldo",
        caption: "Footballer",
        image: "/cristiano-ronaldo.jpg",
        credit: "Анна Нэсси · CC BY-SA 3.0 · cropped",
      },
      {
        title: "Sir Alex Ferguson",
        caption: "Football manager",
        image: "/sir-alex-ferguson.jpg",
        credit: "Austin Osuide · CC BY 2.0 · cropped",
      },
    ],
    [
      { title: "Teenage Engineering OP-1", caption: "Excepteur sint occaecat" },
      { title: "Muji notebook", caption: "Cupidatat non proident" },
      { title: "Kinto travel tumbler", caption: "Sunt in culpa qui officia" },
      { title: "Linear", caption: "Deserunt mollit anim" },
    ],
    [
      {
        title: "Mumbai",
        caption: "India",
        image: "/mumbai.jpg",
        credit: "SriSriChinmaya · CC BY-SA 4.0 · cropped",
      },
      {
        title: "Hamburg",
        caption: "Germany",
        image: "/hamburg.jpg",
        credit: "Dietmar Rabich · CC BY-SA 4.0 · cropped",
      },
      {
        title: "Munich",
        caption: "Germany",
        image: "/munich.jpg",
        credit: "Diliff · CC BY-SA 3.0 · cropped",
      },
      {
        title: "Luxembourg City/Heisdorf",
        caption: "Luxembourg",
        image: "/heisdorf.jpg",
        credit: "Pudelek (Marcin Szala) · CC BY-SA 3.0 · cropped",
      },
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
      {
        title: "Rick Rubin",
        caption: "Kreativer Denker",
        image: "/rick-rubin.jpg",
        credit: "jasontheexploder · CC BY 3.0 · cropped",
      },
      {
        title: "Cristiano Ronaldo",
        caption: "Fußballer",
        image: "/cristiano-ronaldo.jpg",
        credit: "Анна Нэсси · CC BY-SA 3.0 · cropped",
      },
      {
        title: "Sir Alex Ferguson",
        caption: "Fußballtrainer",
        image: "/sir-alex-ferguson.jpg",
        credit: "Austin Osuide · CC BY 2.0 · cropped",
      },
    ],
    [
      { title: "Teenage Engineering OP-1", caption: "Excepteur sint occaecat" },
      { title: "Muji-Notizbuch", caption: "Cupidatat non proident" },
      { title: "Kinto-Thermobecher", caption: "Sunt in culpa qui officia" },
      { title: "Linear", caption: "Deserunt mollit anim" },
    ],
    [
      {
        title: "Mumbai",
        caption: "Indien",
        image: "/mumbai.jpg",
        credit: "SriSriChinmaya · CC BY-SA 4.0 · cropped",
      },
      {
        title: "Hamburg",
        caption: "Deutschland",
        image: "/hamburg.jpg",
        credit: "Dietmar Rabich · CC BY-SA 4.0 · cropped",
      },
      {
        title: "München",
        caption: "Deutschland",
        image: "/munich.jpg",
        credit: "Diliff · CC BY-SA 3.0 · cropped",
      },
      {
        title: "Luxemburg-Stadt/Heisdorf",
        caption: "Luxemburg",
        image: "/heisdorf.jpg",
        credit: "Pudelek (Marcin Szala) · CC BY-SA 3.0 · cropped",
      },
    ],
  ],
};
