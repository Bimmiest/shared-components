# 0010. The package ships its source, and holds the design rules

- **Status:** Accepted
- **Date:** 2026-12-24
- **Issue:** #1

## Context

Each front end had its own copy of the same button, badge and tabs. The rules
of the design were in the code of one app, so the next app started from a
different look.

A package that builds needs a registry, a release and a token for each app.
Each app here already compiles Svelte.

## Decision

- **The package ships its source.** An app installs it from GitHub, pinned to
  a commit. There is no build in the package and no npm release.
- **`svelte` and `bits-ui` are peer dependencies.** The app decides their
  version, and there is one copy of each.
- **Bits UI gives the behaviour.** This package adds the style, the settings
  that repeat, and the parts that Bits UI does not have.
- **The design rules are in this repository**, next to the tests and the
  gallery that hold them. A repository with only the rules has nothing that
  fails when a rule breaks.

## Consequences

- The type check and the lint of an app read this source too. A component must
  pass the strict flags of each app.
- npm runs a `prepare` script when it installs a git dependency. So this
  package has none, and a person sets the git hooks by hand.
- A change gets to an app only when that app moves its pin.
- A component that only one app needs stays in that app.
