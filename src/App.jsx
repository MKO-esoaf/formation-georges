// src/app.jsx
import React from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap-icons/font/bootstrap-icons.css';
import 'react-toastify/dist/ReactToastify.css'; 
import { BrowserRouter } from 'react-router-dom';
import AppNavigator from './navigation/appNavigator'; // Assurez-vous que c'est le bon chemin

export default function App() {
  return (
    <BrowserRouter>
      <AppNavigator />
    </BrowserRouter>
  );
}