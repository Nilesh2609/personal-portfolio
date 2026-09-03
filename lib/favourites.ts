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
        image: "/book-alchemist.jpg",
      },
      {
        title: "The Immortals of Meluha",
        caption: "Amish Tripathi",
        image: "/book-meluha.jpg",
      },
      {
        title: "The Design of Everyday Things",
        caption: "Don Norman",
        image: "/book-doet.jpg",
      },
      {
        title: "100 Things Every Designer Needs to Know About People",
        caption: "Susan Weinschenk",
        image: "/book-100things.jpg",
      },
    ],
    [
      {
        title: "Perfect Days",
        caption: "Wim Wenders",
        image: "/film-perfect-days.jpg",
      },
      {
        title: "Jiro Dreams of Sushi",
        caption: "David Gelb",
        image: "/film-jiro.jpg",
      },
      {
        title: "Paterson",
        caption: "Jim Jarmusch",
        image: "/film-paterson.jpg",
      },
      {
        title: "Rear Window",
        caption: "Alfred Hitchcock",
        image: "/film-rear-window.jpg",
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
      {
        title: "Kesariya",
        caption: "Arijit Singh",
        image: "/song-kesariya.jpg",
      },
      {
        title: "Tum Hi Ho",
        caption: "Arijit Singh",
        image: "/song-tum-hi-ho.jpg",
      },
      {
        title: "Blinding Lights",
        caption: "The Weeknd",
        image: "/song-blinding-lights.jpg",
      },
      {
        title: "Apna Bana Le",
        caption: "Arijit Singh",
        image: "/song-apna-bana-le.jpg",
      },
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
        image: "/book-meluha.jpg",
      },
      {
        title: "The Design of Everyday Things",
        caption: "Don Norman",
        image: "/book-doet.jpg",
      },
      {
        title: "100 Things Every Designer Needs to Know About People",
        caption: "Susan Weinschenk",
        image: "/book-100things.jpg",
      },
    ],
    [
      {
        title: "Perfect Days",
        caption: "Wim Wenders",
        image: "/film-perfect-days.jpg",
      },
      {
        title: "Jiro Dreams of Sushi",
        caption: "David Gelb",
        image: "/film-jiro.jpg",
      },
      {
        title: "Paterson",
        caption: "Jim Jarmusch",
        image: "/film-paterson.jpg",
      },
      {
        title: "Das Fenster zum Hof",
        caption: "Alfred Hitchcock",
        image: "/film-rear-window.jpg",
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
      {
        title: "Kesariya",
        caption: "Arijit Singh",
        image: "/song-kesariya.jpg",
      },
      {
        title: "Tum Hi Ho",
        caption: "Arijit Singh",
        image: "/song-tum-hi-ho.jpg",
      },
      {
        title: "Blinding Lights",
        caption: "The Weeknd",
        image: "/song-blinding-lights.jpg",
      },
      {
        title: "Apna Bana Le",
        caption: "Arijit Singh",
        image: "/song-apna-bana-le.jpg",
      },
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
