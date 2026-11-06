# Claude Code prompt: Notion-style Obsidian theme ("Notion Clean")

Paste everything below this line into Claude Code. Put `obsidian-notion-theme-preview.jsx` in the same folder first, so Claude Code can use it as the visual reference.

---

## 1. Goal

Build an Obsidian theme called **Notion Clean** that makes Obsidian look like Notion: clean, calm, light-first, with generous whitespace, soft rounded hover states and a flat, minimal chrome. Support **both light and dark mode**. Use British English in all comments, docs and demo text.

I use Obsidian on **Mac and Windows**, so nothing may rely on one operating system's fonts or paths.

## 2. Visual reference

- `obsidian-notion-theme-preview.jsx` in this folder is a React mock-up of the target look. Read it and treat its CSS variables (the `.obs` and `.obs[data-theme="dark"]` blocks) as the **source of truth for colours, spacing and type**. Do not copy its layout CSS; map the values onto Obsidian's own variables and selectors.
- The look to match is Notion's "Meal Page": white page, warm off-white sidebar, bold clean title, tight heading-to-body gap, pink and cream rounded callouts, soft grey inline code chips.

## 3. Deliverables

Create this folder structure in the current directory:

```
notion-clean/
  manifest.json
  theme.css
  README.md
  demo/Notion Theme Demo.md
```

- `manifest.json`: `name` "Notion Clean", `version` "1.0.0", `minAppVersion` "1.0.0", a placeholder `author`. The folder name must match the `name` exactly when installed.
- `theme.css`: the entire theme in **one file**. It must also work unchanged if I paste it into `.obsidian/snippets/` as a snippet.
- `README.md`: install steps for Mac and Windows (see section 11), the font note (section 5) and how to tweak the tokens (section 4).
- `demo/Notion Theme Demo.md`: a test note exercising every styled element (section 10).

## 4. Design tokens (define these once, at the top of `theme.css`)

Use a custom variable namespace `--nc-*` for theme-specific tokens, then map them onto Obsidian's built-in variables. Declare light tokens on `body.theme-light` and dark tokens on `body.theme-dark`. Use `body`, `.theme-light` and `.theme-dark` as selectors, not `:root`, and keep specificity as low as possible.

### Light mode

| Token | Value | Used for |
|---|---|---|
| `--nc-bg` | `#ffffff` | page background |
| `--nc-bg-side` | `#f7f7f5` | sidebar, ribbon, tab bar, right panel |
| `--nc-hover` | `rgba(55,53,47,.06)` | hover background |
| `--nc-select` | `rgba(55,53,47,.09)` | selected or active row |
| `--nc-text` | `#37352f` | body text |
| `--nc-text-muted` | `#91908c` | secondary text, icons |
| `--nc-text-faint` | `#b5b4b0` | placeholders |
| `--nc-border` | `rgba(55,53,47,.09)` | all borders and dividers |
| `--nc-code-bg` | `rgba(135,131,120,.15)` | inline code chip |
| `--nc-code-text` | `#b0467f` | inline code text (pink accent) |
| `--nc-codeblock-bg` | `#f7f6f3` | fenced code block |
| `--nc-accent` | `#b0467f` | list markers, checkboxes, selection accent |
| `--nc-link` | `#2f6fab` | links |
| `--nc-callout-pink` | `#f9eaf1` | pink callout background |
| `--nc-callout-cream` | `#faf3e0` | cream callout background |

### Dark mode

| Token | Value |
|---|---|
| `--nc-bg` | `#191919` |
| `--nc-bg-side` | `#202020` |
| `--nc-hover` | `rgba(255,255,255,.055)` |
| `--nc-select` | `rgba(255,255,255,.09)` |
| `--nc-text` | `#e6e6e4` |
| `--nc-text-muted` | `#7d7d7b` |
| `--nc-text-faint` | `#5a5a58` |
| `--nc-border` | `rgba(255,255,255,.09)` |
| `--nc-code-bg` | `rgba(255,255,255,.10)` |
| `--nc-code-text` | `#e08ab8` |
| `--nc-codeblock-bg` | `#202020` |
| `--nc-accent` | `#e08ab8` |
| `--nc-link` | `#6aa9e0` |
| `--nc-callout-pink` | `#3a2631` |
| `--nc-callout-cream` | `#38332a` |

