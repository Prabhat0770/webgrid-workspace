import { useWorkspace } from "../context/WorkspaceContext";
import { PanelCard } from "../components/PanelCard";
import { EmptyState } from "../components/EmptyState";

export function WorkspacePage() {
  const { panels } = useWorkspace();

  return (
    <main className="workspace">
      {panels.length === 0 ? (
        <EmptyState />
      ) : (
        panels.map((panel) => <PanelCard key={panel.id} panel={panel} />)
      )}
    </main>
  );
}
