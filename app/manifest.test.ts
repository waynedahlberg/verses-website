import { describe, expect, it } from "vitest";
import manifest from "./manifest";

describe("web app manifest", () => {
  it("points Chrome icons at the generated favicon files", () => {
    const web = manifest();
    expect(web.name).toBe("Verses");
    expect(web.icons).toEqual([
      {
        src: "/images/favicons/android-chrome-192x192.png",
        sizes: "192x192",
        type: "image/png",
      },
      {
        src: "/images/favicons/android-chrome-512x512.png",
        sizes: "512x512",
        type: "image/png",
      },
    ]);
  });
});
