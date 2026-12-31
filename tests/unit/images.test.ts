import { existsSync } from "node:fs";
import { expect, it } from "vitest";
import images from "../../src/data/images.json";
import logos from "../../src/data/client-logos.json";
it("ships every responsive variant listed in the image manifest", () => {
  for (const [name, image] of Object.entries(images)) {
    expect(existsSync(`public/images/${name}.webp`), name).toBe(true);
    for (const width of image.widths) {
      expect(
        existsSync(`public/images/${name}-${width}.avif`),
        `${name}-${width}.avif`,
      ).toBe(true);
      if (width < image.width) {
        expect(
          existsSync(`public/images/${name}-${width}.webp`),
          `${name}-${width}.webp`,
        ).toBe(true);
      }
    }
  }
});
it("ships every client mark with valid dimensions and alt-ready format", () => {
  for (const [id, logo] of Object.entries(logos)) {
    expect(logo.width, id).toBeGreaterThan(0);
    expect(logo.height, id).toBeGreaterThan(0);
    expect(existsSync(`public${logo.src}`), logo.src).toBe(true);
    expect(
      logo.src.endsWith(".svg") || logo.src.endsWith(".webp"),
      logo.src,
    ).toBe(true);
    if (logo.src.endsWith(".webp")) {
      if (!("widths" in logo)) throw new Error(`Missing widths for ${id}`);
      expect(logo.widths).toContain(logo.width);
      for (const width of logo.widths.filter((w) => w < logo.width)) {
        for (const format of ["avif", "webp"]) {
          const path = logo.src.replace(/\.webp$/, `-${width}.${format}`);
          expect(existsSync(`public${path}`), path).toBe(true);
        }
      }
      expect(existsSync(`public${logo.src.replace(/\.webp$/, ".avif")}`)).toBe(
        true,
      );
    }
  }
});
