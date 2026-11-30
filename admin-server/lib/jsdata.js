/* =========================================================
   jsdata.js — surgical reader/writer for js/data.js
   ---------------------------------------------------------
   js/data.js stays the source of truth. We never regenerate
   the whole file: we locate the exact character range of one
   `const name = [...]` / `const name = {...}` literal, swap
   that range, and leave every other byte alone (comments,
   the hand-written `icons` SVG set, spacing — all untouched).
   ========================================================= */

"use strict";

/* ---------- scanner ----------
   Walks source code while staying aware of strings, template
   literals and comments, so a `]` inside an SVG path or a
   `//` inside a URL never ends a literal early. */
function scanLiteral(src, from) {
  const open = src[from];
  const close = open === "[" ? "]" : "}";
  let depth = 0;
  let i = from;

  while (i < src.length) {
    const c = src[i];

    // line comment
    if (c === "/" && src[i + 1] === "/") {
      i = src.indexOf("\n", i);
      if (i === -1) break;
      continue;
    }
    // block comment
    if (c === "/" && src[i + 1] === "*") {
      const end = src.indexOf("*/", i + 2);
      i = end === -1 ? src.length : end + 2;
      continue;
    }
    // quoted string
    if (c === '"' || c === "'") {
      i++;
      while (i < src.length) {
        if (src[i] === "\\") { i += 2; continue; }
        if (src[i] === c) { i++; break; }
        i++;
      }
      continue;
    }
    // template literal (handles nested ${ } )
    if (c === "`") {
      i++;
      while (i < src.length) {
        if (src[i] === "\\") { i += 2; continue; }
        if (src[i] === "`") { i++; break; }
        if (src[i] === "$" && src[i + 1] === "{") {
          const inner = scanLiteral(src, i + 1);
          i = inner.end;
          continue;
        }
        i++;
      }
      continue;
    }

    if (c === open) depth++;
    else if (c === close) {
      depth--;
      if (depth === 0) return { start: from, end: i + 1 };
    }
    i++;
  }
  throw new Error("Unterminated literal starting at offset " + from);
}

/* Find `const <name> = <literal>` at the top level of the file. */
function locate(src, name) {
  const re = new RegExp("(^|\\n)\\s*(?:const|let|var)\\s+" + name + "\\s*=\\s*", "g");
  const m = re.exec(src);
  if (!m) throw new Error("Could not find `const " + name + "` in js/data.js");
  const valueStart = m.index + m[0].length;
  const first = src[valueStart];
  if (first !== "[" && first !== "{") {
    throw new Error("`" + name + "` is not an array or object literal");
  }
  const { end } = scanLiteral(src, valueStart);
  return { start: valueStart, end };
}

/* Read one collection out as a live JS value. The literal is
   plain data (strings, numbers, booleans, arrays, objects), so
   evaluating it is safe and exact — no hand-rolled JSON5. */
function read(src, name) {
  const { start, end } = locate(src, name);
  const literal = src.slice(start, end);
  // eslint-disable-next-line no-new-func
  return new Function('"use strict"; return (' + literal + ");")();
}

function has(src, name) {
  try { locate(src, name); return true; } catch { return false; }
}

/* ---------- serializer ----------
   Matches the formatting already used in js/data.js: two-space
   indent, double-quoted strings, unquoted identifier keys,
   trailing commas on multi-line structures. */
const IDENT = /^[A-Za-z_$][A-Za-z0-9_$]*$/;

function quote(str) {
  return '"' + String(str)
    .replace(/\\/g, "\\\\")
    .replace(/"/g, '\\"')
    .replace(/\n/g, "\\n")
    .replace(/\r/g, "\\r")
    .replace(/\t/g, "\\t")
    + '"';
}

function serialize(value, indent = 0) {
  const pad = "  ".repeat(indent);
  const padIn = "  ".repeat(indent + 1);

  if (value === null) return "null";
  if (typeof value === "string") return quote(value);
  if (typeof value === "number") return Number.isFinite(value) ? String(value) : "0";
  if (typeof value === "boolean") return String(value);

  if (Array.isArray(value)) {
    if (value.length === 0) return "[]";
    const parts = value.map((v) => padIn + serialize(v, indent + 1));
    return "[\n" + parts.join(",\n") + ",\n" + pad + "]";
  }

  if (typeof value === "object") {
    const keys = Object.keys(value).filter((k) => value[k] !== undefined);
    if (keys.length === 0) return "{}";
    const parts = keys.map((k) => {
      const key = IDENT.test(k) ? k : quote(k);
      return padIn + key + ": " + serialize(value[k], indent + 1);
    });
    return "{\n" + parts.join(",\n") + ",\n" + pad + "}";
  }

  return "null";
}

/* Replace one collection, leaving the rest of the file byte-identical. */
function write(src, name, value) {
  const { start, end } = locate(src, name);
  const literal = serialize(value, 0);
  return src.slice(0, start) + literal + src.slice(end);
}

/* Append a brand-new `const name = ...` block at the end of the file. */
function append(src, name, value, comment) {
  const banner = comment ? "\n/* ---------- " + comment + " ---------- */\n" : "\n";
  const tail = src.endsWith("\n") ? "" : "\n";
  return src + tail + banner + "const " + name + " = " + serialize(value, 0) + ";\n";
}

/* Round-trip check: does re-reading the patched file give back
   exactly what we meant to store? Used before every save. */
function verify(patched, name, expected) {
  const actual = read(patched, name);
  return JSON.stringify(actual) === JSON.stringify(expected);
}

module.exports = { read, write, append, has, serialize, verify, locate };
