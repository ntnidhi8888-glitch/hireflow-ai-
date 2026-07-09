import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";

import Home from "./pages/Home";
import LoginPage from "./pages/LoginPage";
import Dashboard from "./pages/Dashboard";
import JobsPage from "./pages/JobsPage";
import ResumePage from "./pages/ResumePage";
import AutoApplyPage from "./pages/AutoApplyPage";

function App() {
  return (
    <BrowserRouter>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/jobs" element={<JobsPage />} />
        <Route path="/resume" element={<ResumePage />} />
        <Route path="/auto-apply" element={<AutoApplyPage />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;