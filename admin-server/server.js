#!/usr/bin/env node
/* =========================================================
   PERFECT PRINTERS — LOCAL ADMIN SERVER
   ---------------------------------------------------------
   Development-time only. Binds to 127.0.0.1, has no database,
   and writes straight into the project files one folder up.
   The published site never talks to it.

   Run:  node admin-server/server.js
   Open: http://localhost:4848
   ========================================================= */

"use strict";

const http = require("http");
const fs = require("fs");
const path = require("path");
const { execFile } = require("child_process");

const jsdata = require("./lib/jsdata");
const htmlfields = require("./lib/htmlfields");
const media = require("./lib/media");

const ROOT = path.resolve(__dirname, "..");
const APP = path.join(__dirname, "app");
const DATA_FILE = path.join(ROOT, "js", "data.js");
const BACKUPS = path.join(__dirname, "backups");
const PORT = Number(process.env.PORT) || 4848;

/* Collections in js/data.js the panel is allowed to rewrite.
   `icons` is deliberately absent: it's a hand-tuned SVG set,
   read-only here, exposed only as a list of names to pick from. */
const COLLECTIONS = ["services", "portfolio", "reviews", "team", "whyUs", "process", "faqs"];

/* Object-shaped (not array) values in js/data.js the panel can edit
   the same way it edits `business` — read whole, write whole. */
const OBJECTS = ["reviewsConfig", "siteActions"];

const EDITABLE_SOURCE = new Set([".html", ".css", ".js", ".xml", ".txt", ".md", ".json"]);

const MIME = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".svg": "image/svg+xml",
  ".webp": "image/webp",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".gif": "image/gif",
  ".avif": "image/avif",
  ".ico": "image/x-icon",
  ".xml": "application/xml; charset=utf-8",
  ".txt": "text/plain; charset=utf-8",
  ".md": "text/plain; charset=utf-8",
};

/* ---------- guards ---------- */
function resolveInRoot(relPath) {
  const clean = decodeURIComponent(String(relPath || "")).replace(/^\/+/, "");
  const abs = path.resolve(ROOT, clean);
  if (abs !== ROOT && !abs.startsWith(ROOT + path.sep)) {
    throw new Error("Path escapes the project folder: " + relPath);
  }
  if (abs.startsWith(path.join(ROOT, "admin-server") + path.sep)) {
    throw new Error("The admin panel cannot edit its own files from here.");
  }
  return abs;
}

function relFromRoot(abs) {
  return path.relative(ROOT, abs).split(path.sep).join("/");
}

/* ---------- helpers ---------- */
function send(res, status, body, type = "application/json; charset=utf-8") {
  const payload = type.startsWith("application/json") ? JSON.stringify(body) : body;
  res.writeHead(status, {
    "Content-Type": type,
    "Cache-Control": "no-store",
  });
  res.end(payload);
}

function fail(res, status, message) {
  send(res, status, { ok: false, error: message });
}

function readBody(req, limitBytes = 60 * 1024 * 1024) {
  return new Promise((resolve, reject) => {
    const chunks = [];
    let size = 0;
    req.on("data", (c) => {
      size += c.length;
      if (size > limitBytes) {
        reject(new Error("Upload is larger than 60 MB."));
        req.destroy();
        return;
      }
      chunks.push(c);
    });
    req.on("end", () => {
      const raw = Buffer.concat(chunks).toString("utf8");
      if (!raw) return resolve({});
      try { resolve(JSON.parse(raw)); }
      catch { reject(new Error("Request body was not valid JSON.")); }
    });
    req.on("error", reject);
  });
}

function readData() {
  return fs.readFileSync(DATA_FILE, "utf8");
}

/* Write, but only after the new text parses and round-trips. */
function writeDataSafely(nextSrc, checks) {
  for (const [name, expected] of Object.entries(checks)) {
    if (!jsdata.verify(nextSrc, name, expected)) {
      throw new Error("Refusing to save: `" + name + "` did not round-trip cleanly.");
    }
  }
  fs.writeFileSync(DATA_FILE, nextSrc, "utf8");
}

