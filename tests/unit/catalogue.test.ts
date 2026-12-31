import { readFileSync } from "node:fs";
import { expect, it } from "vitest";
import catalogue from "../../src/data/catalogue.json";
it("retains every recorded category, spelling, duplicate and product in source order", () => {
  const source = readFileSync("docs/source-evidence.md", "utf8").split(
    "## Logistics and Warehouse",
  )[0];
  const groups = source
    .split(/^### /m)
    .slice(1)
    .map((section) => {
      const [title, ...lines] = section.trim().split("\n");
      return {
        title,
        items: lines
          .filter((line) => line.startsWith("- "))
          .map((line) => line.slice(2)),
      };
    });
  expect(catalogue).toEqual(groups);
  expect(catalogue.flatMap((group) => group.items)).toHaveLength(650);
});