Add a one-line comment next to `--nc-code-text` explaining that the classic Notion look is red (`#eb5757` light, `#ff8f8f` dark) and how to switch to it.

### Layout and type tokens (same in both modes)

| Token | Value |
|---|---|
| `--nc-content-width` | `720px` |
| `--nc-base-size` | `16px` |
| `--nc-line-height` | `1.65` |
| `--nc-p-spacing` | `0.6em` |
| `--nc-h1-size` | `2.5em` (weight 700, line-height 1.15, letter-spacing -0.02em) |
| `--nc-h2-size` | `1.5em` (weight 600, line-height 1.3, letter-spacing -0.01em) |
| `--nc-h3-size` | `1.25em` (weight 600, line-height 1.35) |
| `--nc-h4-size` | `1.05em` (weight 600) |
| `--nc-h-space-above` | `1.6em` |
| `--nc-h-space-below` | `0.35em` |
| `--nc-radius` | `6px` (rows, tabs, chips) |
| `--nc-radius-lg` | `10px` (callouts) |
| `--nc-row-height` | `28px` (file explorer rows) |

> I may tune the width, size, line height and heading spacing in the preview and send you final numbers. If I do, use mine instead of the defaults above.

## 5. Fonts

- UI and text font stack: `Inter, -apple-system, BlinkMacSystemFont, "SF Pro Text", "Segoe UI", Roboto, Helvetica, Arial, sans-serif`.
- Monospace stack: `"SF Mono", SFMono-Regular, ui-monospace, Menlo, Consolas, "Courier New", monospace`.
- Set these through Obsidian's variables `--font-interface`, `--font-text` and `--font-monospace` (and `--font-default` if present). Also set `--font-ui-small`, `--font-ui-medium` and `--font-ui-large` to sensible Notion-like sizes (13px, 14px, 16px).
- **Do not** `@import` Google Fonts or any remote font. Obsidian must work offline. In the README, tell me to install Inter locally from rsms.me/inter on Mac and Windows. Without it, the fallback stack (SF Pro on Mac, Segoe UI on Windows) is very close.
- Turn on `font-feature-settings: "cv11", "ss03"` only if it is harmless when Inter is missing. Otherwise skip it.

## 6. What to style, and how

Work from Obsidian's CSS variables first, and write selectors only where no variable exists. Before writing selectors, check the real names in Obsidian's `app.css` or in the Developer Tools (Ctrl+Shift+I on Windows, Cmd+Option+I on Mac), because class names change between versions. Official reference: docs.obsidian.md, "CSS variables".

### 6.1 Colours (map tokens onto Obsidian variables)

Override at least: `--background-primary`, `--background-primary-alt`, `--background-secondary`, `--background-secondary-alt`, `--background-modifier-hover`, `--background-modifier-border`, `--background-modifier-border-hover`, `--background-modifier-active-hover`, `--text-normal`, `--text-muted`, `--text-faint`, `--text-accent`, `--text-accent-hover`, `--interactive-accent`, `--interactive-accent-hover`, `--text-selection`, `--divider-color`, and the `--color-base-*` neutrals if it helps keep dark mode consistent. Do not change the black and white variables (`--mono-rgb-*`, `--color-black`, `--color-white`).

- Sidebar, ribbon, tab bar and right panel all use `--nc-bg-side`. The reading and editing area uses `--nc-bg`.
- Dividers are 1px `--nc-border` or removed entirely where Notion has none. No heavy borders and no drop shadows except the active-tab hairline.

### 6.2 Note page (Reading view and Live Preview)

Both views must match. Use variables where possible (`--file-line-width`, `--line-height-normal`, `--p-spacing`, `--heading-spacing`, `--h1-*` to `--h6-*`), and add selectors for `.markdown-rendered`, `.markdown-source-view.mod-cm6` and the Live Preview heading classes (`.cm-header-1` and so on) only if variables are not enough.

