import { BrowserRouter, Routes, Route } from "react-router-dom";
import Releases from "./pages/Releases";
import Release from "./pages/Release";
import "./App.css";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Releases />} />
        <Route path="/new" element={<Release />} />
        <Route path="/release/:id" element={<Release />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;