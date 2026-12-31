import { afterEach, expect, it, vi } from "vitest";
import { cleanup, render, screen } from "@testing-library/react";
import { ContactDetails } from "../../src/components/Contact";

afterEach(() => {
  cleanup();
  vi.unstubAllEnvs();
});

it("shows the proposed address without a mailto link by default", () => {
  vi.stubEnv("CONTACT_EMAIL", "");
  render(<ContactDetails />);
  expect(screen.getByText(/info@apexmeridian.com/)).toBeTruthy();
  expect(screen.getByText("(proposed)")).toBeTruthy();
  expect(document.querySelector('a[href^="mailto:"]')).toBeNull();
});

it("links the configured address in both compact and full contact blocks", () => {
  vi.stubEnv("CONTACT_EMAIL", "sales@example.com");
  render(
    <>
      <ContactDetails compact />
      <ContactDetails />
    </>,
  );
  const links = screen.getAllByRole("link", { name: "sales@example.com" });
  expect(links).toHaveLength(2);
  for (const link of links) {
    expect(link.getAttribute("href")).toBe("mailto:sales@example.com");
  }
  expect(screen.queryByText("(proposed)")).toBeNull();
});
