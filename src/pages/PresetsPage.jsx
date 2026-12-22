import { useNavigate } from "react-router-dom";
import { useWorkspace } from "../context/WorkspaceContext";

const PRESET_SITES = [
  {
    title: "Wikipedia",
    category: "Reference",
    url: "https://en.wikipedia.org/wiki/Main_Page",
  },
  {
    title: "Desmos Calculator",
    category: "Math",
    url: "https://www.desmos.com/calculator",
  },
  {
    title: "Excalidraw",
    category: "Whiteboard",
    url: "https://excalidraw.com",
  },
  {
    title: "MDN Web Docs",
    category: "Dev Docs",
    url: "https://developer.mozilla.org/en-US/",
  },
  {
    title: "YouTube Study Lo-Fi",
    category: "Media",
    url: "https://www.youtube.com/embed/jfKfPfyJRdk",
  },
  {
    title: "OpenStreetMap",
    category: "Maps",
    url: "https://www.openstreetmap.org/export/embed.html",
  },
];

export function PresetsPage() {
  const { addPanel } = useWorkspace();
  const navigate = useNavigate();

  function handleAddPreset(site) {
    addPanel(site.url, site.title);
    navigate("/");
  }

  return (
    <main className="presets-page">
      <div className="presets-header">
        <h2>Quick Presets</h2>
        <p>Click any embeddable site to add it directly to your workspace.</p>
      </div>

      <div className="presets-grid">
        {PRESET_SITES.map((site) => (
          <div key={site.title} className="preset-card">
            <div>
              <span className="preset-badge">{site.category}</span>
              <h3>{site.title}</h3>
              <p className="preset-url">{site.url}</p>
            </div>
            <button
              type="button"
              className="preset-btn"
              onClick={() => handleAddPreset(site)}
            >
              + Add to Workspace
            </button>
          </div>
        ))}
      </div>
    </main>
  );
}
