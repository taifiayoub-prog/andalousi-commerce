# Governance and reliability

## Branch protection (GitHub)

Recommended settings for `main`:

- Require PR before merge.
- Require status checks: `lint`, `typecheck`, `build`, `e2e` (or your workflow job names).
- Require at least one reviewer for payment/auth changes.
- Consider **require linear history** or squash merge for clarity.

## PR discipline

- Keep PRs **small** (target &lt; 400 lines when practical).
- Separate refactors from behavior changes when possible.
- Use the PR template checklist.

## Flaky E2E policy

1. **Identify**: mark ticket with `flaky-e2e` label.
2. **Quarantine**: move spec to `e2e/quarantine/` or tag `@quarantine` and exclude from required CI until fixed.
3. **Timebox**: owner assigned within 2 business days; fix or delete obsolete test.
4. **Reruns**: CI may retry up to **2** times; beyond that, fail and investigate.

## Secrets

- Production credentials **never** in repo or agent prompts.
- Use GitHub **Actions secrets** for CI (`E2E_*`, `CURSOR_API_KEY` if used).
- Rotate keys if pasted accidentally.

## AI usage

- Agents may propose patches; **humans** approve merges for commerce-critical paths (checkout, tax, inventory).
- Log Cursor **run IDs** for postmortems.

## Incident notes

Use [incident-template-checkout.md](incident-template-checkout.md) for checkout/payment incidents.
