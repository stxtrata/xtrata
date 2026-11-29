// project-folder.js — the "Audionaut Projects" folder on the user's own computer.
//
// Where the browser supports it (Chrome, Edge, Opera and Arc on macOS, Windows, Linux and
// ChromeOS) the user picks a folder once; the browser remembers it for this site and every save
// goes there:
//
//   Audionaut Projects/
//     Deep House Sunrise/
//       Deep House Sunrise.json            ← always the latest save
//       versions/
//         Deep House Sunrise 2026-11-29 12-52-10.json   ← each earlier save, kept
//     Somtin/ …
//
// One project always saves back into its own folder, also after it is renamed, because the
// folder is remembered against the project's id. Opening a project from the folder links it the
// same way. Browsers cannot grant a page the Documents folder itself, so the picker opens in
// Documents and the app uses (or makes) an "Audionaut Projects" folder inside whatever is chosen.
//
// Safari and Firefox have no folder access: Save keeps downloading a file, and the panel says so.
import { PROJECT_DATABASE } from "./storage-config.js";

export const FOLDER_NAME = "Audionaut Projects";
const VERSIONS = "versions";
const DB = `${PROJECT_DATABASE}-folder`;

export const folderSupported = () =>
  typeof window !== "undefined" && typeof window.showDirectoryPicker === "function";

// ---- tiny key/value store for the folder handle and the project → folder links
let opening;
function db() {
  return (opening ??= new Promise((resolve, reject) => {
    const req = indexedDB.open(DB, 1);
    req.onupgradeneeded = () => req.result.createObjectStore("kv");
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  }));
}
async function kv(mode, fn) {
  const store = (await db()).transaction("kv", mode).objectStore("kv");
  return new Promise((resolve, reject) => {
    const req = fn(store);
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  });
}
const get = (key) => kv("readonly", (s) => s.get(key));
const put = (key, value) => kv("readwrite", (s) => s.put(value, key));

// ---- the folder
async function storedFolder() {
  try {
    return (await get("root")) || null;
  } catch {
    return null;
  }
}

// { handle, state }: state is "granted", "prompt" (needs a click to reconnect), "none" (never
// chosen) or "unsupported". A stored folder that was moved or deleted reads as "none".
export async function folderStatus() {
  if (!folderSupported()) return { handle: null, state: "unsupported" };
  const handle = await storedFolder();
  if (!handle) return { handle: null, state: "none" };
  let state;
  try {
    state = await handle.queryPermission({ mode: "readwrite" });
  } catch {
    return { handle: null, state: "none" };
  }
  if (state === "granted") {
    try {
      for await (const _ of handle.keys()) break; // still there?
    } catch {
      return { handle: null, state: "none" };
    }
  }
  return { handle, state: state === "granted" ? "granted" : "prompt" };
}

// Call from a click: asks the browser to restore access to the remembered folder.
export async function reconnectFolder() {
  const { handle, state } = await folderStatus();
  if (state === "granted") return handle;
  if (!handle) return null;
  return (await handle.requestPermission({ mode: "readwrite" })) === "granted" ? handle : null;
}

// Call from a click. Returns the folder handle, or null if the user cancelled.
export async function chooseFolder() {
  const previous = await storedFolder();
  let picked;
  try {
    picked = await window.showDirectoryPicker({
      id: "audionaut-projects",
      mode: "readwrite",
      startIn: previous || "documents",
    });
  } catch (error) {
    if (error?.name === "AbortError") return null;
    throw error;
  }
  const root = /audionaut/i.test(picked.name)
    ? picked
    : await picked.getDirectoryHandle(FOLDER_NAME, { create: true });
  await put("root", root);
  return root;
}

// The folder to save into: the remembered one (reconnected if needed), else ask for one.
export async function ensureFolder() {
  return (await reconnectFolder()) || (await chooseFolder());
}

