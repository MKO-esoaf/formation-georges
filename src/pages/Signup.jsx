//src/pages/signup.jsx
import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import axios from 'axios';
import { toast } from 'react-toastify';
import { useNavigate, Link } from 'react-router-dom';
import './Signup.css';

const API_BASE = import.meta.env.VITE_API_BASE_URL || 'http://127.0.0.1:8000/api';

export default function Signup({ onAuthChange }) {
  const navigate = useNavigate();
  const {
    register,
    handleSubmit,
    watch,
    formState: { errors, isSubmitting },
  } = useForm();
  const password = watch('password', '');

  const rules = {
    length: password.length >= 8,
    upper: /[A-Z]/.test(password),
    lower: /[a-z]/.test(password),
    digit: /\d/.test(password),
    special: /[!@#$%^&*(),.?":{}|<>]/.test(password),
  };
  const passedCount = Object.values(rules).filter(Boolean).length;
  const percent = Math.round((passedCount / Object.keys(rules).length) * 100);

  const onSubmit = async (data) => {
    try {
      // Crée un nouvel utilisateur
      const response = await axios.post(`${API_BASE}/users/`, {
        username: data.username,
        password: data.password,
      });

      if (response.status === 201) {
        toast.success('Inscription réussie ! Vous êtes maintenant connecté.');

        // Connexion automatique après inscription
        const loginResponse = await axios.post(`${API_BASE}/token/`, {
          username: data.username,
          password: data.password,
        });

        localStorage.setItem('access_token', loginResponse.data.access);
        localStorage.setItem('refresh_token', loginResponse.data.refresh);

        // Rafraîchissement de l'état d'authentification
        onAuthChange(); // Met à jour l'état dans AppNavigator.js
        navigate('/'); // Redirige vers la page d'accueil
      }
    } catch (error) {
      const errorMessage = error.response ? error.response.data : 'Échec de l\'inscription.';
      toast.error(errorMessage);
    }
  };

  return (
    <div className="signup-container">
      <div className="signup-form-wrapper">
        <div className="signup-header">
          <div className="logo">Parc Auto</div>
          <h1>Inscription</h1>
          <p>Veuillez entrer vos informations</p>
        </div>

        <form className="signup-form" onSubmit={handleSubmit(onSubmit)}>
          <div className="form-group">
            <label>Nom d’utilisateur</label>
            <input
              type="text"
              {...register('username', { required: 'Champ requis' })}
              disabled={isSubmitting}
              placeholder="Entrez votre nom d'utilisateur"
            />
            {errors.username && <small className="error-message">{errors.username.message}</small>}
          </div>

          <div className="form-group">
            <label>Mot de passe</label>
            <input
              type="password"
              {...register('password', {
                required: 'Champ requis',
                validate: value => {
                  if (value.length < 8) return 'Au moins 8 caractères';
                  if (!/[A-Z]/.test(value)) return 'Doit contenir une majuscule';
                  if (!/[a-z]/.test(value)) return 'Doit contenir une minuscule';
                  if (!/\d/.test(value)) return 'Doit contenir un chiffre';
                  if (!/[!@#$%^&*(),.?":{}|<>]/.test(value)) return 'Doit contenir un caractère spécial';
                  return true;
                },
              })}
              disabled={isSubmitting}
              placeholder="Entrez votre mot de passe"
            />
            <div className="password-strength-bar">
              <div className="strength-fill" style={{ width: `${percent}%` }} />
            </div>
            <ul className="password-rules">
              <li className={rules.length ? 'passed' : ''}>≥ 8 caractères</li>
              <li className={rules.upper ? 'passed' : ''}>Au moins une majuscule</li>
              <li className={rules.lower ? 'passed' : ''}>Au moins une minuscule</li>
              <li className={rules.digit ? 'passed' : ''}>Au moins un chiffre</li>
              <li className={rules.special ? 'passed' : ''}>Au moins un caractère spécial</li>
            </ul>
            {errors.password && <small className="error-message">{errors.password.message}</small>}
          </div>

          <div className="form-group">
            <label>Confirmez le mot de passe</label>
            <input
              type="password"
              {...register('passwordConfirm', {
                required: 'Champ requis',
                validate: value => value === password || 'Les mots de passe ne correspondent pas',
              })}
              disabled={isSubmitting}
            />
            {errors.passwordConfirm && (
              <small className="error-message">{errors.passwordConfirm.message}</small>
            )}
          </div>

          <button type="submit" className="signup-button" disabled={isSubmitting}>
            {isSubmitting ? "Inscription…" : "S'inscrire"}
          </button>

          <p className="signin-prompt">
            Déjà un compte ? <Link to="/login">Connexion</Link>
          </p>
        </form>
      </div>

      {/* Right side illustration/animation */}
      <div className="signup-illustration">
        <lottie-player src="/assets/signup-animation.json" background="transparent" speed="1" loop autoplay />

      </div>
    </div>
  );
}
