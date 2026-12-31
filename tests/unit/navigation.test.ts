import { expect, it } from "vitest";
import { isActive, overview, products } from "../../src/data/navigation";
it("keeps the overview active for its four sibling routes only", () => {
  expect(products).toHaveLength(4);
  for (const product of products)
    expect(isActive(product.href, overview)).toBe(true);
  expect(isActive("/references/", overview)).toBe(false);
  expect(isActive("/product-list-extra/", overview)).toBe(false);
});
