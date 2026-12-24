<p align="center">
  <img src="docs/assets/banner.svg" alt="shared-components" width="100%">
</p>

<p align="center">
  <a href="https://github.com/Bimmiest/shared-components/actions/workflows/ci.yml"><img src="https://github.com/Bimmiest/shared-components/actions/workflows/ci.yml/badge.svg" alt="CI status"></a>
  <a href="https://github.com/Bimmiest/shared-components/actions/workflows/security.yml"><img src="https://github.com/Bimmiest/shared-components/actions/workflows/security.yml/badge.svg" alt="Security status"></a>
  <a href="https://scorecard.dev/viewer/?uri=github.com/Bimmiest/shared-components"><img src="https://api.scorecard.dev/projects/github.com/Bimmiest/shared-components/badge" alt="OpenSSF Scorecard"></a>
  <a href="LICENSE"><img src="https://img.shields.io/badge/licence-MIT-blue" alt="Licence: MIT"></a>
</p>

# shared-components

Svelte components, colours and design rules that several web apps share.

## Highlights

- **Components on [Bits UI](https://bits-ui.com)**: `Badge`, `Button`,
  `EmptyState`, `Field`, `Icon`, `Meter`, `Modal`, `Panel`, `SecretField`,
  `SegmentedControl` and `Tabs`.
- **One set of colour roles** in light and dark, with a contrast that a test holds.
- **One [design guide](docs/design-rules.md)**, where each rule names the check that holds it.
- **Plain source**: no build step, no registry, and no dependency of its own.

## Overview

The package gives an app its controls and its look. An app that has a hue of
its own takes a palette, and keeps the components.

It is for the apps of one author, and it is young: a prop can change with any
commit. It is not a general component library. A control goes here first, and
a part that shows the data of one app stays in that app.

## Demo

![The gallery, with each component in its states](docs/assets/gallery.png)

`npm run gallery` shows the same page.

## Usage

```svelte
<script lang="ts">
  import Badge from 'shared-components/Badge.svelte';
  import Panel from 'shared-components/Panel.svelte';
</script>

<Panel title="Nightly backup">
  <Badge tone="live" dot>Running</Badge>
</Panel>
```

Import `shared-components/tokens.css` and then `shared-components/base.css` one
time, in the root of the app. For a palette that is not slate, also import
`shared-components/palettes.css`, and set `data-palette="moss"` on `<html>`.

## Installation

```bash
npm install svelte bits-ui "github:Bimmiest/shared-components#<commit>"
```

The commit SHA is the release: there are no version numbers and no changelog.
`git log` is the record.

## Documentation

The topic files are listed in [docs/README.md](docs/README.md). The documents
outside `docs/`:

- [CONTRIBUTING.md](CONTRIBUTING.md) — The rules: issues, branches, commits, pull requests, decisions and security
- [SECURITY.md](SECURITY.md) — How to report a vulnerability, and what is in scope
- [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md) — The Contributor Covenant, enforced through the security contact

## Contributing and feedback

To report a bug or to suggest a change, open an issue. Before you open a pull
request, read [CONTRIBUTING.md](CONTRIBUTING.md).

## Licence

[MIT](LICENSE). Some icons come from Tabler Icons (MIT) and Lucide (ISC):
[LICENSE-ICONS](LICENSE-ICONS) has their notices.
