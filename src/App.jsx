import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import TerminalIntro from "./pages/TerminalIntro";
import WelcomePage from "./pages/WelcomePage";
import CakePage from "./pages/CakePage";
import MessagePage from "./pages/MessagePage";
import MemoriesPage from "./pages/MemoriesPage";

export default function App() {
  return (
    <div className="app-shell">
      <Router>
        <Routes>
          <Route path="/" element={<TerminalIntro />} />
          <Route path="/welcome" element={<WelcomePage />} />
          <Route path="/cake" element={<CakePage />} />
          <Route path="/message" element={<MessagePage />} />
          <Route path="/memories" element={<MemoriesPage />} />
        </Routes>
      </Router>
    </div>
  );
}
