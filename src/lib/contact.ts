export const PROPOSED_CONTACT_EMAIL = "info@apexmeridian.com";

const MAX_EMAIL_LENGTH = 254;
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export type ContactEmailConfig =
  { address: string; active: false } | { address: string; active: true };

export function resolveContactEmail(
  value: string | undefined = process.env.CONTACT_EMAIL,
): ContactEmailConfig {
  const address = value?.trim();
  if (!address) {
    return { address: PROPOSED_CONTACT_EMAIL, active: false };
  }
  if (address.length > MAX_EMAIL_LENGTH || !EMAIL_PATTERN.test(address)) {
    throw new Error(
      "CONTACT_EMAIL must be a single valid email address when set.",
    );
  }
  return { address, active: true };
}
