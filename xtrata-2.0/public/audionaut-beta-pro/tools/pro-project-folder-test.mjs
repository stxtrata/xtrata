// Projects folder: Save writes Audionaut Projects/<Project>/<Project>.json and keeps earlier saves in
// versions/, a project keeps its folder after a rename or a reload, Load lists the folder and
// opens from it. The native folder picker cannot be driven headless, so it is replaced by a
// folder in the origin-private file system, which has the same handle API.
//   node tools/pro-project-folder-test.mjs [audionaut-beta-pro|audionaut-beta]
import assert from "node:assert/strict";
const { serve, browser, page } = await import(new URL("../../audionaut/tools/serve.mjs", import.meta.url));
const ED = process.argv[2] || "audionaut-beta-pro";
const { srv, url } = await serve();
const b = await browser();
const logs = [];
const ctx = await b.newContext({ viewport: { width: 1440, height: 900 } });
const p = await ctx.newPage();
await p.route("**/*", (r) => (r.request().url().startsWith(url) ? r.continue() : r.abort()));
p.on("pageerror", (e) => logs.push(e.message));
p.on("dialog", (d) => d.accept());
const PICKER = () => {
  window.showDirectoryPicker = async () => {
    const opfs = await navigator.storage.getDirectory();
    return opfs.getDirectoryHandle("Documents", { create: true }); // "picked" a non-Audionaut folder
  };
};
await p.addInitScript(PICKER);
await p.goto(`${url}/${ED}/daw.html`);
await p.waitForSelector("#btn-save", { state: "attached" });
await p.waitForTimeout(1500);
const status = () => p.evaluate(() => document.querySelector("#status-text").textContent);
const tree = () =>
  p.evaluate(async () => {
    const out = [];
    const walk = async (dir, path) => {
      for await (const [name, h] of dir.entries()) {
        if (h.kind === "directory") await walk(h, `${path}${name}/`);
        else out.push(`${path}${name}`);
      }
    };
    await walk(await (await navigator.storage.getDirectory()).getDirectoryHandle("Documents"), "");
    return out.sort();
  });
const readLatest = (folder) =>
  p.evaluate(async (folder) => {
    const root = await (await (await navigator.storage.getDirectory()).getDirectoryHandle("Documents")).getDirectoryHandle("Audionaut Projects");
    return JSON.parse(await (await (await (await root.getDirectoryHandle(folder)).getFileHandle(`${folder}.json`)).getFile()).text());
  }, folder);
const setProject = (props) =>
  p.evaluate(async (props) => {
    const { store } = await import("./daw/js/state.js");
    Object.assign(store.project, props);
  }, props);
let checks = 0;
const eq = (a, e, m) => (assert.deepEqual(a, e, m), checks++);
const ok = (v, m) => (assert.ok(v, m), checks++);

// 1. first Save makes Audionaut Projects inside the chosen folder and a folder for the project
await setProject({ projectName: "Night Drive", bpm: 101 });
await p.$eval("#btn-save", (b) => b.click()); // it sits in the Project menu
await p.waitForFunction(() => /^Saved to/.test(document.querySelector("#status-text").textContent));
eq(await status(), "Saved to Audionaut Projects/Night Drive/Night Drive.json");
eq(await tree(), ["Audionaut Projects/Night Drive/Night Drive.json"]);
const id = (await readLatest("Night Drive")).projectId;
ok(id && (await readLatest("Night Drive")).format === "audionaut-workstation/3", "native project file");

// 2. a second Save keeps the first in versions/
await setProject({ bpm: 102 });
await p.$eval("#btn-save", (b) => b.click()); // it sits in the Project menu
await p.waitForFunction(() => /^Saved to/.test(document.querySelector("#status-text").textContent) && !document.querySelector("#btn-save").disabled);
await p.waitForTimeout(300);
let t = await tree();
eq(t.length, 2);
ok(/^Audionaut Projects\/Night Drive\/versions\/Night Drive \d{4}-\d\d-\d\d \d\d-\d\d-\d\d\.json$/.test(t[1]), t[1]);
eq((await readLatest("Night Drive")).bpm, 102);

