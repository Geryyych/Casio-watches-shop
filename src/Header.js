import React from "react";
import { NavLink } from "react-router-dom";
import "./App.css";

const Header = ({ menuOpen, toggleMenu }) => {
  return (
    <header className="site-header">
      <div className="wrap header-inner">
        <div className="logo">
          <img src="/images/logo.png" alt="casio logo" onError={(e)=>{e.target.style.display='none'}} />
          <span className="site-title">CASIO</span>
        </div>

        <nav className={`main-nav ${menuOpen ? "open" : ""}`}>
          <NavLink to="/" className="nav-link" end>Главная</NavLink>
          <NavLink to="/catalog" className="nav-link">Каталог</NavLink>
          <NavLink to="/stock" className="nav-link">Акции</NavLink>
          <NavLink to="/support" className="nav-link">Поддержка</NavLink>
        </nav>

        <div className="header-right">
          <div className="phone">+375 (29) 123-45-67</div>
          <button className={`burger ${menuOpen ? "opened" : ""}`} onClick={toggleMenu} aria-label="toggle menu">
            <span></span><span></span><span></span>
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;