- Content column: centred, `--file-line-width: var(--nc-content-width)`; generous top padding so the title sits well below the tab bar (about 36px above the title in the preview).
- Title (H1) and inline title: bold 700, 2.5em, tight line height, negative letter-spacing, text colour `--nc-text`. No underline or border under H1.
- H2 to H4 as per the tokens. Heading colour is the normal text colour (not coloured), weight 600. Heading space above is `--nc-h-space-above`, below is `--nc-h-space-below`, so headings sit tight to the paragraph that follows.
- Paragraph spacing `--nc-p-spacing`, line height `--nc-line-height`.
- Ordered-list numbers and bullet markers use `--nc-accent`.
- Links use `--nc-link` with a soft underline (`text-underline-offset: 2px`, 40% opacity underline colour).
- Inline code: `--nc-code-bg` chip, `--nc-code-text` text, monospace at 0.85em, padding `0.15em 0.4em`, radius 4px, no border.
- Fenced code block: `--nc-codeblock-bg`, 1px `--nc-border`, radius `--nc-radius`, padding 16px 20px, 0.85em, line height 1.6. Use `--code-background`, `--code-size` and the `--code-*` syntax variables, and pick muted, readable syntax colours that work in both modes.
- Blockquote: a 3px left bar in `--nc-border` (slightly stronger), no background, muted text.
- Horizontal rule: 1px `--nc-border`.
- Tables: see section 6.9 (full specification).
- Lists, task lists, inline formatting, images, embeds, links, properties and search or command palette: see sections 6.10 to 6.17.
- Checkboxes: rounded, `--nc-accent` when ticked.
- Tags: soft chip using `--nc-code-bg`, no hash colouring.
- Properties (frontmatter): compact, muted labels, no heavy borders.
- Selection colour: a soft tint of `--nc-accent` at about 20% opacity.

### 6.3 Left sidebar and file explorer

- Background `--nc-bg-side`. No right border heavier than 1px `--nc-border`.
- **Remove indent guide lines**: `--nav-indentation-guide-width: 0`.
- Row height `--nc-row-height` (28px), font size 14px, text `--nc-text` at about 82% opacity, 100% on hover.
- Hover: `--nc-hover` background; selected or active row: `--nc-select` background, weight 500. Radius `--nc-radius` on every row, with 8px horizontal inset from the sidebar edge.
- Collapse chevrons and file icons use `--nc-text-muted`. Chevrons smaller and quieter than the defaults.
- Folder titles and file titles stay on one line with an ellipsis.
- Use the `--nav-item-*`, `--nav-heading-*` and `--nav-collapse-icon-*` variables first.

### 6.4 Top tabs

- Tab bar background `--nc-bg-side`, height 40px (`--header-height`), 1px bottom `--nc-border`.
- Tabs are flat: no borders, no heavy shadows, radius `--nc-radius`, font size 13px, muted text.
- **Active tab**: page background `--nc-bg`, `--nc-text` colour, a 1px `--nc-border` outline (use `box-shadow: 0 0 0 1px var(--nc-border)`).
- Hover: `--nc-hover`. Close buttons only appear on hover or on the active tab.
- The "new tab" plus button is a small quiet icon.
- Use `--tab-background-active`, `--tab-container-background`, `--tab-text-color*`, `--tab-radius`, `--tab-font-size` and the related variables first. If the tab header style needs resetting for the default "tab style", handle `.workspace-tab-header`, `.workspace-tab-header.is-active` and `.workspace-tab-header-inner` carefully, including the stacked-tabs mode (`.mod-stacked`), so nothing breaks there.
- The view header (breadcrumb row below the tabs): 36px high, 13px, muted text, current note name in `--nc-text` at weight 500, chevron separators muted.

### 6.5 Callouts (Notion-style boxes)

- Reset the default callout look: no border, no left bar, `--callout-radius: var(--nc-radius-lg)`, `--callout-padding: 16px 18px`, `--callout-title-weight: 600`, content text at 0.95em and line height 1.55.
- Define two **custom callout types**:
  - `[!blush]`: background `--nc-callout-pink`, default icon 🌸 shown via the title text, not an SVG swap.
  - `[!sand]`: background `--nc-callout-cream`, default icon ☀️.
