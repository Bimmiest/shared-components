# Security policy

## How to report a vulnerability

Report it privately through the
[private vulnerability reporting](https://github.com/Bimmiest/shared-components/security/advisories/new)
of GitHub: open the **Security** tab, then select **Report a vulnerability**.
Do not open a public issue for a security problem.

You get an acknowledgement within a week. If the report is valid, the fix
and the advisory are published together.

## What this package is

Svelte components, style sheets and some pure functions. It has no server, it
makes no request, and it stores nothing. An app gives each component its text.

## In scope

- **Text that becomes markup.** A component shows the text of its props as
  text, and none uses `{@html}`. A prop that can put markup or script in the
  page is a vulnerability.
- **Vulnerabilities in dependencies** that a component can reach. CI audits
  the production dependencies on each pull request and each week.
- **Secrets in the repository or its history.** CI scans the full history on
  each pull request and each week. A secret that CI finds is rotated, not
  allowlisted.

## Out of scope

- **Correctness bugs** that are not vulnerabilities. Report them as usual
  issues, with a minimal reproduction if you can.
- **A link that an app gives to a component.** The app decides which address is
  safe.

## Supported versions

Fixes go to `main`. There is no support branch for older releases.
