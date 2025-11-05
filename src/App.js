// App.js
import { Routes, Route } from "react-router-dom";
import Header from "./components/header/Header";
import Home from "./pages/home/Home";
import Animations from "./pages/animation/Animations";
import Libraries from "./pages/bibliotec/Libraries";
import Components from "./pages/conmponent/Components";
import Motivation from "./pages/Motivation";
import useWow from "./components/hooks/useWow"; // проверьте путь!
import { useEffect } from "react";
import "animate.css/animate.min.css";
import "./index.css"; // Ваши стили после animate.css

function App() {
  return (
    <div className="App">
      <Header />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/animations" element={<Animations />} />
          <Route path="/libraries/*" element={<Libraries />} />
          <Route path="/components" element={<Components />} />
          <Route path="/motivation" element={<Motivation />} />
        </Routes>
      </main>
    </div>
  );
}

export default App;
