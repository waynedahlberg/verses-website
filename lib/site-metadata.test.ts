import { existsSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { ogImage, siteUrl, testflightUrl } from "./site-metadata";

describe("site metadata", () => {
  it("points Open Graph at a committed public image", () => {
    expect(siteUrl).toBe("https://www.readverses.app");
    expect(ogImage.url).toBe("/og-image.jpg");
    expect(
      existsSync(join(process.cwd(), "public", ogImage.url.replace(/^\//, ""))),
    ).toBe(true);
  });

  it("always has a public TestFlight join URL", () => {
    expect(testflightUrl).toMatch(
      /^https:\/\/testflight\.apple\.com\/join\/[A-Za-z0-9]+$/,
    );
  });
});
