import { useState, useRef } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { useWorkspace } from "../context/WorkspaceContext";

export function Navbar() {
  const [urlInput, setUrlInput] = useState("");
  const inputRef = useRef(null);
  const navigate = useNavigate();
  const { panels, addPanel } = useWorkspace();

  function handleSubmit(e) {
    e.preventDefault();
    const added = addPanel(urlInput);

    if (!added) {
      alert("Please enter a valid URL (e.g. wikipedia.org)");
      inputRef.current?.focus();
      return;
    }

    setUrlInput("");
    navigate("/");
  }

  return (
    <header className="navbar">
      <div className="nav-left">
        <h1>WebGrid</h1>
        <nav className="nav-links">
          <NavLink to="/" end className={({ isActive }) => (isActive ? "nav-link active" : "nav-link")}>
            Workspace
          </NavLink>
          <NavLink to="/presets" className={({ isActive }) => (isActive ? "nav-link active" : "nav-link")}>
            Presets
          </NavLink>
        </nav>
      </div>

      <form className="add-panel-form" onSubmit={handleSubmit}>
        <input
          ref={inputRef}
          type="text"
          className="url-input"
          placeholder="Paste URL (e.g. wikipedia.org or YouTube link)..."
          value={urlInput}
          onChange={(e) => setUrlInput(e.target.value)}
          required
        />
        <button type="submit">+ Add</button>
      </form>

      <span className="panel-count">
        {panels.length} {panels.length === 1 ? "Panel" : "Panels"}
      </span>
    </header>
  );
}
