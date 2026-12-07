import { existsSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { ogImage, siteUrl } from "./site-metadata";

describe("site metadata", () => {
  it("points Open Graph at a committed public image", () => {
    expect(siteUrl).toBe("https://www.readverses.app");
    expect(ogImage.url).toBe("/og-image.jpg");
    expect(
      existsSync(join(process.cwd(), "public", ogImage.url.replace(/^\//, ""))),
    ).toBe(true);
  });
});
