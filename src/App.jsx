// APP file 
import React from 'react'
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Bash from './pages/Bash';
import Darbara from './pages/Darbara';
import P404 from './pages/P404'
import Footer from './pages/Footer';
import Doc from './pages/Doc';
import Section from './pages/Section';
import Sectionn from "./pages/Sectionn";
import Sectionnn from "./pages/Sectionnn";

const App = () => {
  return (
    <div>
      <BrowserRouter>
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/bash" element={<Bash />} />
          <Route path="/Darbara" element={<Darbara />} />
          <Route path="/Doc" element={<Doc />} />
          <Route path="/Section" element={<Section />} />
          <Route path="/Sectionn" element={<Sectionn />} />
          <Route path="/Sectionnn" element={<Sectionnn />} />

          <Route path="*" element={<P404 />} />
        </Routes>
      </BrowserRouter>

      <Footer />
    </div>
  );
}

export default App











