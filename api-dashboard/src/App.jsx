import { BrowserRouter, Routes, Route } from "react-router-dom";
import LogsPage from "./pages/LogsPage";
import AlertsPage from "./pages/AlertsPage";
import MetricsPage from "./pages/MetricsPage";
import Navbar from "./components/Navbar";

function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <div className="p-6">
        <Routes>
          <Route path="/" element={<LogsPage />} />
          <Route path="/alerts" element={<AlertsPage />} />
          <Route path="/metrics" element={<MetricsPage />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;
