---
type: reference
---

# Design rules

The rules for each front end. `Test` and `Component` are checks that exist in
this package. `Review` is a person who looks.

## Text

| Rule | Check |
|---|---|
| Show it, do not tell it. Use a state, a glyph, a chip or a bar before a sentence. | Review |
| No text that explains the page, and no subtitle that repeats the title. | Review |
| A label is one to three words. A heading names the thing. | Review |
| A sentence is only for content, an error, or an action that cannot be undone. | Review |
| A font size is a step of the scale, or relative to its text. | Test |

## Layout

| Rule | Check |
|---|---|
| A page uses the full width of the main column. Only running text has a limit, at 80 characters. | Review |
| A page works at 390 px and does not scroll to the side. A wide table scrolls in its own box. | Review |
| A page is made of shared components. A missing one goes into this package first, when a second app needs it. | Review |

## Colour

| Rule | Check |
|---|---|
| A component names a role (`--ink`, `--line`), and never a colour. | Test |
| The structure is quiet: a neutral with a low chroma. A strong colour is only for a state. | Review |
| Each app can have its own hue for the structure. The states have the same colours in each app. | Review |
| Light and dark come from the same roles. Body text has a contrast of 7, other text 4.5, and a control or a mark 3. | Test |

## State

| State | Tone | Glyph |
|---|---|---|
| Runs now | `live` | A dot that pulses |
| Needs a person | `mark` | `flag` |
| Stopped or failed | `danger` | `stop` |
| Incomplete | `neutral` | `incomplete` |
| In order | `neutral`, or no badge | `check` |

| Rule | Check |
|---|---|
| A state has a glyph, a word and a colour. | Review |
| Incomplete is not empty, and empty is not an error. Each view has its own form for loading, empty, incomplete and failed. | Review |

## Icons

| Rule | Check |
|---|---|
| An icon is an inline SVG from the one set: 24 units, one stroke, the colour of its text. | Component |
| A thing that has a name in the app has a glyph, and the same one on each page. | Review |
| A button with only an icon keeps its name for a screen reader. | Component |

## Input and settings

| Rule | Check |
|---|---|
| A person edits a setting in a modal. The page shows its value. | Review |
| A setting is in the app by default, and has exactly one environment variable. One list in the code makes the two. | Review |
| A setting that the environment sets shows a lock. | Review |
| A secret can be written, and is never shown. | Review |

## Live data

| Rule | Check |
|---|---|
| New items go at the end, in a region with the role `log`. The text that streams is outside it. | Review |
| A person can stop following. | Review |
| Motion shows a cause or a live state, and stops with `prefers-reduced-motion`. | Component |

## Build

| Rule | Check |
|---|---|
| Bits UI gives the behaviour, and this package the style. | Review |
| A filter, a tab and a page number are in the URL. | Review |
| Numbers in a column align to the right, with tabular figures and the same decimals. | Review |
| Each list has a key from its data, and a value that can be computed is `$derived`. | Review |
