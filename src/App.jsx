import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import Tools from "./pages/Tools";
import AddTool from "./pages/AddTool";
import Admin from "./pages/Admin";


function App() {
  return (
    <BrowserRouter>
      <Routes>

        <Route path="/" element={<Home />} />

        <Route path="/tools" element={<Tools />} />

        <Route path="/add" element={<AddTool />} />

        <Route path="/admin" element={<Admin />} />

      </Routes>
    </BrowserRouter>
  );
}

export default App;