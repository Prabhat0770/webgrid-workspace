import { useWorkspace } from "../context/WorkspaceContext";

export function PanelCard({ panel }) {
  const { maximizedId, closePanel, toggleMaximize } = useWorkspace();
  const isMax = maximizedId === panel.id;

  return (
    <section className={isMax ? "panel maximized" : "panel"}>
      <div className="panel-header">
        <h2>{panel.title}</h2>
        <div className="panel-actions">
          <button
            type="button"
            className="panel-btn"
            onClick={() => toggleMaximize(panel.id)}
          >
            {isMax ? "Restore" : "Maximize"}
          </button>
          <button
            type="button"
            className="panel-btn close-btn"
            onClick={() => closePanel(panel.id)}
          >
            ×
          </button>
        </div>
      </div>

      <iframe
        src={panel.url}
        title={panel.title}
        loading="lazy"
        allowFullScreen
      />
    </section>
  );
}
