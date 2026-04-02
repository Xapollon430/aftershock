import { Navigate, Route, Routes } from "react-router-dom";
import AlertsPage from "./pages/AlertsPage";
import DataRoomPage from "./pages/DataRoomPage";
import GlobalSignalPage from "./pages/GlobalSignalPage";
import LandingPage from "./pages/LandingPage";
import TerminalLayout from "./components/TerminalLayout";

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<LandingPage />} />
      <Route path="/app" element={<TerminalLayout />}>
        <Route index element={<Navigate to="global-signal" replace />} />
        <Route path="global-signal" element={<GlobalSignalPage />} />
        <Route path="data-room" element={<DataRoomPage />} />
        <Route path="alerts" element={<AlertsPage />} />
      </Route>
    </Routes>
  );
}
