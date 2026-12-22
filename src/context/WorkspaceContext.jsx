import { createContext, useContext, useState, useEffect } from "react";
import { normalizeUrl } from "../utils/normalizeUrl";

const STORAGE_KEY = "webgrid_panels_v04";

const DEFAULT_PANELS = [
  { id: 1, title: "Wikipedia", url: "https://en.wikipedia.org/wiki/Main_Page" },
  { id: 2, title: "YouTube", url: "https://www.youtube.com/embed/ysqRj-l_v0w" },
  { id: 3, title: "Desmos", url: "https://www.desmos.com/calculator" },
];

const WorkspaceContext = createContext(null);

export function WorkspaceProvider({ children }) {
  // Lazy initializer: localStorage sirf first render pe read hoga
  const [panels, setPanels] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? JSON.parse(saved) : DEFAULT_PANELS;
    } catch {
      return DEFAULT_PANELS;
    }
  });

  const [maximizedId, setMaximizedId] = useState(null);

  // Jab bhi panels array change ho, localStorage auto-sync ho jayega
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(panels));
  }, [panels]);

  function addPanel(rawUrl, customTitle = null) {
    const normalized = normalizeUrl(rawUrl);
    if (!normalized) return false;

    const newPanel = {
      id: Date.now(),
      title: customTitle || normalized.title,
      url: normalized.url,
    };

    setPanels((prev) => [...prev, newPanel]);
    return true;
  }

  function closePanel(id) {
    setPanels((prev) => prev.filter((panel) => panel.id !== id));
    if (maximizedId === id) setMaximizedId(null);
  }

  function toggleMaximize(id) {
    setMaximizedId((prev) => (prev === id ? null : id));
  }

  return (
    <WorkspaceContext.Provider
      value={{ panels, maximizedId, addPanel, closePanel, toggleMaximize }}
    >
      {children}
    </WorkspaceContext.Provider>
  );
}

export function useWorkspace() {
  const ctx = useContext(WorkspaceContext);
  if (!ctx) {
    throw new Error("useWorkspace must be used inside WorkspaceProvider");
  }
  return ctx;
}
