# 0011. One reviewed design guide, and a new control goes into the package first

- **Status:** Accepted
- **Date:** 2026-12-24
- **Issue:** #5

## Context

The first design rules came from one app. The older front ends had rules of
their own, and some of them were different: the case of a title, the form of a
tab, the scale of the space. Public guides had rules that no app had.

The maintainer reviewed 62 rules one by one, each with its source and an
example. A guide helps only when it is short and has one answer to each
question.

## Decision

- **`docs/design-rules.md` is the one guide.** It has only rules that passed
  the review, each one time. A new rule needs the same agreement, in an issue.
- **Titles and headings are in Title Case**, and all other text is in sentence
  case.
- **The page with no script and the modal are one form.** The modal has a URL,
  and that URL gives the form as a page when there is no script.
- **A control that is missing goes into this package first.** This supersedes
  one consequence of
  [ADR 0010](0010-the-package-ships-its-source-and-holds-the-design-rules.md):
  a control does not wait for a second app. A part that shows the data of one
  app stays in that app.

## Consequences

- The components are older than the guide. Their space, their tabs and their
  size on a touch screen must change to follow it.
- Most rules have only a person as their check. A rule gets a test when it
  breaks and a test can find it.
- An app that exists changes when a person works on that page, and not all at
  one time.
