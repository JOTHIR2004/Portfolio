import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "./components/Home.jsx";
import About from "./components/About.jsx";
import Skills from "./components/Skills.jsx";
import Projects from "./components/Projects.jsx";
import Contact from "./components/Contact.jsx";
import Footer from "./components/Footer.jsx";
import Starfield from "./components/Starfield.jsx";



function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route
          path="/"
          element={
            <div className="flex flex-col justify-center rounded-b-2xl">
              <Starfield />
              <Home />

              <div id="about">
                <About />
              </div>

              <div id="skills">
                <Skills />
              </div>

              <div id="projects">
                <Projects />
              </div>

              <div id="contact">
                <Contact />
              </div>

              <Footer />
            </div>
          }
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
