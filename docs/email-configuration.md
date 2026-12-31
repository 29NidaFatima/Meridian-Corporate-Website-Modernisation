# Email configuration

Branch `feat/email-configuration` (from `feat/phase-one` at `3cfa715`) adds optional, build-time configuration for the public enquiry address shown in the header contact strip and footer contact block.

## Scope

- The default review build is unchanged: `info@apexmeridian.com` appears as non-clickable text marked `(proposed)`, with no `mailto:` link.
- Setting `CONTACT_EMAIL` to a valid address removes `(proposed)`, displays that address in both contact blocks and activates a `mailto:` link.
- Values are validated during the build. Malformed or overlong values fail the build instead of shipping a broken or unsafe link.
- This does not create a mailbox, change DNS, send email, add a contact form, or introduce a server/API endpoint. The site remains a static export.

## Build-time configuration

`CONTACT_EMAIL` is public information that is written into the exported HTML. It is not a secret. Never place SMTP passwords, API keys or private credentials in this variable or any `NEXT_PUBLIC_*` variable.

1. Copy the example: `cp .env.example .env.local`.
2. Set the address, for example `CONTACT_EMAIL=sales@example.com`, only after confirming ownership and approval of that mailbox.
3. Rebuild the static export with `npm run build`.
4. Verify `out/index.html` contains the expected `mailto:` link and no proposed label, then run the validation suite.

`.env*` files are ignored by Git; only `.env.example` is tracked. The value is baked in at build time, so changing it requires a new build and redeployment of `out/`.

## Live mailbox and DNS (not performed)

Provisioning a real mailbox is a separate, approved infrastructure task. Do not assume `info@apexmeridian.com` currently exists or receives mail. When the company-owned domain and email provider are confirmed:

- Create only the approved mailboxes and confirm the recipient for public enquiries.
- Add the provider-supplied **MX**, **SPF**, **DKIM** and **DMARC** DNS records without removing unrelated existing records.
- Verify inbound and outbound delivery, SPF/DKIM/DMARC alignment, catch-all/spam behaviour and the published contact address.
- Record the change, provider, DNS snapshot and rollback steps before switching production traffic.

A static export cannot send form submissions. If a contact form is approved later, use an approved external endpoint or a hosting architecture with runtime support. The form must not report success unless that endpoint confirms delivery. Never embed provider secrets in the static bundle.

## Rollback

Remove or blank `CONTACT_EMAIL` and rebuild. The proposed address returns as non-clickable text with no `mailto:` link. For a live DNS change, restore the previous DNS snapshot and verify mail flow after rollback.
