---
type: reference
---

# Documentation

The rules for the documents, and their reasons. CONTRIBUTING.md has the
summary.

## Where each text goes

Each Markdown file has one class. The docs check holds each class to a line
limit (`maxLines` in `.docs-check.json`). When a file is over its limit, the
message says where the text goes.

| Class | Files | Limit | Holds |
|---|---|---|---|
| Entry | `README.md` | 200 | The fundamentals: what the product is, and how to start |
| Agent rules | `CLAUDE.md`, `AGENTS.md` | 80 | Only the rules that people break, and the expensive mistakes |
| Rules | `CONTRIBUTING.md` | 300 | What a contributor must do, with a summary and a link for each area |
| Policy | `SECURITY.md`, `.github/**/*.md` | 80 | The report path, and the pull request and issue forms |
| Decision | `docs/adr/*.md` | 300 | One decision: the context, the decision and the consequences |
| Topic | Each other `*.md`, mostly `docs/*.md` | 500 | One topic, with its `type:` in the frontmatter |
| Record | `CHANGELOG.md`, `CODE_OF_CONDUCT.md` | none | A log that only grows, or third-party text |

Each topic file in `docs/` opens with frontmatter that gives its type
(`docTypes` in `.docs-check.json`):

```markdown
---
type: how-to
---
```

| Type | Answers | Example |
|---|---|---|
| `tutorial` | "Teach me, from the start." | A first contribution, step by step |
| `how-to` | "How do I do this task?" | `development.md`: set up, run, and the traps |
| `reference` | "What are the facts and the rules?" | `ci.md`, `testing.md`, `code-style.md`, `dependencies.md`, this file |
| `explanation` | "Why is it like this?" | A design rationale |
| `runbook` | "What do I run, now?" | A rotation or a recovery, in `docs/runbooks/` |

A runbook gives the steps to operate what the repository deploys, for a
person under pressure. It is a page in `docs/runbooks/`,
with a row in the index, and it has these sections, in this order:

1. **When to use it**: the situation, and what the runbook does not cover.
2. **What you need**: the access, and each credential by its vault path or
   its password manager item. Never write a value.
3. **Steps**: numbered. Each step says who runs it (a person or an agent),
   and gives each command whole, on one line.
4. **Check**: how to see that it worked, with the command.
5. **Back out**: what to do when a step fails, and from which step.

A procedure that spans repositories goes in one shared runbooks repository,
not in one of them. A repository adds a runbook when it has a
procedure that a person runs by hand. A procedure that a workflow runs is not
a runbook: the workflow is the record.

Each repository has the same six topic files: `development.md`, `ci.md`,
`testing.md`, `code-style.md`, `dependencies.md` and `documentation.md`. A
repository adds other topic files for its own areas. A recipe, a trap or a
troubleshooting step goes in the topic file of its area, not in
`CONTRIBUTING.md`. If a topic file gets to its limit, split it by subtopic.

## The template text and the repository text

Each of the six topic files has two parts (template
[ADR 0005](https://github.com/Bimmiest/repo-template/blob/main/docs/adr/0005-each-topic-file-has-the-template-text-first-and-the-repository-text-below-one-heading.md)):

1. The text of the template, first. It is byte for byte the same as the
   template, at the template commit that the repository follows.
2. The text of the repository, below the heading `

## In this repository

[design-rules.md](design-rules.md) is the topic file for the design. A rule
there names the check that holds it, or `Review` when no check does.
