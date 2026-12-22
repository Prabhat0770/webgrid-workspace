import {
  createBrowserRouter,
  createRoutesFromElements,
  Route,
  RouterProvider,
} from "react-router-dom";
import { WorkspaceProvider } from "./context/WorkspaceContext";
import { Layout } from "./components/Layout";
import { WorkspacePage } from "./pages/WorkspacePage";
import { PresetsPage } from "./pages/PresetsPage";

const router = createBrowserRouter(
  createRoutesFromElements(
    <Route path="/" element={<Layout />}>
      <Route index element={<WorkspacePage />} />
      <Route path="presets" element={<PresetsPage />} />
    </Route>
  )
);

export default function App() {
  return (
    <WorkspaceProvider>
      <RouterProvider router={router} />
    </WorkspaceProvider>
  );
}