function htmlPages() {
  return fs.readdirSync(ROOT)
    .filter((f) => f.toLowerCase().endsWith(".html"))
    .sort((a, b) => (a === "index.html" ? -1 : b === "index.html" ? 1 : a.localeCompare(b)));
}

function gitStatus() {
  return new Promise((resolve) => {
    execFile("git", ["status", "--porcelain"], { cwd: ROOT, timeout: 5000 }, (err, stdout) => {
      if (err) return resolve({ available: false, changes: [] });
      const changes = stdout.split("\n").filter(Boolean).map((line) => ({
        status: line.slice(0, 2).trim(),
        file: line.slice(3),
      }));
      resolve({ available: true, changes });
    });
  });
}

/* ---------- state ---------- */
function buildState() {
  const src = readData();
  const collections = {};
  for (const name of COLLECTIONS) {
    collections[name] = jsdata.has(src, name) ? jsdata.read(src, name) : [];
  }

  const pages = htmlPages().map((file) => {
    const html = fs.readFileSync(path.join(ROOT, file), "utf8");
    return { file, fields: htmlfields.listFields(html) };
  }).filter((p) => p.fields.length > 0);

  const lib = media.list(ROOT);

  const objects = {};
  for (const name of OBJECTS) {
    objects[name] = jsdata.has(src, name) ? jsdata.read(src, name) : {};
  }

  return {
    ok: true,
    business: jsdata.read(src, "business"),
    objects,
    collections,
    iconNames: Object.keys(jsdata.read(src, "icons")),
    pages,
    media: lib.items,
    mediaFolders: lib.folders,
    uploadFolder: media.defaultFolder(ROOT),
    hasReviews: jsdata.has(src, "reviews"),
    root: ROOT,
  };
}

