import Navbar from "./component/Navbar";
import Home from "./component/home";
import About from "./component/About";
import Services from "./component/Services";
import Projects from "./component/Project";
import Contact from "./component/Contact";
import Footer from "./component/Footer";
import Gallery from "./component/Gallery";
import Team from "./component/Team";

import { BrowserRouter, Route, Routes } from "react-router-dom";

function App() {
  return (
    <BrowserRouter>
      <Navbar />

      {/* 🔥 ROUTES ONLY */}
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/services" element={<Services />} />
        <Route path="/project" element={<Projects />} />
        <Route path="/gallery" element={<Gallery />} />
        <Route path="/team" element={<Team />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
      
      {/* 🔥 FOOTER ALWAYS VISIBLE */}
      <Footer />
    </BrowserRouter>
  );
}

export default App;
