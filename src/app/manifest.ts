import type { MetadataRoute } from "next";

export const dynamic = "force-static";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Bruno Hiago Xavier | Portfólio",
    short_name: "Bruno Xavier",
    description: "Portfólio de Bruno Hiago Xavier, desenvolvedor full stack.",
    start_url: "/",
    display: "standalone",
    background_color: "#F7F6F2",
    theme_color: "#16181D",
    icons: [{ src: "/icon.svg", sizes: "any", type: "image/svg+xml" }],
  };
}
