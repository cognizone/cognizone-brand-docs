'use strict';
// Tabler icons (https://tabler.io/icons, MIT, npm @tabler/icons) in Markdown:
// `:icon:database:` is the outline icon, `:icon:heart-filled:` the filled one
// (Tabler's own names, as shown on the website).
// The token is registered on the shared `marked` instance (see parse.js), so the PDF
// and HTML renderers get an inline <svg> from marked.parser(); the DOCX renderer
// handles `icon` tokens itself. An icon token has no text, so inlineText() leaves it
// out of contents entries and heading slugs.

const ICON_RE = /^:icon:([a-z0-9]+(?:-[a-z0-9]+)*):/;
// Icon size relative to the text (PDF/HTML em, DOCX font size) and how far it is
// lowered so the drawn part (2–22 of the 24-unit grid) centres on the lower-case letters
const ICON_EM = 1.2;
const ICON_DROP_EM = 0.2;

let _outline, _filled;
// The node files are 2.9 MB of JSON: loaded on the first icon only
function nodesFor(name) {
  if (name.endsWith('-filled')) {
    _filled = _filled || require('@tabler/icons/tabler-nodes-filled.json');
    return _filled[name.slice(0, -'-filled'.length)];
  }
  _outline = _outline || require('@tabler/icons/tabler-nodes-outline.json');
  return _outline[name];
}

function iconExists(name) {
  return Boolean(nodesFor(name));
}

const attr = v => String(v).replace(/&/g, '&amp;').replace(/"/g, '&quot;');

// Standalone SVG for an icon, or null when Tabler has no icon of that name.
// opts.color: stroke/fill colour (default currentColor); opts.attrs: extra root attributes
function iconSvg(name, opts = {}) {
  const nodes = nodesFor(name);
  if (!nodes) return null;
  const color = opts.color || 'currentColor';
  const paint = name.endsWith('-filled')
    ? `fill="${color}"`
    : `fill="none" stroke="${color}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"`;
  const body = nodes.map(([tag, a]) =>
    `<${tag} ${Object.entries(a).map(([k, v]) => `${k}="${attr(v)}"`).join(' ')}/>`).join('');
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" ${paint}${opts.attrs ? ' ' + opts.attrs : ''}>${body}</svg>`;
}

const _warned = new Set();

const iconExtension = {
  name: 'icon',
  level: 'inline',
  start(src) {
    const i = src.indexOf(':icon:');
    return i < 0 ? undefined : i;
  },
  tokenizer(src) {
    const m = ICON_RE.exec(src);
    if (!m) return undefined;
    if (!iconExists(m[1])) {
      if (!_warned.has(m[1])) {
        _warned.add(m[1]);
        console.warn(`Unknown icon "${m[1]}" (see https://tabler.io/icons); left as text.`);
      }
      return undefined;
    }
    return { type: 'icon', raw: m[0], name: m[1] };
  },
  // Sized in em so it follows the text; the colour comes from the brand CSS (.icon)
  renderer(token) {
    return iconSvg(token.name, {
      attrs: `class="icon" aria-hidden="true" width="${ICON_EM}em" height="${ICON_EM}em" style="vertical-align:-${ICON_DROP_EM}em"`,
    });
  },
};

// Every icon token in a token tree (lists, tables and blockquotes included)
function collectIcons(tokens, out = []) {
  for (const t of tokens || []) {
    if (t.type === 'icon') out.push(t);
    collectIcons(t.tokens, out);
    for (const item of t.items || []) collectIcons(item.tokens, out);
    for (const cell of t.header || []) collectIcons(cell.tokens, out);
    for (const row of t.rows || []) for (const cell of row) collectIcons(cell.tokens, out);
  }
  return out;
}

module.exports = { iconExtension, iconSvg, collectIcons, ICON_EM, ICON_DROP_EM };
