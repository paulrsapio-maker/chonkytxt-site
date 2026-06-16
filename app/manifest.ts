import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Chonky.TXT — smart notes with a cat inside",
    short_name: "Chonky.TXT",
    description: "Local-first notes with Chonkers, an AI cat powered by Claude.",
    start_url: "/",
    display: "standalone",
    background_color: "#1a1714",
    theme_color: "#1a1714",
    icons: [{ src: "/icon-256.png", sizes: "256x256", type: "image/png", purpose: "any" }],
  };
}
