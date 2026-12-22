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


/* 

Bilkul bhai, ab jab functions ka role clear hai, toh dekhte hain ki **top-to-bottom** browser jab `script.js` load karta hai toh execution ka order kya hota hai—aur har step par kaunsa function/logic kyun chalta hai.

---

### Top-to-Bottom Execution Flow (Step by Step)

#### Step 1: Constants aur DOM Pakadna (Page Load)

Sabse upar `STORAGE_KEY` aur `DEFAULT_PANELS` define hote hain, aur `document.getElementById()` se HTML ke 4 main elements (`workspace`, `addPanelForm`, `urlInput`, `panelCount`) select kiye jaate hain taaki baad mein UI update ho sake.

#### Step 2: `localStorage` Check Karke Initial State Banana

Yahan pehla real action hota hai:

```javascript
let panels = loadPanels();
let maximizedId = null;

```

* Sabse pehle `loadPanels()` chalta hai.
* Iske andar `localStorage.getItem(STORAGE_KEY)` check karta hai ki kya browser mein purani saved list padi hai.
* **Agar saved hai:** `JSON.parse(saved)` se string ko wapas array banata hai aur `panels` mein daal deta hai.
* **Agar nahi hai (pehli baar ya empty):** `[...DEFAULT_PANELS]` se default 3 panels ki copy return karta hai.


* Saath hi `maximizedId = null` set hota hai, matlab shuru mein koi panel maximized nahi hai.

#### Step 3: Pehli Baar Screen Draw Karna (`renderPanels()`)

File ke end mein `renderPanels()` call hota hai, jisse page khulte hi initial UI dikhti hai:

1. `workspace.innerHTML = ""` purana content saaf karta hai.
2. `panelCount.textContent` updated count dikhata hai (`3 Panels`, `1 Panel`, etc.).
3. Agar `panels.length === 0` hai, toh empty state message dikha kar yahin ruk jaata hai.
4. Warna `panels.forEach(...)` chalta hai:
* Check hota hai ki kya `panel.id === maximizedId` hai (`isMax`).
* `<section>` (`panel` ya `panel maximized`), header (`title` + `Maximize`/`Restore` + `×` buttons), aur `<iframe>` create hokar `#workspace` mein append hote hain.



#### Step 4: User Interactions Ka Intezaar (Event Listeners)

Ab script rukti nahi—browser do listeners ke through user actions sunta rehta hai:

* **Jab Form Submit Hota hai (`+ Add` ya Enter):**
1. `e.preventDefault()` page reload rokta hai.
2. `normalizeUrl(urlInput.value)` input ko trim karta hai, zaroorat ho toh `https://` jodta hai, `new URL()` se validate karta hai, aur normal YouTube links ko `/embed/...` format mein badalta hai. Agar invalid hai toh alert dekar ruk jaata hai.
3. Valid hone par `panels.push(...)` se naya panel object array mein add hota hai (`id: Date.now()`).
4. `savePanels()` naye `panels` array ko `JSON.stringify()` karke `localStorage` mein save karta hai.
5. `renderPanels()` nayi list ke hisaab se UI dobara draw karta hai, aur `urlInput.value = ""` input box clear kar deta hai.


* **Jab Panel Ke Andar Click Hota hai (`Maximize` / `Restore` ya `×` Close):**
1. Event delegation se `workspace` par click pakda jaata hai (`e.target.closest("button[data-action]")`).
2. Parent `.panel` se `panelId` aur button se `action` (`"close"` ya `"maximize"`) nikaala jaata hai.
3. **Agar `"close"` hai:** `panels.filter(...)` us `panelId` wale panel ko array se hataata hai (agar wahi maximized tha toh `maximizedId = null`), `savePanels()` `localStorage` update karta hai, aur `renderPanels()` screen refresh karta hai.
4. **Agar `"maximize"` hai:** `maximizedId` toggle hota hai (`panelId` ↔ `null`), aur `renderPanels()` dobara chal kar us panel ko `.maximized` class deta/hatata hai.



---

*(Ek chhota sa point: aapke code mein `localStorage` ke liye `savePanels()` ke alawa koi separate `checkLocalStorage()` function nahi hai—`loadPanels()` hi wahi kaam karta hai jab page pehli baar open ya refresh hota hai.)*

Kya ab ye top-to-bottom execution order bilkul saaf lag raha hai? Agar haan, toh aap is `feat/v0.3-js-dynamic-workspace` branch ka code browser mein test karke aage ka step le sakte hain.

*/