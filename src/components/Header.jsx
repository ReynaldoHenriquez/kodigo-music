import React from 'react';
import { Link } from 'react-router-dom';
import '../styles/App.css';

const Header = () => {
  return (
    <header className="header">
      <nav className="nav-links">
        <Link to="/">Inicio</Link>
        <Link to="/search">Buscar</Link>
      </nav>
    </header>
  );
};

export default Header;