// ---- names
const ILLEGAL = /[\\/:*?"<>|\u0000-\u001f]+/g;
export function safeName(name) {
  const clean = String(name || "")
    .replace(ILLEGAL, " ")
    .replace(/\s+/g, " ")
    .replace(/^[\s.]+|[\s.]+$/g, "")
    .slice(0, 80);
  return clean || "Untitled project";
}
const stamp = (d) => {
  const p = (n) => String(n).padStart(2, "0");
  return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())} ${p(d.getHours())}-${p(d.getMinutes())}-${p(d.getSeconds())}`;
};
async function exists(dir, name, kind = "file") {
  try {
    await (kind === "file" ? dir.getFileHandle(name) : dir.getDirectoryHandle(name));
    return true;
  } catch {
    return false;
  }
}
async function projectIdIn(handle) {
  try {
    return JSON.parse(await (await handle.getFile()).text())?.projectId || null;
  } catch {
    return null;
  }
}

// ---- project folders
// Which folder a project lives in: its remembered link if that folder still exists, else a new
// folder named after the project ("Song", "Song 2", … when a different project has the name).
async function folderFor(root, projectId, projectName) {
  const links = (await get("links").catch(() => null)) || {};
  const linked = links[projectId];
  if (linked && (await exists(root, linked, "dir"))) return linked;
  const base = safeName(projectName);
  for (let n = 1; ; n++) {
    const name = n === 1 ? base : `${base} ${n}`;
    if (!(await exists(root, name, "dir"))) return name;
    const dir = await root.getDirectoryHandle(name);
    const latest = await latestIn(dir, name);
    const id = latest && (await projectIdIn(latest.handle));
    if (!latest || !id || id === projectId) return name; // empty, unknown, or this project's own
  }
}
export async function linkProject(projectId, folder) {
  if (!projectId || !folder) return;
  const links = (await get("links").catch(() => null)) || {};
  links[projectId] = folder;
  await put("links", links).catch(() => {});
}

// Save `text` (a native project file) as the latest file of the project's folder; the file it
// replaces is kept in versions/ under the time it was saved. Returns the path shown to the user.
export async function saveProjectFile(root, { projectId, projectName, text }) {
  const folder = await folderFor(root, projectId, projectName);
  const dir = await root.getDirectoryHandle(folder, { create: true });
  const fileName = `${folder}.json`;
  if (await exists(dir, fileName)) {
    const old = await (await dir.getFileHandle(fileName)).getFile();
    const versions = await dir.getDirectoryHandle(VERSIONS, { create: true });
    let name = `${folder} ${stamp(new Date(old.lastModified || Date.now()))}.json`;
    for (let n = 2; await exists(versions, name); n++)
      name = `${folder} ${stamp(new Date(old.lastModified || Date.now()))} (${n}).json`;
    const copy = await (await versions.getFileHandle(name, { create: true })).createWritable();
    await copy.write(await old.arrayBuffer());
    await copy.close();
  }
  const writable = await (await dir.getFileHandle(fileName, { create: true })).createWritable();
  await writable.write(new Blob([text], { type: "application/json" }));
  await writable.close();
  await linkProject(projectId, folder);
  return `${root.name}/${folder}/${fileName}`;
}

// ---- listing
async function jsonFiles(dir) {
  const out = [];
  for await (const [name, handle] of dir.entries())
    if (handle.kind === "file" && /\.json$/i.test(name) && !name.startsWith("."))
      out.push({ name, handle, file: await handle.getFile() });
  return out;
}
async function latestIn(dir, folderName) {
  const files = await jsonFiles(dir);
  return (
    files.find((f) => f.name === `${folderName}.json`) ||
    files.sort((a, b) => b.file.lastModified - a.file.lastModified)[0] ||
    null
  );
}

// When a version was saved: the time in its name (copies are written later than the save they
// keep), else the file's own modification time.
const STAMPED = / \d{4}-\d\d-\d\d \d\d-\d\d-\d\d(?: \(\d+\))?\.json$/i;
function savedAt(v) {
  const m = / (\d{4})-(\d\d)-(\d\d) (\d\d)-(\d\d)-(\d\d)(?: \((\d+)\))?\.json$/i.exec(v.name);
  // two saves in the same second: "(2)", "(3)"… are the later ones
  return m ? new Date(+m[1], m[2] - 1, +m[3], +m[4], +m[5], +m[6]).getTime() + (+m[7] || 1) : v.file.lastModified;
}

// Everything in the folder: one entry per project folder (its latest file and its versions,
// newest first) plus loose .json files at the top level. Newest project first.
export async function listProjects(root) {
  const projects = [];
  for await (const [name, handle] of root.entries()) {
    if (name.startsWith(".")) continue;
    if (handle.kind === "directory") {
      const latest = await latestIn(handle, name);
      if (!latest) continue;
      let versions = [];
      try {
        versions = await jsonFiles(await handle.getDirectoryHandle(VERSIONS));
      } catch {
        /* no versions yet */
      }
      const others = (await jsonFiles(handle)).filter((f) => f.name !== latest.name);
      versions = [...versions, ...others]
        .map((v) => ({ ...v, time: savedAt(v), stamped: STAMPED.test(v.name) }))
        .sort((a, b) => b.time - a.time);
      projects.push({ folder: name, name, latest, versions, modified: latest.file.lastModified });
    } else if (/\.json$/i.test(name)) {
      const file = await handle.getFile();
      projects.push({ folder: null, name: name.replace(/\.json$/i, ""), latest: { name, handle, file }, versions: [], modified: file.lastModified });
    }
  }
  return projects.sort((a, b) => b.modified - a.modified);
}
