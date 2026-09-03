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
      {
        title: "The Alchemist",
        caption: "Paulo Coelho",
        image: "/paulo-coelho.jpg",
        credit: "nrkbeta · CC BY-SA 2.0 · cropped",
      },
      {
        title: "The Immortals of Meluha",
        caption: "Amish Tripathi",
        image: "/amish-tripathi.jpg",
      },
      {
        title: "The Design of Everyday Things",
        caption: "Don Norman",
        image: "/don-norman.jpg",
        credit: "jordanfischer · CC BY 2.0 · cropped",
      },
      {
        title: "100 Things Every Designer Needs to Know About People",
        caption: "Susan Weinschenk",
      },
    ],
    [
      {
        title: "Perfect Days",
        caption: "Wim Wenders",
        image: "/wim-wenders.jpg",
        credit: "Harald Bischoff · CC BY-SA 3.0 · cropped",
      },
      {
        title: "Jiro Dreams of Sushi",
        caption: "David Gelb",
        image: "/jiro-ono.jpg",
        credit: "City Foodsters · CC BY 2.0 · cropped",
      },
      {
        title: "Paterson",
        caption: "Jim Jarmusch",
        image: "/jim-jarmusch.jpg",
        credit: "Chrysoula Artemis · CC BY 2.0 · cropped",
      },
      {
        title: "Rear Window",
        caption: "Alfred Hitchcock",
        image: "/alfred-hitchcock.jpg",
      },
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
      { title: "Teenage Engineering OP-1", caption: "Portable synthesiser" },
      { title: "Muji notebook", caption: "Everyday notebook" },
      { title: "Kinto travel tumbler", caption: "Insulated flask" },
      { title: "Linear", caption: "Issue tracking" },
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
      {
        title: "The Immortals of Meluha",
        caption: "Amish Tripathi",
        image: "/amish-tripathi.jpg",
      },
      {
        title: "The Design of Everyday Things",
        caption: "Don Norman",
        image: "/don-norman.jpg",
        credit: "jordanfischer · CC BY 2.0 · cropped",
      },
      {
        title: "100 Things Every Designer Needs to Know About People",
        caption: "Susan Weinschenk",
      },
    ],
    [
      {
        title: "Perfect Days",
        caption: "Wim Wenders",
        image: "/wim-wenders.jpg",
        credit: "Harald Bischoff · CC BY-SA 3.0 · cropped",
      },
      {
        title: "Jiro Dreams of Sushi",
        caption: "David Gelb",
        image: "/jiro-ono.jpg",
        credit: "City Foodsters · CC BY 2.0 · cropped",
      },
      {
        title: "Paterson",
        caption: "Jim Jarmusch",
        image: "/jim-jarmusch.jpg",
        credit: "Chrysoula Artemis · CC BY 2.0 · cropped",
      },
      {
        title: "Das Fenster zum Hof",
        caption: "Alfred Hitchcock",
        image: "/alfred-hitchcock.jpg",
      },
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
      { title: "Teenage Engineering OP-1", caption: "Portable synthesiser" },
      { title: "Muji-Notizbuch", caption: "Notizbuch für jeden Tag" },
      { title: "Kinto-Thermobecher", caption: "Isolierbecher" },
      { title: "Linear", caption: "Issue tracking" },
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