- Style them with `.callout[data-callout="blush"]` and `.callout[data-callout="sand"]`. Obsidian normally uses `rgba(var(--callout-color), 0.1)` for the background, so **set `background-color` directly** (and `--callout-color` as a matching RGB triplet) so the exact hex values show.
- Title colour inherits the text colour. Hide the default Lucide icon on these two types (`.callout[data-callout="blush"] .callout-icon { display: none; }`) because users will put an emoji at the start of the title instead.
- Keep Obsidian's built-in callout types (note, tip, warning and so on) working, but give them the same borderless, rounded Notion treatment with their own soft tints.
- Foldable callouts must still show a quiet fold chevron.

### 6.6 Two-column layout (Notion columns)

Support two or more columns using nested callouts. No plugin needed. The syntax I will write in notes is:

```markdown
> [!columns]
>> [!blush] 🌸 Make space for nourishing moments.
>> Plan something delicious.
>
>> [!sand] ☀️ Your meal rhythm
>> - Plan the meals ahead.
>> - Keep your favourite ideas close.
```

CSS requirements:
- `.callout[data-callout="columns"]` is invisible as a container: no background, no border, no padding, no radius, and its title row hidden (`.callout-title { display: none; }`).
- Its `.callout-content` becomes a grid: `display: grid; grid-template-columns: repeat(auto-fit, minmax(240px, 1fr)); gap: 16px; align-items: start;`.
- Child callouts get no extra margin so the grid gap controls spacing.
- Below 600px of available width it collapses naturally to one column (the `auto-fit` minmax handles this; verify it).
- It must render correctly in **Reading view and Live Preview**. In Live Preview, check that the grid also applies in the editing view for the callout container and does not break the cursor or the folding gutter. If Live Preview cannot be made to match exactly, say so honestly in the README and keep the Reading view perfect.
- Test with two columns and with three.

### 6.7 Right sidebar panel

- Background `--nc-bg-side`, 1px left `--nc-border`, padding about 10px 12px.
- Icon tabs at the top: 28px square buttons, radius `--nc-radius`, active one has `--nc-select` background.
- Text inputs: 1px `--nc-border`, radius `--nc-radius`, `--nc-bg` background, no heavy focus ring (use a soft `--nc-accent` ring at low opacity).
- List rows (for example "Staged changes"): muted text, hover `--nc-hover`.
- Use `--sidebar-markdown-font-size` and the input variables first. Make sure the Git plugin panel and the outline/backlinks panels all look consistent.

### 6.8 Ribbon, status bar, scrollbars, menus, modals

- **Ribbon** (far-left icon strip): background `--nc-bg-side`, 44px wide, muted icons, `--nc-hover` on hover, radius `--nc-radius`. Keep it visible by default.
- **Status bar**: transparent or page background, 12px, muted text, no border or a 1px top `--nc-border`. Keep visible by default.
- **Optional clutter removal**: add the following as a **commented-out block** at the end of `theme.css`, clearly labelled, so I can enable them by uncommenting: hide the ribbon, hide the status bar, hide the inline title (my notes already contain their own H1, so the title appears twice).
- **Scrollbars**: thin, rounded, transparent track, thumb `--nc-hover` going darker on hover, using `--scrollbar-*` variables where they exist.
- **Menus, popovers, modals, command palette, settings**: radius 8px to 10px, 1px `--nc-border`, a soft shadow (`0 8px 24px rgba(0,0,0,.08)` in light, `.4` in dark), menu items with `--nc-hover` and radius `--nc-radius`.
- **Buttons and toggles**: flat, radius `--nc-radius`; primary buttons use `--nc-accent` with white text.
- **Graph view, Canvas**: only make sure they stay readable in both modes. Do not spend effort restyling them.

### 6.9 Tables (full specification)

Tables are one of the most visible parts of Notion, so they need the same care as the page itself. They must look right in **Reading view**, in the **Live Preview editable table widget**, and in **Dataview and Bases** tables.

**Default style: Notion "simple table"** (visible grid, light header):

