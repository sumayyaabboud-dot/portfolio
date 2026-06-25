import React from "react";
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Objective from './components/objective';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Contact from './components/Contact';


function App() {
return(

  <div className="bg-gray-50 text-gray-800 min-h-screen font-sans">
<Navbar/>
<main>
    <Hero/>
    <About/>
    <Objective/>
    <Skills/>
    <Projects/>
    <Contact/>
</main>
<footer className="py-6 text-center text-sm text=gray-550 border-t">
  {new Date().getFullYear()}
</footer>
  </div>
);
}
export default App;