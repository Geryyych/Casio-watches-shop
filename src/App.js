import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import "./App.css";
import Header from "./Header";
import Footer from "./Footer";
import HomePage from "./HomePage";
import CatalogPage from "./CatalogPage";
import StockPage from "./StockPage";
import SupportPage from "./SupportPage";

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const toggleMenu = () => setMenuOpen(prev => !prev);
  const closeMenu = () => setMenuOpen(false);

  return (
    <Router>
      <div className="site">
        <Header menuOpen={menuOpen} toggleMenu={toggleMenu} />
        <main className="main" onClick={closeMenu}>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/catalog" element={<CatalogPage />} />
            <Route path="/stock" element={<StockPage />} />
            <Route path="/support" element={<SupportPage />} />
            <Route path="*" element={<HomePage />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}

export default App;