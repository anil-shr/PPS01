/* =========================================================
   media.js — the real image folder, not a database.
   ---------------------------------------------------------
   Scans the project for image files, reads their dimensions
   straight from the file header (no image library), and finds
   every place a path is referenced in the HTML/CSS/JS so a
   delete can warn before it breaks the site.
   ========================================================= */

"use strict";

const fs = require("fs");
const path = require("path");

const IMAGE_EXT = new Set([".webp", ".jpg", ".jpeg", ".png", ".gif", ".svg", ".avif", ".ico"]);
const TEXT_EXT = new Set([".html", ".css", ".js", ".xml", ".txt", ".md", ".json"]);
const SKIP_DIRS = new Set(["admin-server", ".git", "node_modules", ".vscode", "backups", ".DS_Store"]);

/* ---------- dimensions, read from the file header ---------- */
function dimensions(file) {
  let fd;
  try {
    fd = fs.openSync(file, "r");
    const buf = Buffer.alloc(Math.min(65536, fs.fstatSync(fd).size));
    fs.readSync(fd, buf, 0, buf.length, 0);
    const ext = path.extname(file).toLowerCase();

    if (ext === ".png" && buf.length > 24 && buf.toString("ascii", 1, 4) === "PNG") {
      return { w: buf.readUInt32BE(16), h: buf.readUInt32BE(20) };
    }

    if (ext === ".gif" && buf.toString("ascii", 0, 3) === "GIF") {
      return { w: buf.readUInt16LE(6), h: buf.readUInt16LE(8) };
    }

    if (ext === ".webp" && buf.toString("ascii", 8, 12) === "WEBP") {
      const fmt = buf.toString("ascii", 12, 16);
      if (fmt === "VP8 ") {
        return { w: buf.readUInt16LE(26) & 0x3fff, h: buf.readUInt16LE(28) & 0x3fff };
      }
      if (fmt === "VP8L") {
        const b = buf.readUInt32LE(21);
        return { w: (b & 0x3fff) + 1, h: ((b >> 14) & 0x3fff) + 1 };
      }
      if (fmt === "VP8X") {
        const w = 1 + (buf[24] | (buf[25] << 8) | (buf[26] << 16));
        const h = 1 + (buf[27] | (buf[28] << 8) | (buf[29] << 16));
        return { w, h };
      }
    }

    if ((ext === ".jpg" || ext === ".jpeg") && buf[0] === 0xff && buf[1] === 0xd8) {
      let i = 2;
      while (i < buf.length - 9) {
        if (buf[i] !== 0xff) { i++; continue; }
        const marker = buf[i + 1];
        const len = buf.readUInt16BE(i + 2);
        // SOF0..SOF3, SOF5..SOF7, SOF9..SOF11, SOF13..SOF15
        if (marker >= 0xc0 && marker <= 0xcf &&
            marker !== 0xc4 && marker !== 0xc8 && marker !== 0xcc) {
          return { h: buf.readUInt16BE(i + 5), w: buf.readUInt16BE(i + 7) };
        }
        i += 2 + len;
      }
    }

    if (ext === ".svg") {
      const text = buf.toString("utf8");
      const vb = text.match(/viewBox\s*=\s*"[\d.\s-]*?([\d.]+)[\s,]+([\d.]+)"/);
      if (vb) return { w: Math.round(+vb[1]), h: Math.round(+vb[2]) };
    }
  } catch {
    /* unreadable header — fall through to null */
  } finally {
    if (fd !== undefined) try { fs.closeSync(fd); } catch {}
  }
  return null;
}

/* ---------- walk ---------- */
function walk(root, rel = "", out = []) {
  const dir = path.join(root, rel);
  let entries;
  try { entries = fs.readdirSync(dir, { withFileTypes: true }); }
  catch { return out; }

  for (const e of entries) {
    if (e.name.startsWith(".") || SKIP_DIRS.has(e.name)) continue;
    const childRel = rel ? rel + "/" + e.name : e.name;
    if (e.isDirectory()) walk(root, childRel, out);
    else out.push(childRel);
  }
  return out;
}

/* ---------- reference index ---------- */
function buildReferenceIndex(root) {
  const files = walk(root).filter((f) => TEXT_EXT.has(path.extname(f).toLowerCase()));
  const index = [];
  for (const f of files) {
    try {
      index.push({ file: f, text: fs.readFileSync(path.join(root, f), "utf8") });
    } catch { /* skip unreadable */ }
  }
  return index;
}

function referencesFor(index, relPath) {
  const base = path.basename(relPath);
  const hits = [];
  for (const entry of index) {
    if (!entry.text.includes(base)) continue;
    const count = entry.text.split(base).length - 1;
    hits.push({ file: entry.file, count });
  }
  return hits;
}

/* ---------- public API ---------- */
function list(root) {
  const index = buildReferenceIndex(root);
  const images = walk(root)
    .filter((f) => IMAGE_EXT.has(path.extname(f).toLowerCase()))
    .sort((a, b) => a.localeCompare(b, undefined, { numeric: true }));

  const folders = new Set();
  const items = images.map((rel) => {
    const abs = path.join(root, rel);
    const stat = fs.statSync(abs);
    const dir = path.dirname(rel);
    folders.add(dir === "." ? "(root)" : dir);
    const dim = dimensions(abs);
    const refs = referencesFor(index, rel);
    return {
      path: rel,
      name: path.basename(rel),
      folder: dir === "." ? "(root)" : dir,
      bytes: stat.size,
      modified: stat.mtimeMs,
      width: dim ? dim.w : null,
      height: dim ? dim.h : null,
      refs,
      refCount: refs.reduce((n, r) => n + r.count, 0),
    };
  });

  return { items, folders: [...folders].sort() };
}

/* Preferred upload target: the folder the site already uses most. */
function defaultFolder(root) {
  const images = walk(root).filter((f) => IMAGE_EXT.has(path.extname(f).toLowerCase()));
  const tally = new Map();
  for (const f of images) {
    const dir = path.dirname(f);
    tally.set(dir, (tally.get(dir) || 0) + 1);
  }
  let best = "images";
  let max = 0;
  for (const [dir, n] of tally) {
    if (n > max && dir !== ".") { max = n; best = dir; }
  }
  return best;
}

function safeName(name) {
  const ext = path.extname(name).toLowerCase();
  const stem = path.basename(name, path.extname(name))
    .replace(/[^A-Za-z0-9._ -]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-")
    .replace(/^[-.]+|[-.]+$/g, "");
  return (stem || "image") + ext;
}

function uniquePath(root, folder, name) {
  const ext = path.extname(name);
  const stem = path.basename(name, ext);
  let candidate = name;
  let n = 1;
  while (fs.existsSync(path.join(root, folder, candidate))) {
    candidate = stem + "-" + n + ext;
    n++;
  }
  return folder + "/" + candidate;
}

module.exports = {
  list,
  dimensions,
  defaultFolder,
  safeName,
  uniquePath,
  buildReferenceIndex,
  referencesFor,
  walk,
  IMAGE_EXT,
  TEXT_EXT,
};