/* ---------- routes ---------- */
async function api(req, res, url) {
  const route = url.pathname.replace(/^\/api/, "");
  const method = req.method;

  if (route === "/state" && method === "GET") {
    return send(res, 200, buildState());
  }

  if (route === "/git" && method === "GET") {
    return send(res, 200, { ok: true, ...(await gitStatus()) });
  }

  /* --- business info --- */
  if (route === "/business" && method === "PUT") {
    const body = await readBody(req);
    const src = readData();
    const next = jsdata.write(src, "business", body.value);
    writeDataSafely(next, { business: body.value });
    return send(res, 200, { ok: true, files: ["js/data.js"], message: "js/data.js updated" });
  }

  /* --- object-shaped config values (reviewsConfig, etc.) --- */
  const objMatch = route.match(/^\/object\/([A-Za-z]+)$/);
  if (objMatch && method === "PUT") {
    const name = objMatch[1];
    if (!OBJECTS.includes(name)) return fail(res, 400, "Unknown config object: " + name);
    const body = await readBody(req);
    if (body.value === null || typeof body.value !== "object" || Array.isArray(body.value)) {
      return fail(res, 400, "Expected a single object, not an array.");
    }
    const src = readData();
    const next = jsdata.has(src, name)
      ? jsdata.write(src, name, body.value)
      : jsdata.append(src, name, body.value, name);
    writeDataSafely(next, { [name]: body.value });
    return send(res, 200, { ok: true, files: ["js/data.js"], message: "js/data.js updated — " + name });
  }

  /* --- any editable collection --- */
  const collMatch = route.match(/^\/collection\/([A-Za-z]+)$/);
  if (collMatch && method === "PUT") {
    const name = collMatch[1];
    if (!COLLECTIONS.includes(name)) return fail(res, 400, "Unknown collection: " + name);
    const body = await readBody(req);
    if (!Array.isArray(body.value)) return fail(res, 400, "Expected an array of items.");

    const src = readData();
    const next = jsdata.has(src, name)
      ? jsdata.write(src, name, body.value)
      : jsdata.append(src, name, body.value, name);
    writeDataSafely(next, { [name]: body.value });
    return send(res, 200, {
      ok: true,
      files: ["js/data.js"],
      message: "js/data.js updated — " + name + " (" + body.value.length + " items)",
    });
  }

  /* --- page text fields --- */
  const pageMatch = route.match(/^\/page\/([^/]+)\/fields$/);
  if (pageMatch && method === "PUT") {
    const file = decodeURIComponent(pageMatch[1]);
    if (!/^[A-Za-z0-9._-]+\.html$/.test(file)) return fail(res, 400, "Not a page file: " + file);
    const abs = resolveInRoot(file);
    if (!fs.existsSync(abs)) return fail(res, 404, file + " does not exist.");

    const body = await readBody(req);
    const html = fs.readFileSync(abs, "utf8");
    const { html: nextHtml, applied } = htmlfields.setFields(html, body.fields || {});
    if (!applied.length) return fail(res, 400, "No matching data-edit fields were found in " + file);
    fs.writeFileSync(abs, nextHtml, "utf8");
    return send(res, 200, {
      ok: true,
      files: [file],
      applied,
      message: file + " updated — " + applied.length + " field" + (applied.length === 1 ? "" : "s"),
    });
  }

  /* --- media --- */
  if (route === "/media" && method === "GET") {
    const lib = media.list(ROOT);
    return send(res, 200, { ok: true, items: lib.items, folders: lib.folders });
  }

  if (route === "/media/upload" && method === "POST") {
    const body = await readBody(req);
    const folder = (body.folder || media.defaultFolder(ROOT)).replace(/^\/+|\/+$/g, "");
    const targetDir = resolveInRoot(folder);
    fs.mkdirSync(targetDir, { recursive: true });

    const written = [];
    for (const file of body.files || []) {
      const name = media.safeName(file.name || "image");
      if (!media.IMAGE_EXT.has(path.extname(name).toLowerCase())) {
        return fail(res, 400, "Not an image file: " + name);
      }
      const rel = file.overwrite
        ? folder + "/" + name
        : media.uniquePath(ROOT, folder, name);
      const abs = resolveInRoot(rel);
      const base64 = String(file.data || "").replace(/^data:[^;]+;base64,/, "");
      fs.writeFileSync(abs, Buffer.from(base64, "base64"));
      const dim = media.dimensions(abs);
      written.push({ path: rel, width: dim ? dim.w : null, height: dim ? dim.h : null });
    }
    return send(res, 200, {
      ok: true,
      files: written.map((w) => w.path),
      written,
      message: written.length + " image" + (written.length === 1 ? "" : "s") + " copied into " + folder + "/",
    });
  }

  if (route === "/media/delete" && method === "POST") {
    const body = await readBody(req);
    const abs = resolveInRoot(body.path);
    if (!fs.existsSync(abs)) return fail(res, 404, "That image no longer exists.");
    const index = media.buildReferenceIndex(ROOT);
    const refs = media.referencesFor(index, body.path);
    if (refs.length && !body.force) {
      return send(res, 409, { ok: false, needsConfirm: true, refs, error: "Still referenced." });
    }
    fs.unlinkSync(abs);
    return send(res, 200, { ok: true, files: [body.path], message: "Deleted " + body.path });
  }

  if (route === "/media/rename" && method === "POST") {
    const body = await readBody(req);
    const abs = resolveInRoot(body.path);
    if (!fs.existsSync(abs)) return fail(res, 404, "That image no longer exists.");
    const folder = path.dirname(body.path);
    const nextName = media.safeName(body.name);
    const nextRel = (folder === "." ? "" : folder + "/") + nextName;
    const nextAbs = resolveInRoot(nextRel);
    if (fs.existsSync(nextAbs)) return fail(res, 409, nextName + " already exists in that folder.");

    fs.renameSync(abs, nextAbs);

    // Repoint every reference so the rename can't break the site.
    const touched = [];
    if (body.updateReferences !== false) {
      const index = media.buildReferenceIndex(ROOT);
      for (const entry of index) {
        if (!entry.text.includes(body.path)) continue;
        const updated = entry.text.split(body.path).join(nextRel);
        fs.writeFileSync(path.join(ROOT, entry.file), updated, "utf8");
        touched.push(entry.file);
      }
    }
    return send(res, 200, {
      ok: true,
      path: nextRel,
      files: [nextRel, ...touched],
      message: touched.length
        ? "Renamed, and " + touched.length + " file" + (touched.length === 1 ? "" : "s") + " repointed"
        : "Renamed to " + nextName,
    });
  }

  /* --- raw source editing --- */
  if (route === "/file" && method === "GET") {
    const rel = url.searchParams.get("path");
    const abs = resolveInRoot(rel);
    if (!EDITABLE_SOURCE.has(path.extname(abs).toLowerCase())) {
      return fail(res, 400, "That file type is not editable as text.");
    }
    return send(res, 200, {
      ok: true,
      path: relFromRoot(abs),
      text: fs.readFileSync(abs, "utf8"),
    });
  }

  if (route === "/file" && method === "PUT") {
    const body = await readBody(req);
    const abs = resolveInRoot(body.path);
    const ext = path.extname(abs).toLowerCase();
    if (!EDITABLE_SOURCE.has(ext)) return fail(res, 400, "That file type is not editable as text.");

    // A broken js/data.js takes the whole site down — check it first.
    if (ext === ".js") {
      try { new Function(body.text); }
      catch (e) { return fail(res, 400, "Not saved — JavaScript syntax error: " + e.message); }
    }
    fs.writeFileSync(abs, body.text, "utf8");
    return send(res, 200, {
      ok: true,
      files: [relFromRoot(abs)],
      message: relFromRoot(abs) + " written to disk",
    });
  }

  if (route === "/files" && method === "GET") {
    const files = media.walk(ROOT)
      .filter((f) => EDITABLE_SOURCE.has(path.extname(f).toLowerCase()))
      .sort();
    return send(res, 200, { ok: true, files });
  }

  /* --- backup --- */
  if (route === "/backup" && method === "POST") {
    const stamp = new Date().toISOString().replace(/[:.]/g, "-").slice(0, 19);
    const dest = path.join(BACKUPS, stamp);
    const files = media.walk(ROOT).filter((f) =>
      EDITABLE_SOURCE.has(path.extname(f).toLowerCase()) || media.IMAGE_EXT.has(path.extname(f).toLowerCase()));
    for (const f of files) {
      const target = path.join(dest, f);
      fs.mkdirSync(path.dirname(target), { recursive: true });
      fs.copyFileSync(path.join(ROOT, f), target);
    }
    return send(res, 200, {
      ok: true,
      message: "Copied " + files.length + " files to admin-server/backups/" + stamp,
      folder: "admin-server/backups/" + stamp,
    });
  }

  return fail(res, 404, "Unknown endpoint: " + route);
}

