import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import DynamicPage from "./pages/DynamicPage";
import Allpages from "./pages/AllPages";

console.log(Allpages);
function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
  <Route path="/pages/:slug" element={<DynamicPage />} />
  <Route path="/pages/all" element={<Allpages />} />

      
    
      </Routes>
    </Router>
  );
}

export default App;
