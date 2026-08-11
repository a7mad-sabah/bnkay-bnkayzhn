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
import Secti from "./pages/Secti";
import Chalaki from "./pages/Chalaki";
import Paiwandi from "./pages/Paiwandi";
import Ktebxana from "./pages/ktebxana";
import Amar from "./pages/Amar";
import Blawkrawa from "./pages/Blawkrawa";
import Photos from "./pages/Photos";
import Manuscripts from "./pages/Manuscripts";
import Books from "./pages/Books";
import Files from "./pages/Files";
import Paragraphs from "./pages/Paragraphs";
import Newspapers from "./pages/Newspapers";
import Letters from "./pages/Letters";
import Magazines from "./pages/Magazines";
import Journals from "./pages/Journals";
import AddData from "./pages/AddData";
import Details from "./pages/Details";
import ChalakiDetails from "./pages/ChalakiDetails";
import Serch from "./pages/Serch";
import FieldPage from "../src/pages/FieldPage";
import DetailsPage from "./pages/DetailsPage";
import EditData from "./pages/EditData";

const App = () => {
  return (
    <div className="font-myFont">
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
          <Route path="/Secti" element={<Secti />} />
          <Route path="/Chalaki" element={<Chalaki />} />
          <Route path="/Paiwandi" element={<Paiwandi />} />
          <Route path="/Ktebxana" element={<Ktebxana />} />
          <Route path="/Amar" element={<Amar />} />
          <Route path="/Blawkrawa" element={<Blawkrawa />} />
          <Route path="/Photos" element={<Photos />} />
          <Route path="/Manuscripts" element={<Manuscripts />} />
          <Route path="/Books" element={<Books />} />
          <Route path="/Files" element={<Files />} />
          <Route path="/Paragraphs" element={<Paragraphs />} />
          <Route path="/Newspapers" element={<Newspapers />} />
          <Route path="/EditData" element={<EditData />} />
          <Route path="/Letters" element={<Letters />} />
          <Route path="/Magazines" element={<Magazines />} />
          <Route path="/Journals" element={<Journals />} />
          <Route path="/AddData" element={<AddData />} />
          <Route path="/" element={<Serch />} />
          <Route path="/details/:type/:id" element={<Details />} />
          <Route path="/field/:field/:value" element={<FieldPage />} />
          <Route path="/DetailsPage/:type/:id" element={<DetailsPage />} />
          {/* <Route path="/chalaki" element={<Chalaki />} /> */}
          <Route path="/chalaki/:id" element={<ChalakiDetails />} />
          <Route path="*" element={<P404 />} />
        </Routes>
      </BrowserRouter>

      <Footer />
    </div>
  );
}

export default App











