import { it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import Navigation from "../../src/components/Navigation";
vi.mock("next/navigation", () => ({ usePathname: () => "/product-list/" }));
it("opens product links and restores focus on Escape", async () => {
  const user = userEvent.setup();
  render(<Navigation />);
  const toggle = screen.getByRole("button", { name: "Product categories" });
  await user.click(toggle);
  expect(
    screen
      .getByRole("link", { name: "Product List" })
      .getAttribute("aria-current"),
  ).toBe("page");
  await user.tab();
  await user.keyboard("{Escape}");
  expect(document.activeElement).toBe(toggle);
  expect(toggle.getAttribute("aria-expanded")).toBe("false");
});
