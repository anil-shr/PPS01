/* =========================================================
   htmlfields.js — reads and writes the [data-edit] fields
   that already exist in the project's HTML pages.
   ---------------------------------------------------------
   No DOM parser, no serializer. We find the element that
   carries data-edit="key", work out the character range of
   its inner content, and replace only that range. Every
   other byte of the page — indentation, comments, the gtag
   snippet, decorative SVG — is left exactly as it was.
   ========================================================= */

"use strict";

const VOID_TAGS = new Set([
  "area", "base", "br", "col", "embed", "hr", "img", "input",
  "link", "meta", "source", "track", "wbr",
]);

/* Decorative children we keep in place when text is replaced,
   e.g. <span class="reg-dot" aria-hidden="true"></span> which
   draws the little registration dot before an eyebrow label. */
const DECOR = /^\s*(<span\b[^>]*aria-hidden="true"[^>]*>\s*<\/span>\s*)+/i;

function attr(tag, name) {
  const m = tag.match(new RegExp(name + '\\s*=\\s*"([^"]*)"', "i"));
  return m ? m[1] : null;
}

/* Given the index of a data-edit attribute, return the element's
   opening-tag range, inner-content range and tag name. */
function elementAt(html, attrIndex) {
  const open = html.lastIndexOf("<", attrIndex);
  if (open === -1) return null;

  const nameMatch = /^<([a-zA-Z][a-zA-Z0-9-]*)/.exec(html.slice(open, open + 40));
  if (!nameMatch) return null;
  const tag = nameMatch[1].toLowerCase();
  if (VOID_TAGS.has(tag)) return null;

  // End of the opening tag, skipping any > that sits inside an attribute value.
  let i = open + 1;
  let inQuote = null;
  while (i < html.length) {
    const c = html[i];
    if (inQuote) { if (c === inQuote) inQuote = null; }
    else if (c === '"' || c === "'") inQuote = c;
    else if (c === ">") break;
    i++;
  }
  const openTagEnd = i + 1;
  const openTag = html.slice(open, openTagEnd);

  // Matching close tag, counting nested same-name tags.
  const nested = new RegExp("<(/?)" + tag + "(?=[\\s/>])", "gi");
  nested.lastIndex = openTagEnd;
  let depth = 1;
  let m;
  while ((m = nested.exec(html))) {
    depth += m[1] === "/" ? -1 : 1;
    if (depth === 0) {
      return {
        tag,
        openTag,
        openStart: open,
        innerStart: openTagEnd,
        innerEnd: m.index,
      };
    }
  }
  return null;
}

function escapeText(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

function unescapeText(str) {
  return String(str)
    .replace(/<br\s*\/?>/gi, "\n")
    .replace(/&nbsp;/gi, " ")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&amp;/g, "&");
}

/* ---------- links / button destinations ----------
   A second, independent marker: data-edit-href="key" on any
   element exposes that element's own href (or, if it has none
   yet, lets one be added) as an editable "action" — where a
   button or link goes. It reads and writes only the attribute
   value; it never touches the element's text, so a button's
   label (via data-edit) and its destination (via data-edit-href)
   can be edited separately, together, or on their own. */
function openTagRange(html, attrIndex) {
  const open = html.lastIndexOf("<", attrIndex);
  if (open === -1) return null;
  let i = open + 1;
  let inQuote = null;
  while (i < html.length) {
    const c = html[i];
    if (inQuote) { if (c === inQuote) inQuote = null; }
    else if (c === '"' || c === "'") inQuote = c;
    else if (c === ">") break;
    i++;
  }
  return { start: open, end: i + 1 };
}

/* Locate the value of `href="..."` inside one opening tag, with
   absolute offsets into the full document. Returns null if the
   tag has no href attribute at all (the caller then knows to
   insert one instead of replacing). */
