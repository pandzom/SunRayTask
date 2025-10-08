import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

// import screens
import Home from "./screens/home";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
      </Routes>
    </Router>
  );
}

export default App;