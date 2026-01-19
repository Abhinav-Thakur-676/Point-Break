import React from "react";

import Home from "./pages/Home";
import Hotels from "./pages/Hotels";
import Vehicles from "./pages/Vehicles";
import Destinations from "./pages/Destinations";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/hotels" element={<Hotels />} />
        <Route path="/vehicles" element={<Vehicles />} />
        <Route path="/destinations" element={<Destinations />} />
      </Routes>
    </Router>
  );
}

export default App;