function hrefValueRange(html, tag) {
  const tagText = html.slice(tag.start, tag.end);
  const m = /\shref\s*=\s*"([^"]*)"/d.exec(tagText);
  if (!m) return null;
  const [vStart, vEnd] = m.indices[1];
  return { start: tag.start + vStart, end: tag.start + vEnd, value: m[1] };
}

function escapeAttr(str) {
  return String(str).replace(/&/g, "&amp;").replace(/"/g, "&quot;");
}

function listHrefFields(html) {
  const fields = [];
  const re = /data-edit-href\s*=\s*"([^"]+)"/g;
  let m;

  while ((m = re.exec(html))) {
    const tag = openTagRange(html, m.index);
    if (!tag) continue;
    const tagText = html.slice(tag.start, tag.end);
    const key = m[1];
    const label = attr(tagText, "data-edit-href-label") || key;
    const range = hrefValueRange(html, tag);

    fields.push({
      key,
      label,
      type: "link",
      hasDecor: false,
      value: range ? range.value : "",
    });
  }
  return fields;
}

function setHrefFields(html, updates) {
  const edits = [];
  const re = /data-edit-href\s*=\s*"([^"]+)"/g;
  let m;

  while ((m = re.exec(html))) {
    const key = m[1];
    if (!Object.prototype.hasOwnProperty.call(updates, key)) continue;
    const tag = openTagRange(html, m.index);
    if (!tag) continue;

    const raw = escapeAttr(String(updates[key]).trim());
    const range = hrefValueRange(html, tag);

    if (range) {
      edits.push({ start: range.start, end: range.end, text: raw, key });
    } else {
      // No href on this tag yet — add one just before the closing `>`.
      const insertAt = tag.end - 1;
      edits.push({ start: insertAt, end: insertAt, text: ' href="' + raw + '"', key });
    }
  }
  return edits;
}

/* ---------- read ---------- */
function listFields(html) {
  const fields = [];
  const re = /data-edit\s*=\s*"([^"]+)"/g;
  let m;

  while ((m = re.exec(html))) {
    const el = elementAt(html, m.index);
    if (!el) continue;

    const key = m[1];
    const type = attr(el.openTag, "data-edit-type") || "text";
    const label = attr(el.openTag, "data-edit-label") || key;
    const inner = html.slice(el.innerStart, el.innerEnd);
    const decor = (inner.match(DECOR) || [""])[0];
    const body = inner.slice(decor.length);

    fields.push({
      key,
      label,
      type,
      hasDecor: decor.trim().length > 0,
      // `html` fields keep their markup (<br>, <span class="text-accent">).
      // text/textarea fields are shown as plain collapsed text.
      value: type === "html"
        ? body.trim()
        : unescapeText(body).replace(/\s*\n\s*/g, " ").trim(),
    });
  }
  return fields.concat(listHrefFields(html));
}

/* ---------- write ---------- */
function setFields(html, updates) {
  // Collect target ranges first, then apply back-to-front so that
  // earlier offsets stay valid while we splice.
  const edits = [];
  const re = /data-edit\s*=\s*"([^"]+)"/g;
  let m;

  while ((m = re.exec(html))) {
    const key = m[1];
    if (!Object.prototype.hasOwnProperty.call(updates, key)) continue;
    const el = elementAt(html, m.index);
    if (!el) continue;

    const type = attr(el.openTag, "data-edit-type") || "text";
    const inner = html.slice(el.innerStart, el.innerEnd);
    const decor = (inner.match(DECOR) || [""])[0];
    const raw = String(updates[key]);

    const next = type === "html"
      ? raw.trim()
      : escapeText(raw.replace(/\r/g, "").trim());

    edits.push({
      start: el.innerStart + decor.length,
      end: el.innerEnd,
      text: next,
      key,
    });
  }

  edits.push(...setHrefFields(html, updates));

  const applied = [];
  edits.sort((a, b) => b.start - a.start);
  let out = html;
  for (const e of edits) {
    out = out.slice(0, e.start) + e.text + out.slice(e.end);
    applied.push(e.key);
  }
  return { html: out, applied };
}

module.exports = { listFields, setFields };