| Token | Light | Dark |
|---|---|---|
| `--nc-table-border` | `rgba(55,53,47,.16)` | `rgba(255,255,255,.14)` |
| `--nc-table-header-bg` | `#f7f6f3` | `#202020` |
| `--nc-table-header-text` | `#37352f` (weight 600) | `#e6e6e4` |
| `--nc-table-row-hover` | `rgba(55,53,47,.03)` | `rgba(255,255,255,.03)` |
| `--nc-table-selection` | `rgba(176,70,127,.12)` | `rgba(224,138,184,.16)` |

Map them onto Obsidian's table variables (verified names, from docs.obsidian.md, "CSS variables / Table"):

- `--table-background: transparent`
- `--table-border-width: 1px`, `--table-border-color: var(--nc-table-border)`
- `--table-header-background`, `--table-header-background-hover` (same value, so the header does not flash on hover)
- `--table-header-border-width: 1px`, `--table-header-border-color: var(--nc-table-border)`
- `--table-header-weight: 600`, `--table-header-size: 0.95em`, `--table-header-color`
- `--table-text-size: 95%`, `--table-line-height: 1.5`, `--table-text-color: inherit`
- `--table-cell-vertical-alignment: top` (Notion aligns cell text to the top)
- `--table-white-space: normal` (cells wrap; do not force one line)
- `--table-column-first-border-width: 1px`, `--table-column-last-border-width: 1px`
- `--table-row-background-hover: var(--nc-table-row-hover)` and **no alternating row or column colours** (`--table-column-alt-background: transparent`)
- Editing selection: `--table-selection`, `--table-selection-border-color: var(--nc-accent)`, `--table-selection-border-width: 1px`, `--table-selection-border-radius: 2px`
- Drag handles and the "add row or column" buttons (`--table-drag-handle-*`): quiet and muted, visible mainly on hover.

Additional rules:

