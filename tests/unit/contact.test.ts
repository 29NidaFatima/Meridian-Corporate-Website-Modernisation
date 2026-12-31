import { describe, expect, it } from "vitest";
import {
  PROPOSED_CONTACT_EMAIL,
  resolveContactEmail,
} from "../../src/lib/contact";

describe("contact email configuration", () => {
  it("keeps the proposed address inactive when configuration is empty", () => {
    expect(resolveContactEmail(undefined)).toEqual({
      address: PROPOSED_CONTACT_EMAIL,
      active: false,
    });
    expect(resolveContactEmail("   ")).toEqual({
      address: PROPOSED_CONTACT_EMAIL,
      active: false,
    });
  });

  it("activates a trimmed valid configured address", () => {
    expect(resolveContactEmail("  sales@example.com ")).toEqual({
      address: "sales@example.com",
      active: true,
    });
  });

  it("rejects malformed or overlong configured addresses", () => {
    for (const value of [
      "sales",
      "sales@example",
      "sales @example.com",
      "sales@example.com\nBcc: other@example.com",
      `${"a".repeat(243)}@example.com`,
    ]) {
      expect(() => resolveContactEmail(value), value).toThrow(
        "CONTACT_EMAIL must be a single valid email address when set.",
      );
    }
  });
});
