---
tags: [demo, theme, calm-page]
date: 2026-11-06
status: draft
---

# Calm Page demo

> [!columns]
>> [!blush] 🌸 Make space for calm.
>> Plan something simple.
>
>> [!sand] ☀️ Your rhythm
>> - Plan ahead.
>> - Keep favourites close.

## Problem

Notes should feel quiet. A paragraph with `inline code` shows the chip style.

## Given

Obsidian ships with a lot of visual noise.

## Solution

1. Reduce borders.
2. Soften hover states.
3. Keep headings tight to their text.

```yaml
name: Lint theme
on: [push]
jobs:
  lint:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - run: npm ci
      - run: npm run lint:strict
```

### Third-level heading

#### Fourth-level heading

- Level one
    - Level two
        - Level three

- [x] Ticked task
- [ ] Open task

> A blockquote with muted text.

---

**Bold**, *italic*, ~~strikethrough~~, ==highlight== and <kbd>Cmd</kbd> + <kbd>K</kbd>.

A footnote[^1], an [[Internal link]], an [[Unresolved link]] and an [external link](https://obsidian.md).

#tag-example

![[Embedded note]]

> [!columns]
>> [!blush] 🌸 One
>> First.
>
>> [!sand] ☀️ Two
>> Second.
>
>> [!blush] 🌸 Three
>> Third.

> [!note] Note
> A built-in note callout.

> [!tip] Tip
> A built-in tip callout.

> [!warning] Warning
> A built-in warning callout.

> [!question]- Foldable callout
> Hidden until opened.

## Folded heading example
Content under a heading you can fold.

- Foldable list item
    - Child item

## Tables

### Simple table

| Name | Role | Status |
|---|---|---|
| Ada | Designer | Active |
| Ben | Writer | Away |
| Cat | Editor | Active |
| Dan | Reviewer | Active |

### Alignment

| Left | Centre | Right |
|:---|:---:|---:|
| a | b | c |
| dd | ee | ff |

### Rich cells

| Item | Detail |
|---|---|
| `code` | A [link](https://obsidian.md) and **bold** |
| ==mark== | Plain text |

### Wide table

| A | B | C | D | E | F | G | H | I |
|---|---|---|---|---|---|---|---|---|
| 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 |
| 10 | 20 | 30 | 40 | 50 | 60 | 70 | 80 | 90 |

### Database look
Add `cssclasses: notion-db` to a second note to see this style.

### Dataview and Bases
Only visible if the plugin or core feature is enabled.

[^1]: A small, muted footnote.
