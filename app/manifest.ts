import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Elias Monroe — Author",
    short_name: "Elias",
    description: "Stories and ideas for a more thoughtful tomorrow.",
    start_url: "/",
    display: "standalone",
    background_color: "#f6f4f0",
    theme_color: "#171412",
    icons: [{ src: "/icon.svg", sizes: "any", type: "image/svg+xml" }],
  };
}
