# Cognizone 2026 brand — document style spec

Source of truth for the renderers (`bin/render-{pdf,docx,html}.js`, `templates/`).
Values were measured from the 2026 reference document
([`brand-2026-reference.docx`](brand-2026-reference.docx)) and the logo pack
([`../assets/brand-2026/README.md`](../assets/brand-2026/README.md)). Where Markdown has an element the
reference document does not show, the mapping below says what was chosen.

Units: pt unless stated. Word twips = pt × 20; Word half-points = pt × 2.

## Colours

| Token | Hex | Use |
|---|---|---|
| Plum | `#2F2450` | Headings, titles, table header fill, header wordmark, page number |
| Ink | `#2B2340` | Body text |
| Plum soft | `#4A3A78` | Cover summary, blockquote text, H4 |
| Pink deep | `#C85A8A` | Eyebrows (mono labels), section numbers, bullets, subtitle, blockquote bar, inline code |
| Pink | `#E17B9E` | H3 bottom rule |
| Muted | `#6B6185` | Header text, footer text, cover address, captions, TOC page numbers |
| Blue | `#3D6BB8` | Links (no underline) |
| Sand | `#F3EBDE` | Blockquote fill, inline-code fill, cover metadata label column |
| Cream | `#FBF6F1` | Zebra table rows, code block fill |
| Rule | `#E2D8CB` | Table rules, TOC rules, header rule, horizontal rules, code block border |
| White | `#FFFFFF` | Table header text, odd table rows, page background |

## Fonts

| Role | Font | Files |
|---|---|---|
| Titles, H2 | Calistoga (single weight) | `templates/fonts/Calistoga-Regular.ttf` |
| Body, H3, H4, tables | Roboto | `templates/fonts/Roboto[wdth,wght].ttf` (+ italic) |
| Eyebrows, labels, numbers, code, header/footer | Roboto Mono | `templates/fonts/RobotoMono[wght].ttf` (+ italic) |

PDF uses static Regular / Bold / Italic / Bold Italic instances of Roboto and Roboto Mono (`templates/fonts/static/`, cut from the variable fonts with fontTools `varLib.instancer`): Chrome embeds a variable font as Type 3 glyph outlines, which PDF viewers draw thinner than real fonts. HTML keeps the variable fonts.

Word references fonts by name (no embedding): Calistoga, Roboto and Roboto Mono must be installed where the `.docx` is opened.

## Page

A4. Margins 20 mm on all sides (PDF: top 25 mm to make room for the header). Header/footer distance 12.5 mm.

## Cover page (no header or footer)

Top to bottom:

