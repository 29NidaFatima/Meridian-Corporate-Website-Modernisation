import { existsSync, readFileSync } from "node:fs";
import { expect, it } from "vitest";
import catalogue from "../../src/data/catalogue.json";

const expectedGroups: Array<[string, number]> = [
  ["WATER TREATMENT CHEMICALS:", 50],
  ["FOOD INGREDIENTS:", 116],
  ["PHARMACEUTICALS:", 95],
  ["PROCESSING INDUSTRIES:", 261],
  ["HEAT TRANSFER FLUIDS:", 6],
  ["METAL FINISHING:", 23],
  ["PERSONAL CARE PRODUCTS:", 99],
];

it("preserves all seven catalogue categories and 650 product entries", () => {
  expect(catalogue.map((group) => [group.title, group.items.length])).toEqual(
    expectedGroups,
  );
  const allItems = catalogue.flatMap((group) => group.items);
  expect(allItems).toHaveLength(650);
  expect(
    allItems.every((item) => typeof item === "string" && item.length > 0),
  ).toBe(true);
});

it("matches recorded source evidence when available locally", () => {
  if (!existsSync("docs/source-evidence.md")) return;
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
});
