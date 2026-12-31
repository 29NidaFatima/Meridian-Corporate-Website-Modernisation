# Decisions and release gates

- The available plan is `APEX_MERIDIAN_IMPLEMENTATION_PLAN.md`. Follow its milestones and prefer verified routes over the example tree.
- The updated review brief supersedes earlier placeholder decisions. Keep inherited information under a persistent provisional label and track approval in client-approvals.md. Include fleet mockups and client marks only in private review.
- Retain personal names. Replace company references and embedded branding. Preserve general copy with minor punctuation and editorial repairs; verify the incomplete source sentence before publication.
- Email activation is opt-in at build time via public `CONTACT_EMAIL`. Leaving it unset preserves the proposed text and avoids a live `mailto:` action; setting a valid address activates links only after the address is approved. Live mailbox and DNS setup remain external, approved deployment work.
- Contact Us targets the footer. The observed control exposed no form. Present the proposed email as text to prevent accidental delivery to an unverified address. Retain telephone links without initiating calls.
- Review builds use noindex/nofollow. Production domain, canonical links, sitemap and indexing policy require separate approval. The GitHub repository was made private with authorization. No public preview.
- Git initialized locally on `feat/phase-one`. Use Conventional Commits and include IDs, evidence and blockers in PRs. The supplied Git guidelines file was empty.
