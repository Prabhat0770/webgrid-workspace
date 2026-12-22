# WebGrid Workspace

A multi-panel, split-screen browser workspace built with **React, Vite, Context API, and React Router** that lets you view and manage multiple embeddable web applications side by side in a single tab.

---

## Features (v0.4)

- **Dynamic Split-Screen Grid:** Add, close, and manage multiple live website panels in a responsive CSS Grid layout.
- **Smart URL Normalizer:** Automatically prepends `https://` to bare domains (e.g. `wikipedia.org`) and converts standard YouTube links (`watch?v=...`, `youtu.be/...`) into embeddable `/embed/...` URLs.
- **Focus Mode (Maximize / Restore):** Expand any panel to full viewport size without losing other open panels.
- **Quick Presets (`/presets`):** Dedicated route with 1-click embeddable tools (Wikipedia, Desmos, Excalidraw, MDN, OpenStreetMap, YouTube).
- **Persistent State (`localStorage`):** Open panels automatically sync to `localStorage` and restore across page reloads.

---

## Tech Stack

- **Frontend:** React 19, Vite
- **Routing:** React Router DOM (`createBrowserRouter`, `Outlet`, `NavLink`)
- **State Management:** React Context API (`useState`, `useEffect`, `useRef`, `useContext`)
- **Styling:** Custom CSS with `:root` design tokens, Flexbox, and CSS Grid

---

## Project Structure

```text
webgrid-workspace/
├── index.html
├── package.json
└── src/
    ├── main.jsx
    ├── App.jsx
    ├── index.css
    ├── context/
    │   └── WorkspaceContext.jsx
    ├── components/
    │   ├── Layout.jsx
    │   ├── Navbar.jsx
    │   ├── PanelCard.jsx
    │   └── EmptyState.jsx
    ├── pages/
    │   ├── WorkspacePage.jsx
    │   └── PresetsPage.jsx
    └── utils/
        └── normalizeUrl.js
```

---

## Run Locally

```bash
# Clone the repository
git clone [https://github.com/Prabhat0770/webgrid-workspace.git](https://github.com/Prabhat0770/webgrid-workspace.git)
cd webgrid-workspace

# Install dependencies
npm install

# Start the development server
npm run dev
```

---

## Version History & Roadmap

- **v0.1** — Semantic HTML static multi-iframe layout
- **v0.2** — Dark-mode CSS Grid & responsive split-screen layout
- **v0.3** — Vanilla JavaScript dynamic state, event delegation, URL normalizer, and `localStorage`
- **v0.4** — Migrated to React + Vite SPA with Context API and React Router
- **v0.5 (Planned)** — Node.js/Express backend for server-side `X-Frame-Options` / CSP header inspection and cloud workspace sync
