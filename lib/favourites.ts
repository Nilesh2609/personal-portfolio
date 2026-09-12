import type { Locale } from "@/lib/i18n";

export interface Favourite {
  title: string;
  caption: string;
  image?: string;
  credit?: string;
  contain?: boolean;
  mat?: string;
  /** Hover label for this card; falls back to its tab's default. */
  cursorLabel?: string;
}

export const favourites: Record<Locale, Favourite[][]> = {
  en: [
    [
      {
        title: "The Alchemist",
        caption: "Paulo Coelho",
        image: "/book-alchemist.jpg",
        mat: "var(--color-olive)",
        contain: true,
      },
      {
        title: "The Immortals of Meluha",
        caption: "Amish Tripathi",
        image: "/book-meluha.jpg",
        mat: "var(--color-terracotta)",
        contain: true,
      },
      {
        title: "The Design of Everyday Things",
        caption: "Don Norman",
        image: "/book-doet.jpg",
        mat: "var(--color-ink)",
        contain: true,
        cursorLabel: "Still right",
      },
      {
        title: "100 Things Every Designer Needs to Know About People",
        caption: "Susan Weinschenk",
        image: "/book-100things.jpg",
        mat: "var(--color-seal)",
        contain: true,
        cursorLabel: "The one I actually use",
      },
    ],
    [
      {
        title: "Avengers: Endgame",
        caption: "Anthony & Joe Russo",
        image: "/film-endgame.jpg",
        mat: "var(--color-taupe)",
        contain: true,
      },
      {
        title: "500 Days of Summer",
        caption: "Marc Webb",
        image: "/film-500-days.jpg",
        mat: "var(--color-ink)",
        contain: true,
      },
      {
        title: "The Dark Knight",
        caption: "Christopher Nolan",
        image: "/film-dark-knight.jpg",
        mat: "var(--color-terracotta)",
        contain: true,
      },
      {
        title: "Dune",
        caption: "Denis Villeneuve",
        image: "/film-dune.jpg",
        mat: "var(--color-olive)",
        contain: true,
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
        title: "Instant Crush",
        caption: "Daft Punk",
        image: "/song-instant-crush.jpg",
      },
      {
        title: "Tequila",
        caption: "Dan + Shay",
        image: "/song-tequila.jpg",
      },
      {
        title: "Forever Young",
        caption: "Alphaville",
        image: "/song-forever-young.jpg",
      },
      {
        title: "Ghetto",
        caption: "Akon",
        image: "/song-ghetto.jpg",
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
      {
        title: "Der Alchimist",
        caption: "Paulo Coelho",
        image: "/book-alchemist.jpg",
        mat: "var(--color-olive)",
        contain: true,
      },
      {
        title: "The Immortals of Meluha",
        caption: "Amish Tripathi",
        image: "/book-meluha.jpg",
        mat: "var(--color-terracotta)",
        contain: true,
      },
      {
        title: "The Design of Everyday Things",
        caption: "Don Norman",
        image: "/book-doet.jpg",
        mat: "var(--color-ink)",
        contain: true,
        cursorLabel: "Hat immer noch recht",
      },
      {
        title: "100 Things Every Designer Needs to Know About People",
        caption: "Susan Weinschenk",
        image: "/book-100things.jpg",
        mat: "var(--color-seal)",
        contain: true,
        cursorLabel: "Das nutze ich wirklich",
      },
    ],
    [
      {
        title: "Avengers: Endgame",
        caption: "Anthony & Joe Russo",
        image: "/film-endgame.jpg",
        mat: "var(--color-taupe)",
        contain: true,
      },
      {
        title: "500 Days of Summer",
        caption: "Marc Webb",
        image: "/film-500-days.jpg",
        mat: "var(--color-ink)",
        contain: true,
      },
      {
        title: "The Dark Knight",
        caption: "Christopher Nolan",
        image: "/film-dark-knight.jpg",
        mat: "var(--color-terracotta)",
        contain: true,
      },
      {
        title: "Dune",
        caption: "Denis Villeneuve",
        image: "/film-dune.jpg",
        mat: "var(--color-olive)",
        contain: true,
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
        title: "Instant Crush",
        caption: "Daft Punk",
        image: "/song-instant-crush.jpg",
      },
      {
        title: "Tequila",
        caption: "Dan + Shay",
        image: "/song-tequila.jpg",
      },
      {
        title: "Forever Young",
        caption: "Alphaville",
        image: "/song-forever-young.jpg",
      },
      {
        title: "Ghetto",
        caption: "Akon",
        image: "/song-ghetto.jpg",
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