/* ---------- static ---------- */
function serveStatic(res, absPath) {
  if (!fs.existsSync(absPath) || fs.statSync(absPath).isDirectory()) {
    return send(res, 404, "Not found", "text/plain; charset=utf-8");
  }
  const type = MIME[path.extname(absPath).toLowerCase()] || "application/octet-stream";
  res.writeHead(200, { "Content-Type": type, "Cache-Control": "no-store" });
  fs.createReadStream(absPath).pipe(res);
}

const server = http.createServer(async (req, res) => {
  const url = new URL(req.url, "http://localhost");
  try {
    if (url.pathname.startsWith("/api/")) return await api(req, res, url);

    // The live public site, served from the real project folder.
    if (url.pathname === "/site" || url.pathname === "/site/") {
      return serveStatic(res, path.join(ROOT, "index.html"));
    }
    if (url.pathname.startsWith("/site/")) {
      return serveStatic(res, resolveInRoot(url.pathname.slice("/site/".length)));
    }

    // The admin UI itself.
    const rel = url.pathname === "/" ? "index.html" : url.pathname.slice(1);
    const abs = path.resolve(APP, decodeURIComponent(rel));
    if (!abs.startsWith(APP)) return fail(res, 403, "Forbidden");
    return serveStatic(res, abs);
  } catch (err) {
    return fail(res, 500, err.message);
  }
});

server.listen(PORT, "127.0.0.1", () => {
  process.stdout.write(
    "\n  Perfect Printers — local admin\n" +
    "  ------------------------------\n" +
    "  Panel    http://localhost:" + PORT + "\n" +
    "  Website  http://localhost:" + PORT + "/site/\n" +
    "  Editing  " + ROOT + "\n\n" +
    "  Saves write straight into these files. Commit with git when you're ready.\n" +
    "  Ctrl+C to stop.\n\n"
  );
});
