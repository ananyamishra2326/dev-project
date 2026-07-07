import { Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import Language from "./pages/Language";
import Dashboard from "./pages/Dashboard";
import Document from "./pages/Document";
import Complaint from "./pages/Complaint";
import Schemes from "./pages/Schemes";
import Assistant from "./pages/Assistant";
import News from "./pages/News";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/language" element={<Language />} />
      <Route path="/dashboard" element={<Dashboard />} />
      <Route path="/document" element={<Document />} />
      <Route path="/complaint" element={<Complaint />} />
      <Route path="/schemes" element={<Schemes />} />
      <Route path="/assistant" element={<Assistant />} />
      <Route path="/news" element={<News />} />
    </Routes>
  );
}

export default App;