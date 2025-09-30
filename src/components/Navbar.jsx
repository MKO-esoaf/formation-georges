import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import logo from '../assets/logo.png'; // Assure-toi que l'image est correcte
import { logout } from '../services/carService'; // Assure-toi d'avoir cette fonction

export default function Navbar({ darkMode, setDarkMode }) {
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark">
      <div className="container-fluid">
        <Link to="/" className="navbar-brand">
          <img src={logo} alt="Logo Parc Auto" className="d-inline-block align-text-top" height="50" />
        </Link>

        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
          aria-controls="navbarNav"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav ms-auto">
            {/* Liens de navigation */}
            <li className="nav-item">
              <Link to="/" className="nav-link active" aria-current="page">Home</Link>
            </li>
            <li className="nav-item">
              <Link to="/add" className="nav-link">Ajouter une voiture</Link>
            </li>
            <li className="nav-item">
              <Link to="/edit" className="nav-link">Modifier</Link>
            </li>
            <li className="nav-item">
              <Link to="/detail" className="nav-link">Détails</Link>
            </li>

            {/* Menu déroulant */}
            <li className="nav-item dropdown">
              <a className="nav-link dropdown-toggle" href="#" id="navbarDropdown" role="button" data-bs-toggle="dropdown" aria-expanded="false">
                Plus
              </a>
              <ul className="dropdown-menu" aria-labelledby="navbarDropdown">
                <li><Link to="/profile" className="dropdown-item">Profil</Link></li>
                <li><Link to="/settings" className="dropdown-item">Paramètres</Link></li>
              </ul>
            </li>

            {/* Dark Mode Toggle */}
            <li className="nav-item d-flex align-items-center">
              <div className="form-check form-switch">
                <input
                  className="form-check-input"
                  type="checkbox"
                  id="darkModeToggle"
                  checked={darkMode}
                  onChange={() => setDarkMode(!darkMode)}
                />
                <label className="form-check-label" htmlFor="darkModeToggle">
                  {darkMode ? 'Mode Clair' : 'Mode Sombre'}
                </label>
              </div>
            </li>

            {/* Logout Button */}
            <li className="nav-item">
              <button className="btn btn-outline-light" onClick={handleLogout}>
                Logout
              </button>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
}
