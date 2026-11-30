import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Offerix",
    short_name: "Offerix",
    description: "Offerix is the offer sheet for performance teams: who may run an offer, what it pays, and what it has earned.",
    start_url: "/",
    display: "standalone",
    background_color: "#f6efe6",
    theme_color: "#f6efe6",
    icons: [{ src: "/favicon.ico", sizes: "32x32", type: "image/x-icon" }],
  };
}
