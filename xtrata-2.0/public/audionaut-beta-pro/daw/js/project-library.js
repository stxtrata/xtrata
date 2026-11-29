import { subscribeSaveStatus, listSavedProjects, restoreSavedProject, autosave, pinSavedVersion, deleteSavedProject } from "./persistence.js";
import { store } from "./state.js";
import { FOLDER_NAME, folderStatus, chooseFolder, reconnectFolder, listProjects, linkProject } from "./project-folder.js";

const when = (ms) => new Date(ms).toLocaleString(undefined, { dateStyle: "medium", timeStyle: "short" });

export function initProjectLibrary({ confirmReplace = () => true, openFile = null, openOther = () => {}, download = () => {} } = {}) {
  const $ = selector => document.querySelector(selector);
  const modal = $("#modal-projects");
  const list = $("#project-library-list");
  subscribeSaveStatus(status => {
    const label = $("#save-state");
    label.dataset.state = status.state;
    label.textContent = status.conflict ? 'Conflict copy preserved' : ({ saved: "Saved in browser", dirty: "Changes pending", saving: "Saving…", error: "Save failed", disabled: "Autosave off" })[status.state] || "Changes pending";
    label.title = status.message || label.textContent;
  });
  const render = async () => {
    list.textContent = "Loading saved projects…";
    try {
      const saved = await listSavedProjects();
      list.replaceChildren();
      if (!saved.length) { list.textContent = "No saved projects yet. Your edits will appear here after autosave."; return; }
      for (const record of saved) {
        const row = document.createElement("div"); row.className = "project-recovery-row";
        const description = document.createElement("div");
        const name = document.createElement("strong"); name.textContent = record.projectName || "Untitled project";
        const date = document.createElement("small"); date.textContent = `${new Date(record.updatedAt).toLocaleString()} · ${record.pinned ? 'Pinned: '+(record.name||'Named version') : record.isLatest ? "Latest save" : "Recovery version"}${record.conflictOf?' · Preserved conflicting session':''}`;
        description.append(name, date);
        const open = document.createElement("button"); open.textContent = record.isLatest ? "Open" : "Recover";
        open.addEventListener("click", async () => {
          if (!confirmReplace()) return;
          open.disabled = true;
          try {
            await restoreSavedProject(record.id);
            modal.classList.add("hidden");
          } catch (error) {
            $("#projects-status").textContent = `Could not open that version: ${error.message}`;
            open.disabled = false;
          }
        });
        const pin=document.createElement('button');pin.textContent=record.pinned?'Unpin':'Name & pin';
        pin.addEventListener('click',async()=>{
          const name=record.pinned?record.name:prompt('Name this version:',record.name||'Approved mix');if(name===null)return;
          try{await pinSavedVersion(record.id,name,!record.pinned);await render();}catch(error){$('#projects-status').textContent=error.message;}
        });
        row.append(description, open,pin);
        if(record.isLatest){const remove=document.createElement('button');remove.textContent='Delete saves';remove.addEventListener('click',async()=>{
          if(!confirm(`Delete every browser save of “${record.projectName}”, including pinned versions? Download a project file first to keep a separate backup.`))return;
          try{await deleteSavedProject(record.projectId);await render();}catch(error){$('#projects-status').textContent=error.message;}
        });row.append(remove);}
        list.append(row);
      }
    } catch (error) { list.textContent = `Saved projects are unavailable: ${error.message}`; }
  };
  // ---- the Audionaut Projects folder on this computer (project-folder.js)
  const folderList = $("#project-folder-list"), folderStatusText = $("#project-folder-status"), filter = $("#project-folder-filter");
  let folderProjects = [];
  const openFromFolder = async (entry, item, button) => {
    if (!openFile || !confirmReplace()) return;
    button.disabled = true;
    try {
      const file = await item.handle.getFile();
      if (await openFile(file)) {
        if (entry.folder) await linkProject(store.project.projectId, entry.folder); // Save goes back here
        modal.classList.add("hidden");
      }
    } catch (error) {
      folderStatusText.textContent = `Could not open ${item.name}: ${error.message}`;
    } finally { button.disabled = false; }
  };
  const paintFolder = () => {
    const q = filter.value.trim().toLowerCase();
    const shown = folderProjects.filter(p => !q || p.name.toLowerCase().includes(q));
    folderList.replaceChildren();
    for (const entry of shown) {
      const row = document.createElement("div"); row.className = "project-recovery-row project-folder-row";
      const description = document.createElement("div");
      const name = document.createElement("strong"); name.textContent = entry.name;
      const date = document.createElement("small");
      date.textContent = `${when(entry.modified)}${entry.versions.length ? ` · ${entry.versions.length} earlier version${entry.versions.length === 1 ? "" : "s"}` : ""}${entry.folder ? "" : " · loose file"}`;
      description.append(name, date);
      const open = document.createElement("button"); open.textContent = "Open";
      open.addEventListener("click", () => openFromFolder(entry, entry.latest, open));
      row.append(description, open);
      if (entry.versions.length) {
        const more = document.createElement("details"); more.className = "project-folder-versions";
        const summary = document.createElement("summary"); summary.textContent = "Versions";
        more.append(summary);
        for (const v of entry.versions) {
          const line = document.createElement("div");
          const label = document.createElement("span"); const at = new Date(v.time).toLocaleString(undefined, { dateStyle: "medium", timeStyle: "medium" });
          // versions the app saved are named "<Project> <date time>"; files gathered from elsewhere keep their own names
          label.textContent = v.stamped ? `Saved ${at}` : `${v.name.replace(/\.json$/i, "")} · ${at}`; label.title = v.name;
          const b = document.createElement("button"); b.textContent = "Open";
          b.addEventListener("click", () => openFromFolder(entry, v, b));
          line.append(label, b); more.append(line);
        }
        row.append(more);
      }
      folderList.append(row);
    }
    if (folderProjects.length && !shown.length) folderList.textContent = "No project matches that name.";
  };
  const renderFolder = async ({ reconnect = false } = {}) => {
    folderList.replaceChildren(); filter.hidden = true;
    let { handle, state } = await folderStatus();
    if (state === "prompt" && reconnect) { handle = await reconnectFolder().catch(() => null); state = handle ? "granted" : "prompt"; }
    $("#project-folder-choose").textContent = state === "none" || state === "unsupported" ? "Choose folder…" : "Change folder…";
    $("#project-folder-choose").hidden = state === "unsupported";
    if (state === "unsupported") { folderStatusText.textContent = "This browser can only download project files. In Chrome or Edge, Save keeps every project in an Audionaut Projects folder on your computer, listed here."; return; }
    if (state === "none") { folderStatusText.textContent = `Pick a folder for your projects. In Documents, click "New Folder", name it ${FOLDER_NAME}, then choose it. Every Save then goes into a folder per project, with earlier saves kept.`; return; }
    if (state === "prompt") {
      folderStatusText.textContent = `Allow the Audionaut to use “${handle.name}” again to see your projects.`;
      const allow = document.createElement("button"); allow.textContent = `Allow access to ${handle.name}`;
      allow.addEventListener("click", () => renderFolder({ reconnect: true }));
      folderList.append(allow); return;
    }
    folderStatusText.textContent = `Reading “${handle.name}”…`;
    try {
      folderProjects = await listProjects(handle);
      folderStatusText.textContent = folderProjects.length
        ? `${folderProjects.length} project${folderProjects.length === 1 ? "" : "s"} in “${handle.name}”. Save keeps each project in its own folder.`
        : `“${handle.name}” has no projects yet. Save puts each project in its own folder here.`;
      filter.hidden = folderProjects.length < 8;
      paintFolder();
    } catch (error) { folderStatusText.textContent = `Could not read “${handle.name}”: ${error.message}`; }
  };
  filter.addEventListener("input", paintFolder);
  $("#project-folder-choose").addEventListener("click", async () => {
    try { if (await chooseFolder()) await renderFolder(); }
    catch (error) { folderStatusText.textContent = `That folder can't be used: ${error.message} Make a new folder inside Documents instead.`; }
  });
  $("#project-folder-other").addEventListener("click", () => { modal.classList.add("hidden"); openOther(); });
  $("#project-folder-download").addEventListener("click", async () => {
    try { await download(); folderStatusText.textContent = "A copy was downloaded."; } catch (error) { folderStatusText.textContent = `Download failed: ${error.message}`; }
  });
  const openPanel = async () => {
    modal.classList.remove("hidden");
    $("#projects-status").textContent = "Rolling recovery keeps 12 recent projects and 5 versions each. Named/pinned versions and conflict copies are preserved until you explicitly unpin or delete them. Download project files for independent backups.";
    await Promise.all([renderFolder({ reconnect: true }), render()]);
  };
  $("#btn-projects").addEventListener("click", openPanel);
  document.addEventListener("audionaut:open-projects", openPanel);
  $("#projects-save").addEventListener("click", async () => {
    const button = $("#projects-save"); button.disabled = true;
    try { await autosave({ force: true }); await render(); }
    catch (error) { $("#projects-status").textContent = `Save failed: ${error.message}`; }
    finally { button.disabled = false; }
  });
  $("#projects-close").addEventListener("click", () => modal.classList.add("hidden"));
  const named=document.createElement('button');named.id='projects-pin';named.textContent='Save named version';
  named.addEventListener('click',async()=>{const name=prompt('Version name:','Approved mix');if(!name)return;named.disabled=true;
    try{await autosave({force:true,pin:true,name});await render();}catch(error){$('#projects-status').textContent=error.message;}finally{named.disabled=false;}
  });$('#projects-save').after(named);
}