1. **Logo lockup** — icon `templates/icon.png` (cropped to its nodes, so its left edge is the margin) 13.6 mm tall, a gap of half the icon height (6.8 mm, as the brand's horizontal logo), then "Cognizone" in Roboto bold 20 pt plum, its capitals centred on the icon. One line. Space before 20, after 80. DOCX: Word sits an inline picture on the text baseline, so the wordmark run is raised (`w:position`) by half the icon height minus half the cap height.
2. **Eyebrow** — Roboto Mono 9 pt pink deep, letter-spacing 3 pt, upper case: `COGNIZONE / {type}`; `COGNIZONE / {id}` when there is no type; `COGNIZONE` when neither. Space after 12.
3. **Title** — Calistoga 32 pt plum, line height 1.1.
4. **Subtitle** (frontmatter `subtitle`, optional) — Calistoga 20 pt pink deep, line height 1.2, 6 pt under the title (the reference sets it at the title's 32 pt; smaller here so a longer subtitle does not compete with the title). Space after the title block 20.
5. **Summary** (frontmatter `summary`, optional) — Roboto 12 pt plum soft, line height 1.33. Space after 30.
6. **Metadata table** — rows for the fields that are present, in this order: ID, Type, Status, Version, Date, Author, Client, Project (the title is not repeated). Width 60 % of the text block. Label cell: sand fill, Roboto Mono 7.5 pt muted, upper case, letter-spacing 1 pt. Value cell: Roboto 9.5 pt ink. Horizontal rules only, 0.5 pt rule colour.
7. **Bottom of the page** (anchored to the page bottom):
   - Address line — Roboto 8.5 pt muted: `Cognizone BV · Avenue Arnaud Fraiteur 15-23, 1050 Ixelles, Belgium · BE 0634.615.174`. Space after 3.
   - Date line — Roboto Mono 8 pt muted: `{date} · {classification}`, only the parts present, joined by ` · `. Omitted when both are empty.

## Header and footer (every page after the cover)

- **Header** — left: icon 3.4 mm tall + a gap of half its height + "Cognizone" in Roboto bold 8.5 pt plum, centred on the icon as on the cover. Right-aligned: `{id} - {title}` (the existing `headerTitle`) in Roboto Mono 7 pt muted. Bottom border 0.5 pt rule colour, 6 pt below the text.
- **Footer** — left: Roboto Mono 7 pt muted: `{classification} · {client} · {project}`, only the parts present. Right-aligned: page number, Roboto Mono 7 pt plum. No border.

## Contents page (starts on a new page)

- Label `CONTENTS` — Roboto Mono bold 8.5 pt pink deep, letter-spacing 3 pt. Space after 10.
- **H2 entries** — `CHAPTER 01` in Roboto Mono bold 8 pt pink deep; tab stop at 26 mm; heading text Roboto 10.5 pt plum; page number right-aligned in Roboto Mono 8 pt muted. Bottom border 0.25 pt rule colour, 3 pt below the text. Space after 7.
- **H3 entries** — indented to the 26 mm text column; number (`1.1`) in Roboto Mono 7.5 pt muted (dots tightened as in H3), text Roboto 9.5 pt ink, page number as above; no border. Space after 3. The last H3 of a chapter is followed by 11 pt before the next H2 entry, so each chapter's rule stays with its own group.
- DOCX: a static contents page built from the headings (not generated by Word, whose own TOC would copy the CHAPTER label's formatting into the entries). Each entry links to its heading; page numbers are `PAGEREF` fields to bookmarks on the headings. The entries are the cached result of a `TOC` field, so Word's Update Table → "Update page numbers only" refreshes them all at once and keeps the styling. Fields are not updated on open: Word would rebuild the table in its default contents style. Word draws space-after inside a bordered paragraph, so DOCX entries put their gaps in space-before (H2 10 pt, H3 3 pt) to keep each rule under its own title.

## Body

| Element | Style |
|---|---|
| Body text | Roboto 9.5 pt ink, line height 1.2, space after 6 |
| **H2** (section `1`) | Eyebrow line: `CHAPTER 01` (number zero-padded, like the reference's `ITEM 01`) in Roboto Mono bold 8.5 pt pink deep, letter-spacing 1 pt, space after 2. Then the heading text in Calistoga 20 pt plum, space after 12. Space before the eyebrow 24. No page break. Keep with next. |
| **H3** (section `1.1`) | Number in Roboto Mono bold 10 pt pink deep (the reference's regular weight looked faint beside the bold title), a 9 pt gap (PDF/HTML: the title's space plus a 6 pt margin; DOCX: a mono space widened by character spacing), then text in Roboto bold 12 pt plum. Roboto Mono gives the dot a full digit-wide cell, so each dot is pulled in by 0.15 em on both sides (DOCX: character spacing −0.15 em on the dot and the digit before it); otherwise `1.1` reads as `1 . 1`. Bottom border 0.75 pt pink, 3 pt below the text. Space before 14, after 12 (the reference's 6 put the next paragraph right under the rule). DOCX: Word draws space-after inside the border box, above the rule, so the H3 has none and an empty paragraph with an exact 12 pt line follows it. Keep with next. |
| **H4** (section `1.1.1`) | Number in Roboto Mono bold 9 pt pink deep (dots tightened as in H3), a 9 pt gap as in H3, then text in Roboto bold 10.5 pt plum soft. Space before 10, after 4. Keep with next. |
| Bold / italic | Same colour as the surrounding text |
| Links | Blue, no underline |
| Bullet lists | Level 1 `•`, level 2 `◦`, level 3 `–`, bullet in pink deep. Roboto's `•` is only 0.21 em across, so it is set at 1.6× the text size with its centre on the text's x-height middle (PDF/HTML: line height 0.9 on the bullet; DOCX: 15 pt, lowered 3 pt). `◦` and `–` are text size. Indent 6.35 mm per level, hanging 4.2 mm. Space after 4, line height 1.2 |
| Ordered lists | `1.` / `a.` / `i.` by level, number in pink deep; indent as bullets, but DOCX hangs the full 6.35 mm so `10.` and `viii.` still fit before the tab (at 4.2 mm the tab jumps to Word's next default stop) |
| Tables | Full width. Header row: plum fill, Roboto bold 8.5 pt white, repeats on each page. Body: Roboto 8.5 pt ink, zebra white / cream starting with white. Horizontal rules only, 0.5 pt rule colour; no vertical borders. Cell padding 3 pt top/bottom, 4.5 pt left/right. Line height 1.05. Column alignment from the Markdown delimiter row is honoured. |
| Blockquote | Left bar 3 pt pink deep, sand fill, text 8 pt from the bar, indent 3 mm. Text Roboto italic 9.5 pt plum soft. All child blocks (paragraphs, lists) carry the style. DOCX draws the quote as a single-cell table so it stays one box. |
| Code block | Roboto Mono 8 pt plum on cream, 0.5 pt rule-colour border with a 3 pt plum left border, padding 6 pt |
| Inline code | Roboto Mono 8.5 pt pink deep on sand |
| Horizontal rule | 0.5 pt rule colour, space 10 above and below |
| Images | Max width 100 % (PDF/HTML), max 500 px wide (DOCX) |
| Mermaid | `theme: 'neutral'`, fence options `maxWidth` / `align` |
| Icons (`:icon:name:`, Tabler) | 1.2 × the surrounding text size, lowered 0.2 em so they centre on the lower-case letters. Pink deep; white in the table header row. Outline icons keep Tabler's 2-unit stroke on the 24-unit grid. DOCX: SVG image with PNG fallback, lowered with the run position |

## Icons

[Tabler Icons](https://tabler.io/icons) (MIT licence) is the official Cognizone icon set, for documents, slides, web pages and diagrams. The renderers apply the rules below to `:icon:name:`; follow them by hand elsewhere.

- **One set only.** Use Tabler icons, and do not mix them with other icon libraries, emoji or clip art in the same piece. If Tabler has no fitting icon, leave it out rather than borrow one.
- **Outline by default.** Use the outline style. Keep the filled style (`-filled`) for emphasis or an active state, such as a highlighted item in a list. Keep Tabler's 2 px stroke on its 24 px grid; do not change the stroke width.
- **Colour.** Pink deep (`#C85A8A`) on light backgrounds (white, cream, sand); white or cream on plum. One colour per icon, never a gradient or multicolour. The six logo node colours are reserved for the logo and data visualisation, not icons.
- **Size.** Next to text, 1.2 × the text size (what the renderers do). On their own, such as on slides or in feature grids, use multiples of the grid: 24, 32 or 48 px.
- **Use sparingly.** An icon should help a reader scan, for example in headings, list items, table headers or status labels. Do not put one on every line or in running text where it adds nothing; never use an icon instead of a word that the meaning depends on.
- **Not the logo.** Tabler icons never replace or sit inside the Cognizone logo mark, and the logo mark is never used as an icon.

## Frontmatter fields added for this brand

All optional.

| Field | Use |
|---|---|
| `subtitle` | Pink subtitle under the title on the cover (20 pt) |
| `summary` | Paragraph under the title on the cover |
| `classification` | e.g. `Confidential` — cover date line and footer |
