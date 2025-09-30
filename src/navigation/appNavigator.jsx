// src/navigation/appNavigator.js
import React, { useEffect, useState, useCallback } from 'react';
import { BrowserRouter, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { getTheme, GlobalStyle } from './../utils/colors';
import Home from './../pages/Home';
import AddCar from './../pages/AddCar';
import EditCar from './../pages/EditCar';
import DetailCar from './../pages/DetailCar';
import Login from './../pages/Login';
import Signup from './../pages/Signup';
import { ThemeProvider } from 'styled-components';
import { ToastContainer } from 'react-toastify';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { logout } from './../services/carService';

// Vérifie si l'utilisateur est authentifié
const isAuthenticated = () => !!localStorage.getItem('access_token');

// Route protégée pour vérifier l'authentification
function ProtectedRoute({ children }) {
  return isAuthenticated() ? children : <Navigate to="/login" replace />;
}

export default function AppNavigator() {
  const [darkMode, setDarkMode] = useState(false);
  const [authFlag, setAuthFlag] = useState(isAuthenticated());
  const [loading, setLoading] = useState(true);
  const location = useLocation();  // Utilisation de useLocation pour obtenir la route actuelle

  // Chargement de la préférence du mode sombre
  useEffect(() => {
    const stored = localStorage.getItem('darkMode');
    setDarkMode(stored === 'true' || (stored === null && window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches));
  }, []);

  // Sauvegarde de la préférence du mode sombre
  useEffect(() => {
    localStorage.setItem('darkMode', darkMode);
  }, [darkMode]);

  // Rafraîchissement de l'état d'authentification
  const refreshAuth = useCallback(() => {
    setAuthFlag(isAuthenticated());
  }, []);

  useEffect(() => {
    setLoading(false);
  }, []);

  if (loading) return <div>Loading...</div>;

  const theme = getTheme(darkMode);

  // Vérifier si la route actuelle est "login" ou "signup"
  const isAuthPage = location.pathname === '/login' || location.pathname === '/signup';

  return (
    <ThemeProvider theme={theme}>
      <GlobalStyle />
      <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
        {/* Afficher la Navbar seulement si on n'est pas sur la page login/signup */}
        {!isAuthPage && <Navbar darkMode={darkMode} setDarkMode={setDarkMode} onAuthChange={refreshAuth} />}
        
        <main className="flex-grow-1 py-4" style={{ backgroundColor: theme.background }}>
          <Routes>
            <Route path="/login" element={<Login onAuthChange={refreshAuth} />} />
            <Route path="/signup" element={<Signup onAuthChange={refreshAuth} />} />
            <Route path="/" element={authFlag ? <Home onAuthChange={refreshAuth} /> : <Navigate to="/login" replace />} />
            <Route path="/add" element={<ProtectedRoute><AddCar /></ProtectedRoute>} />
            <Route path="/edit/:id" element={<ProtectedRoute><EditCar /></ProtectedRoute>} />
            <Route path="/detail/:id" element={<ProtectedRoute><DetailCar /></ProtectedRoute>} />
            <Route path="*" element={authFlag ? <Navigate to="/" replace /> : <Navigate to="/login" replace />} />
          </Routes>
        </main>
        
        {/* Afficher le Footer seulement si on n'est pas sur la page login/signup */}
        {!isAuthPage && <Footer />}
      </div>
      <ToastContainer position="top-right" autoClose={3000} />
    </ThemeProvider>
  );
}

