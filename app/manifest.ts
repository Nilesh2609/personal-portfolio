import type { MetadataRoute } from "next";
import { SITE_NAME } from "@/lib/constants";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: `${SITE_NAME} — Product designer & design engineer`,
    short_name: SITE_NAME,
    description: "Product designer who ships the whole thing.",
    start_url: "/",
    display: "standalone",
    background_color: "#ede5d8",
    theme_color: "#ede5d8",
    icons: [
      { src: "/icon.svg", sizes: "any", type: "image/svg+xml" },
      { src: "/apple-icon.png", sizes: "180x180", type: "image/png" },
    ],
  };
}
