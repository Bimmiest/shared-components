---
type: reference
---

# Design rules

The rules for each front end, in the order in which you make a page. `Test`
and `Component` are checks that exist in this package. `Review` is a person who
looks.

## Principles

1. **Show it, do not tell it.** Use a state, a glyph, a chip or a bar before a
   sentence.
2. **One thing, one form.** A thing has one name, one glyph and one colour, on
   each page.
3. **Normal is quiet.** Colour, motion and badges are for what is not normal.
4. **Say what you do not know.** Data that is old, incomplete or missing looks
   different from data that is good.
5. **Shared first.** A page is made of shared components. A control that is
   missing goes into this package, and then into the page.

## Page

| Rule | Check |
|---|---|
| A start page answers three questions first: what runs, what needs a person, what changed. | Review |
| A detail page has this order: name and state, result, how it got there, raw data. | Review |
| A page uses the full width. Only running text has a limit, at 80 characters. | Review |
| One box for one block. There is no card in a card. | Review |
| Blocks with different amounts of content are packed in columns: the next block comes directly below a short one. | Review |
| Cards of one kind have one height in each row, and the last row fills the width. | Review |
| A block with no content and no next step is not drawn. | Review |
| Space comes from one scale: 4, 8, 12, 16, 24 and 32 px. | Test |
| A page works at 390 px and does not scroll to the side. A wide table scrolls in its own box. | Review |
| A filter, a tab, a page number and an open dialog are in the URL. Back and a shared link work. | Review |

## Words

| Rule | Check |
|---|---|
| A title or a heading is in Title Case. All other text is in sentence case: a label, a button, a tab, a badge. | Review |
| A title or a heading is one or two words, and never a sentence. The name of a thing keeps its own length. | Review |
| A label is one to three words. No text explains the page, and no subtitle repeats the title. | Review |
| A sentence is only for content, an error, or an action that cannot be undone. | Review |
| A button has a verb and its object: "Delete token", not "OK". | Review |
| A missing value is a dash, and never a blank. | Review |

## Look

| Rule | Check |
|---|---|
| A component names a role (`--ink`, `--line`), and never a colour. | Test |
| The structure is a quiet neutral. A strong colour is only for a state or the main action. | Review |
| An app takes a palette from `src/palettes.css`: slate, graphite, stone, moss, indigo or plum. The states have the same colours in each one. | Test |
| Light and dark come from the same roles. Body text has a contrast of 7, other text 4.5, and a control or a mark 3. | Test |
| A font size is a step of the scale, or relative to its text. | Test |
| Mono is only for data that a person copies or compares: an ID, a path, a command. | Review |
| An icon is an inline SVG from the one set: 24 units, one stroke, the colour of its text. | Component |
| Motion shows a cause or a live state, and stops with `prefers-reduced-motion`. | Component |

## State

A state has a glyph, a word and a colour, and never the colour alone.

| State | Tone | Glyph |
|---|---|---|
| Runs now | `live` | A dot that pulses |
| Needs a person | `mark` | `flag` |
| Stopped or failed | `danger` | `stop` |
| Incomplete | `neutral` | `incomplete` |
| In order | `neutral`, or no badge | `check` |

Each view of data has a form for each of these cases:

| Case | Form | Check |
|---|---|---|
| Loading | A skeleton in the shape of the content, after 200 ms. | Review |
| Empty | What will be here, and one next step. | Review |
| Incomplete | The total says so: "At least 40". | Review |
| Old | A refresh that fails keeps the last good data, and shows its age. | Review |
| Failed | What failed, what to do now, and a way to try again. | Review |

## Actions

| Rule | Check |
|---|---|
| A button does something, and a link goes somewhere. | Component |
| A view has one primary action. | Review |
| A row shows at most two actions, the most frequent ones. The rest are behind one `more` button. | Review |
| An action that can be undone does not ask. It offers Undo. | Review |
| An action that cannot be undone asks first, in a dialog that names its target. | Review |
| A button that waits keeps its text, shows that it works, and cannot be pressed twice. | Component |
| A wait of more than 10 seconds shows its progress, or its time so far. | Review |
| A control that is off has the reason next to it, as text. | Review |

## Input and settings

| Rule | Check |
|---|---|
| The label is always visible, above the field. A placeholder is only an example. | Review |
| A save button is on until it sends. The check runs when a person presses it. | Review |
| An error is next to its field, says how to correct it, and keeps what the person typed. | Review |
| The page shows the value of a setting. A person edits it in a modal. | Review |
| A field in a modal takes the full width of the modal. | Component |
| The modal has its own URL. With no script, that URL gives the same form as a page. | Review |
| A setting is in the app by default, and has exactly one environment variable. One list in the code makes the two. | Review |
| A setting that the environment sets shows a lock. | Review |
| A secret can be written, and is never shown. | Review |
| A tab opens another view, and has an underline. A choice of one value has a box. | Component |

## Tables

| Rule | Check |
|---|---|
| The first column is the name that a person reads, not an ID. | Review |
| Numbers align to the right, with tabular figures and the same decimals. | Review |
| A row is one line. Text that is cut shows in full on focus, hover or tap. | Review |
| The head of a long table stays in view. | Review |

## Live data and models

| Rule | Check |
|---|---|
| New lines go at the end, in a region with the role `log`. The text that streams is outside it. | Review |
| The view follows new lines until the person scrolls up. A button starts it again. | Review |
| Text from a model has a mark, and stays apart from measured facts. | Review |

## Access

| Rule | Check |
|---|---|
| Each control works with the keyboard. The focus is visible, and goes back when a dialog closes. | Review |
| A target is at least 24 px, and 44 px on a touch screen. | Test |
| A button with only an icon has a name for a screen reader. | Component |
| The text in a field is 16 px on a touch screen, so that iOS does not zoom. | Review |
| A tooltip never holds something that a decision needs. | Review |

## Build

| Rule | Check |
|---|---|
| Bits UI gives the behaviour, and this package the style. | Review |
| A page can be read, and its forms work, before the script loads. A live view then shows its last state. | Review |
| A value that can be computed is `$derived`. An effect never sets state. | Review |
| Each list has a key from its data. | Review |
| For 75% of visits, the main content shows within 2.5 s, a press answers within 200 ms, and the layout shift is at most 0.1. | Review |
| Each component is in the gallery. | Test |
| A person looks at each state in light, in dark and at 390 px. | Review |

## Sources

Most rules come from the front ends that came before this package. These
public guides confirm them or add to them:

- Interaction and forms: [Vercel's interface guidelines](https://vercel.com/design/guidelines)
  and [GOV.UK on error messages](https://design-system.service.gov.uk/components/error-message/)
- Usability: Nielsen Norman Group on [heuristics](https://www.nngroup.com/articles/ten-usability-heuristics/),
  [tables](https://www.nngroup.com/articles/data-tables/),
  [response times](https://www.nngroup.com/articles/response-times-3-important-limits/)
  and [dialogs](https://www.nngroup.com/articles/modal-nonmodal-dialog/)
- States: Carbon on [status](https://carbondesignsystem.com/patterns/status-indicator-pattern/),
  [empty states](https://carbondesignsystem.com/patterns/empty-states-pattern/)
  and [text from a model](https://carbondesignsystem.com/guidelines/carbon-for-ai/)
- Access: [WCAG 2.2](https://www.w3.org/WAI/standards-guidelines/wcag/new-in-22/)
- Build: [Svelte's best practices](https://svelte.dev/docs/svelte/best-practices)
  and [Core Web Vitals](https://web.dev/articles/vitals)