// 3. a renamed project still saves into its own folder
await setProject({ projectName: "Night Drive (final)", bpm: 103 });
await p.$eval("#btn-save", (b) => b.click()); // it sits in the Project menu
await p.waitForTimeout(800);
eq(await status(), "Saved to Audionaut Projects/Night Drive/Night Drive.json");
eq((await tree()).length, 3);
eq((await readLatest("Night Drive")).projectName, "Night Drive (final)");

// 4. a different project with the same name gets its own folder
await p.evaluate(async () => {
  const { store } = await import("./daw/js/state.js");
  store.project.projectId = "another-project-id";
  store.project.projectName = "Night Drive";
});
await p.$eval("#btn-save", (b) => b.click()); // it sits in the Project menu
await p.waitForTimeout(800);
eq(await status(), "Saved to Audionaut Projects/Night Drive 2/Night Drive 2.json");

// 5. after a reload the folder is remembered; Load lists it and opens from it
await p.reload();
await p.waitForSelector("#btn-load", { state: "attached" });
await p.waitForTimeout(1500);
await p.$eval("#btn-load", (b) => b.click());
await p.waitForSelector("#modal-projects:not(.hidden) .project-folder-row");
const rows = await p.$$eval(".project-folder-row", (rs) => rs.map((r) => r.querySelector("strong").textContent + " | " + r.querySelector("small").textContent));
eq(rows.length, 2);
ok(rows.some((r) => /^Night Drive \| .* · 2 earlier versions$/.test(r)), rows.join("\n"));
ok(/2 projects in “Audionaut Projects”/.test(await p.textContent("#project-folder-status")), "folder status");
const row = p.locator(".project-folder-row", { hasText: "2 earlier versions" });
await p.$eval("#status-text", (s) => (s.textContent = ""));
await row.locator(":scope > button", { hasText: "Open" }).click();
await p.waitForFunction(() => /^Loaded/.test(document.querySelector("#status-text").textContent));
eq(await p.evaluate(async () => (await import("./daw/js/state.js")).store.project.bpm), 103);
ok(await p.evaluate(() => document.querySelector("#modal-projects").classList.contains("hidden")), "panel closes");

// 6. opening an earlier version and saving puts it back on top, the replaced latest into versions/
await p.$eval("#btn-load", (b) => b.click());
await p.waitForSelector("#modal-projects:not(.hidden) .project-folder-versions");
await p.locator(".project-folder-row", { hasText: "2 earlier versions" }).locator("summary").click();
await p.$eval("#status-text", (s) => (s.textContent = ""));
await p.locator(".project-folder-versions button").last().click(); // the oldest save
await p.waitForFunction(() => /^Loaded/.test(document.querySelector("#status-text").textContent));
eq(await p.evaluate(async () => (await import("./daw/js/state.js")).store.project.bpm), 101);
await p.$eval("#btn-save", (b) => b.click()); // it sits in the Project menu
await p.waitForTimeout(800);
eq(await status(), "Saved to Audionaut Projects/Night Drive/Night Drive.json");
eq((await readLatest("Night Drive")).bpm, 101);
eq((await tree()).filter((f) => f.startsWith("Audionaut Projects/Night Drive/versions/")).length, 3);

// 7. "Open another file…" still reaches the ordinary file picker
await p.$eval("#btn-load", (b) => b.click());
await p.waitForSelector("#modal-projects:not(.hidden)");
const [chooser] = await Promise.all([p.waitForEvent("filechooser"), p.click("#project-folder-other")]);
ok(chooser, "file picker opens");

eq(logs, [], "no page errors");
await b.close();
srv.close();
console.log(`PASS ${checks} projects-folder checks (${ED}): first save, versions, rename, name clash, reload + list, open version, other file`);
