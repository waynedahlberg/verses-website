export const siteUrl = "https://www.readverses.app";

export const siteDescription = "Read and listen to the Scriptures every day.";

export const testflightUrl =
  process.env.TESTFLIGHT_PUBLIC_URL ??
  "https://testflight.apple.com/join/gGYAXwTp";

export const ogImage = {
  url: "/og-image.jpg",
  width: 1200,
  height: 675,
  alt: "Verses. Read and listen to the Scriptures every day. Join TestFlight.",
} as const;
