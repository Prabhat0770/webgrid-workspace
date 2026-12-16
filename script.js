const STORAGE_KEY = "webgrid_panels_v03";

const DEFAULT_PANELS = [
  { id: 1, title: "Wikipedia", url: "https://en.wikipedia.org/wiki/Main_Page" },
  { id: 2, title: "YouTube", url: "https://www.youtube.com/embed/ysqRj-l_v0w" },
  { id: 3, title: "Desmos", url: "https://www.desmos.com/calculator" }
];

// DOM elements
const workspace = document.getElementById("workspace");
const addPanelForm = document.getElementById("add-panel-form");
const urlInput = document.getElementById("url-input");
const panelCount = document.getElementById("panel-count");

// App state
let panels = loadPanels();
let maximizedId = null;

function loadPanels() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? JSON.parse(saved) : [...DEFAULT_PANELS];
  } catch {
    return [...DEFAULT_PANELS];
  }
}

function savePanels() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(panels));
}

function normalizeUrl(rawInput) {
  let trimmed = rawInput.trim();
  if (!trimmed) return null;

  // Agar user ne https:// nahi likha toh khud add karo
  if (!/^https?:\/\//i.test(trimmed)) {
    trimmed = "https://" + trimmed;
  }

  try {
    const parsed = new URL(trimmed);

    // Normal YouTube watch/short link ko embed link mein convert karo
    if (parsed.hostname.includes("youtube.com") && parsed.searchParams.get("v")) {
      const videoId = parsed.searchParams.get("v");
      return {
        title: "YouTube",
        url: `https://www.youtube.com/embed/${videoId}`
      };
    }

    if (parsed.hostname === "youtu.be" && parsed.pathname.length > 1) {
      const videoId = parsed.pathname.slice(1);
      return {
        title: "YouTube",
        url: `https://www.youtube.com/embed/${videoId}`
      };
    }

    const cleanTitle = parsed.hostname.replace(/^www\./, "");
    return {
      title: cleanTitle,
      url: parsed.href
    };
  } catch {
    return null;
  }
}

function renderPanels() {
  workspace.innerHTML = "";
  panelCount.textContent = `${panels.length} ${panels.length === 1 ? "Panel" : "Panels"}`;

  if (panels.length === 0) {
    const emptyDiv = document.createElement("div");
    emptyDiv.className = "empty-state";
    emptyDiv.innerHTML = "<p>No panels open.</p><p>Paste any embeddable URL above to start.</p>";
    workspace.appendChild(emptyDiv);
    return;
  }

  panels.forEach((panel) => {
    const isMax = panel.id === maximizedId;

    const section = document.createElement("section");
    section.className = isMax ? "panel maximized" : "panel";
    section.dataset.id = panel.id;

    // Panel top bar
    const header = document.createElement("div");
    header.className = "panel-header";

    const title = document.createElement("h2");
    title.textContent = panel.title;

    const actions = document.createElement("div");
    actions.className = "panel-actions";

    const maxBtn = document.createElement("button");
    maxBtn.type = "button";
    maxBtn.className = "panel-btn";
    maxBtn.dataset.action = "maximize";
    maxBtn.textContent = isMax ? "Restore" : "Maximize";

    const closeBtn = document.createElement("button");
    closeBtn.type = "button";
    closeBtn.className = "panel-btn close-btn";
    closeBtn.dataset.action = "close";
    closeBtn.textContent = "×";

    actions.append(maxBtn, closeBtn);
    header.append(title, actions);

    // Embedded website iframe
    const iframe = document.createElement("iframe");
    iframe.src = panel.url;
    iframe.title = panel.title;
    iframe.loading = "lazy";
    iframe.allowFullscreen = true;

    section.append(header, iframe);
    workspace.appendChild(section);
  });
}

// Add new panel
addPanelForm.addEventListener("submit", (e) => {
  e.preventDefault();

  const normalized = normalizeUrl(urlInput.value);
  if (!normalized) {
    alert("Please enter a valid URL (e.g. wikipedia.org)");
    return;
  }

  panels.push({
    id: Date.now(),
    title: normalized.title,
    url: normalized.url
  });

  savePanels();
  renderPanels();
  urlInput.value = "";
});

// Event Delegation for Maximize & Close buttons
workspace.addEventListener("click", (e) => {
  const btn = e.target.closest("button[data-action]");
  if (!btn) return;

  const panelEl = btn.closest(".panel");
  const panelId = Number(panelEl.dataset.id);
  const action = btn.dataset.action;

  if (action === "close") {
    panels = panels.filter((p) => p.id !== panelId);
    if (maximizedId === panelId) maximizedId = null;
    savePanels();
    renderPanels();
  }

  if (action === "maximize") {
    maximizedId = maximizedId === panelId ? null : panelId;
    renderPanels();
  }
});

// Initial render
renderPanels();