- Cell padding about **7px 10px** (use `--table-edge-cell-padding` and a `th, td` padding rule if needed).
- Corners are **square**, as in Notion. Do not round the outer table.
- Width: the table fills the content column (`width: 100%`) unless it is wider, in which case it scrolls horizontally **inside its own container**, never the whole page.
- Respect markdown alignment (`:---`, `:---:`, `---:`).
- Inline code, links, highlights and bold inside cells must keep their normal styling.
- In Live Preview, remove the extra left gutter inside table cells (the cell editor wrapper `.table-cell-wrapper` can show a code gutter) so cells are not indented unevenly. Check that tabbing between cells, selecting columns and dragging rows still work.
- Optional second style, enabled per note with `cssclasses: notion-db`: **Notion database look**, with no vertical lines, only 1px horizontal row lines, a muted 13px weight-500 header with no background, and a visible row hover.
- Optional helper classes (via `cssclasses`): `table-first-col-bold` and `table-compact` (smaller padding and 90% text).
- **Dataview**: `.dataview.table-view-table` must match the same table style. Dataview list and task output must inherit the list and checkbox styles.
- **Bases** (Obsidian's database feature): use the `--bases-table-*` variables (container border width and radius, header background, header weight, row border, row hover, row height, text size). Style it like a Notion database table: muted header, row lines only, soft hover. For Bases **Cards view**, use a Notion gallery card: radius `--nc-radius-lg`, 1px `--nc-border`, no shadow at rest, a very soft shadow on hover.

### 6.10 Lists, toggles and folding

- Bullet markers by level: `•`, `◦`, `▪` (as in Notion), muted slightly. Use `--list-marker-color`, `--list-bullet-radius` and related variables first.
- List indent about 1.4em (`--list-indent`), item spacing about 0.15em (`--list-spacing`), so lists feel tight, like Notion.
- **Indent guide lines** in the editor (`--indentation-guide-width`): off by default, so lists look clean.
- **Folding** (heading and list folding, the closest thing to Notion toggles): the fold chevron sits in the left margin, is hidden until you hover the line, and is small and muted. Folded headings and lists must show a clear but quiet indicator. Check `--file-folding-offset`.
- Numbered lists keep the `--nc-accent` marker colour from the preview.

### 6.11 Checkboxes and task lists

- Checkbox 16px, radius 4px, 1.5px border in `--nc-text-muted`, hover border `--nc-text`.
- Checked: filled with `--nc-accent`, white tick.
- Completed task text: muted and struck through (`--checklist-done-decoration`, `--checklist-done-color`).
- Custom task states (for example `[/]` or `[-]`) from the Tasks or Minimal-style conventions should degrade gracefully, never look broken.

### 6.12 Inline formatting and typographic details

- **Bold**: weight 600 (adjust `--bold-weight` or `--bold-modifier`), not 700, so it matches Notion.
- *Italic*: normal style, keep the text colour.
- ~~Strikethrough~~: muted colour, 1px line.
- **Highlight** (`==text==`): Notion-style soft yellow (`rgba(255,212,102,.45)` light, `rgba(255,200,60,.25)` dark) with radius 3px and slight padding. Use `--text-highlight-bg`.
- `<kbd>` keys: small chip, 1px `--nc-border`, `--nc-bg-side` background, radius 4px, monospace 0.8em.
- Footnotes: small (0.85em), muted, with a tidy back-link. Superscript and subscript at sensible sizes.
- Math (MathJax) and Mermaid diagrams must follow the text colour and stay readable in dark mode.
- **Optional Notion colour palette** for coloured text and backgrounds, enabled with classes such as `.nc-red`, `.nc-red-bg`. Approximate Notion light values (derive equal-contrast dark equivalents yourself):

  | Colour | Text | Background |
  |---|---|---|
  | gray | `#787774` | `#f1f1ef` |
  | brown | `#9f6b53` | `#f4eeee` |
  | orange | `#d9730d` | `#fbecdd` |
  | yellow | `#cb912f` | `#fbf3db` |
  | green | `#448361` | `#edf3ec` |
  | blue | `#337ea9` | `#e7f3f8` |
  | purple | `#9065b0` | `#f6f3f9` |
  | pink | `#c14c8a` | `#faf1f5` |
  | red | `#d44c47` | `#fdebec` |

  Keep this block grouped and clearly marked as optional.

### 6.13 Images, embeds and media

- Images: `max-width: 100%`, radius `--nc-radius`, no border, no shadow. Click-to-zoom must still work.
- Image captions (alt text shown by plugins) centred, muted, 13px.
- **Embedded notes** (`![[Note]]`, the nearest thing to Notion's synced blocks): a 2px left bar in `--nc-border`, 16px left padding, no background. Embedded headings must not shout.
- PDF, audio and video embeds: radius `--nc-radius`, 1px `--nc-border`.
- Block embeds and block IDs (`^id`): keep the ID text invisible or very faint.

### 6.14 Links, backlinks and hover popovers

- Internal links (wikilinks): text colour `--nc-text` with a faint 40%-opacity underline, so they read like Notion page links. External links keep `--nc-link`.
- Unresolved links: muted with a dashed underline.
- Hover Preview popovers: radius `--nc-radius-lg`, 1px `--nc-border`, soft shadow, `--nc-bg` background.
- Backlinks and Outgoing links panels, and the **Outline** panel (the closest thing to Notion's small table of contents): rows about 24px, muted text, the current heading highlighted in `--nc-text`, hover `--nc-hover`.

### 6.15 Search, Quick Switcher and Command Palette (the Notion "Cmd+K" feel)

- Modal width about 640px, radius 12px, 1px `--nc-border`, soft shadow, `--nc-bg` background.
- Input: 16px, no visible box, only a hairline `--nc-border` underneath, generous padding (about 14px 18px).
- Result rows about 36px, radius `--nc-radius`, hover and keyboard-selected rows use `--nc-select`. Matching text is highlighted with `--text-highlight-bg`, not bright accent colours.
- Keyboard hint badges (`.prompt-instruction-command` and similar) styled like the `<kbd>` chip.
- The **Search panel** results: matched lines in a quiet card style, no heavy borders.
- Settings window: sidebar uses `--nc-bg-side`, content uses `--nc-bg`, toggles and dropdowns flat with `--nc-radius`.

### 6.16 Properties (frontmatter), the Notion "page properties" feel

- Compact rows, label column about 140px, labels muted at 13px, values in the normal text colour.
- Row hover `--nc-hover`, radius `--nc-radius`.
- Multi-select values (tags and aliases) are small chips, radius 4px, using `--nc-code-bg` or the colour palette above.
- The "Add property" button is hidden until you hover the properties block.
- The properties header (collapse chevron) is quiet. Use the `--metadata-*` and `--pill-*` variables first.
- The raw YAML view (source mode) uses the code block style.

### 6.17 Sidebar section headings, bookmarks and vault title

- Section and folder headings: small, muted, sentence case (like Notion's "Private" and "Teamspaces"), weight 500, **not** all caps. Use `--nav-heading-*`.
- Bookmarks and Tags panes use the same row style as the file explorer.
- The vault title and the sidebar action buttons (new note, new folder, sort, collapse) are quiet, muted icon buttons with `--nc-hover` and radius `--nc-radius`.
- Optional note for the README: emoji file-tree icons need the **Iconize** (or Iconic) plugin. Make sure the theme leaves enough room for an emoji before the file name (about 22px) so those plugins look right.

### 6.18 Accessibility, motion and readability

- **Contrast**: `#91908c` on white is only about 3:1. Fine for icons and placeholders, but too faint for text people need to read. Use `--nc-text-muted` for secondary text only, and in the README mention that `#787774` is a safer muted text colour (closer to 4.5:1) if I want stronger contrast. Check the dark mode values too.
- **Focus**: every focusable control keeps a visible keyboard focus ring (a soft `--nc-accent` ring, not removed).
- **Motion**: hover and selection backgrounds fade in over about 120ms, and everything respects `@media (prefers-reduced-motion: reduce)` by disabling transitions.
- **Selection and caret**: caret colour `--nc-text`; no heavy current-line highlight in the editor.
- **Community plugin friendliness**: keep Dataview, Tasks, Kanban, Calendar, Excalidraw (transparent background) and Iconize readable and unbroken. You do not need to restyle them fully.

## 7. Compatibility and robustness rules

- Target **Obsidian 1.0 and later**; check against the current stable release if you can find it.
- **Do not replace icons via CSS.** Obsidian's guidance is to avoid it, and it breaks on updates.
- Avoid `!important` unless there is no alternative; if you use it, add a comment explaining why.
- Prefer variables over selectors. Where a selector is unavoidable, keep it short and comment which Obsidian element it targets.
- Do not rely on `:has()` for anything essential; use it only for small enhancements.
- Do not use anything that only works on one operating system or breaks offline.
- No `@import` of remote resources.
- All colours come from `--nc-*` tokens. No stray hard-coded hex values outside the token blocks (except syntax highlighting colours, which should be grouped and commented).
- Group `theme.css` into clearly commented sections in this order: tokens, Obsidian variable mapping, typography, note page, code, callouts, columns, sidebar and file explorer, tabs and view header, right panel, ribbon and status bar, menus and modals, scrollbars, optional clutter removal.
- Do not break the **Style Settings** plugin if it is installed (don't use its `/* @settings */` block unless you add it correctly). Adding a small `@settings` block for width, font size and code colour is welcome but optional; if you add it, keep it valid.
- Mobile: it must not break Obsidian Mobile. Keep the columns collapsing to one column.

## 8. Things I explicitly do NOT need

- No JavaScript, no plugin code.
- No cover images or emoji file-tree icons from the theme itself (those need the Iconize and a banner plugin; mention this in the README as optional extras).
- No Notion databases, slash menus or block drag handles.

## 9. How to work

1. Read `obsidian-notion-theme-preview.jsx` first.
2. Create the folder structure and `manifest.json`.
3. Write `theme.css` section by section in the order above.
4. Write the demo note and README.
5. Validate: run a CSS syntax check (for example `npx stylelint theme.css` with a basic config, or `npx postcss` or `csstree-validator`) and fix any errors. Check that both `.theme-light` and `.theme-dark` define every `--nc-*` token.
6. If you cannot open Obsidian yourself, do not claim it looks right. Instead give me a short manual checklist of what to inspect, in both light and dark mode.
7. At the end, summarise: what you built, which Obsidian variables you used, which selectors you had to write by hand (and why), and anything you could not match exactly.

## 10. Demo note (`demo/Notion Theme Demo.md`)

Include, in this order: a properties block (frontmatter with a few tags and a date); a H1 title; the two-column `[!columns]` block with a `[!blush]` and a `[!sand]` callout; a H2 "Problem" with a paragraph that includes inline code; H2 "Given"; H2 "Solution" with an ordered list and a fenced YAML code block (the GitHub Actions CI workflow from my vault); a H3 and H4; a three-level nested bullet list; a task list with ticked and unticked items; a blockquote; a horizontal rule; **bold**, *italic*, ~~strikethrough~~, ==highlight== and `<kbd>` examples; a footnote; an internal link, an unresolved link and an external link; a tag; an image; an embedded note (`![[...]]`); a three-column `[!columns]` example; one built-in `[!note]`, `[!tip]` and `[!warning]` callout; a foldable callout; a folded heading and a foldable list.

Tables, each as its own subsection:
1. A simple 3-column, 4-row table.
2. A table with left, centre and right aligned columns.
3. A table whose cells contain inline code, links, bold and highlights.
4. A wide table (8+ columns) that must scroll inside its own container.
5. A table using `cssclasses: notion-db` (database look; put it in a second note if one note cannot hold both styles).
6. A short Dataview table and a Bases table, wrapped in a note saying "only visible if the plugin or core feature is enabled".

Use British English throughout.

## 11. Install instructions to put in the README

- **As a theme**: copy the `notion-clean` folder to `<vault>/.obsidian/themes/Notion Clean/` (so that it contains `manifest.json` and `theme.css`), then choose it under Settings, Appearance, Themes.
  - Mac vault path example: `~/Documents/MyVault/.obsidian/themes/`
  - Windows example: `C:\Users\<name>\Documents\MyVault\.obsidian\themes\`
  - Note that `.obsidian` is a hidden folder (Cmd+Shift+. on Mac, "Show hidden items" in Explorer on Windows).
- **As a snippet**: copy only `theme.css` to `<vault>/.obsidian/snippets/notion-clean.css`, then Settings, Appearance, CSS snippets, reload, and toggle it on.
- Recommended Obsidian settings to mention: turn on Settings, Editor, "Readable line length"; set the base theme to Adapt to system (or Light or Dark); leave "Show inline title" off if the note already has an H1.
- Install the Inter font locally.

## 12. Acceptance checklist (check every item before you finish)

- [ ] Light and dark mode both fully defined, no missing tokens.
- [ ] Page, sidebar, ribbon, tab bar and right panel colours match the token tables.
- [ ] Title is bold and large; heading-to-body gap is tight; space above headings is generous.
- [ ] No indent guide lines in the file explorer; rows are 28px with rounded hover and selected states.
- [ ] Tabs are flat, the active tab has a hairline outline and a page-coloured background.
- [ ] Inline code is a soft grey chip with pink text (red alternative documented).
- [ ] Pink and cream callouts match the tokens and have no borders.
- [ ] `[!columns]` gives two and three columns, and collapses to one on narrow widths.
- [ ] Reading view and Live Preview both look right (or the README states the exact exception).
- [ ] Stacked tabs mode, popovers, modals and the command palette are not broken.
- [ ] Tables: square 1px grid, light header, top-aligned cells, row hover, no zebra stripes, correct alignment, wide tables scroll inside their container.
- [ ] Live Preview table editing works (cell selection, tabbing, drag handles, no uneven cell indent).
- [ ] `notion-db` table style, Dataview tables and Bases (table and cards) look consistent.
- [ ] Lists use `•`, `◦`, `▪`; indent guides are off; fold chevrons appear on hover only.
- [ ] Checkboxes, highlights, `<kbd>`, footnotes, images, embedded notes and links match section 6.
- [ ] Properties block, hover popovers, Outline panel and the Cmd+K style command palette are styled.
- [ ] Muted text contrast is acceptable, focus rings are visible and reduced-motion is respected.
- [ ] No remote imports, no icon replacement via CSS, no OS-specific code.
- [ ] README, manifest and demo note exist and use British English.
