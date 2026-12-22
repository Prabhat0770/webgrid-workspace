import { Link } from "react-router-dom";

export function EmptyState() {
  return (
    <div className="empty-state">
      <p>No panels open.</p>
      <p>
        Paste any embeddable URL above or pick from{" "}
        <Link to="/presets" className="inline-link">
          Quick Presets
        </Link>
        .
      </p>
    </div>
  );
}
