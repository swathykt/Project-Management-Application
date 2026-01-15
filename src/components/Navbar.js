import React, { useContext } from 'react';
import { ProjectContext } from '../context/ProjectContext';
import './Navbar.css';

const Navbar = ({ onHomeClick }) => {
  const { toggleDarkMode, darkMode } = useContext(ProjectContext);

  return (
    <nav className="navbar navbar-expand-lg navbar-light bg-white fixed-top shadow-sm">
      <div className="container-fluid">
        <button
          className="navbar-brand fw-bold"
          onClick={onHomeClick}
          style={{ cursor: 'pointer', background: 'none', border: 'none', padding: 0 }}
        >
          Project Management System
        </button>
        <div className="navbar-nav ms-auto">
          <button
            className="btn btn-outline-secondary"
            onClick={toggleDarkMode}
            title={darkMode ? 'Switch to light mode' : 'Switch to dark mode'}
          >
            <i className={`bi ${darkMode ? 'bi-sun' : 'bi-moon'}`}></i>
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
