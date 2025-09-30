// src/pages/Login.jsx
import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { login } from '../services/carService'; // Assuming this is your actual login service
import { toast } from 'react-toastify';
import { useNavigate, Link } from 'react-router-dom';
import './Login.css';

export default function Login({ onAuthChange }) {
  const navigate = useNavigate();
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm();

  const [rememberMe, setRememberMe] = useState(false);

  const onSubmit = async (data) => {
    try {
      await login(data);
      toast.success('Connecté avec succès !');
      onAuthChange();
      navigate('/', { replace: true });
    } catch (error) {
      console.error("Login failed:", error);
      toast.error("Échec de la connexion. Vérifiez vos identifiants.");
    }
  };

  const handleSignInWithGoogle = () => {
    console.log('Google Sign-In Clicked');
    toast.info('Fonctionnalité de connexion Google non implémentée.');
  };

  return (
    <div className="login-container">
      <div className="login-form-wrapper">
        <div className="login-header">
          <div className="logo">welcome back</div>
          <h1>To your parc auto</h1>
          <p>Please enter your details</p>
        </div>

        <form className="login-form" onSubmit={handleSubmit(onSubmit)}>
          <div className="form-group">
            <label htmlFor="username">Nom d’utilisateur</label>
            <input
              type="text"
              id="username"
              {...register('username', { required: 'Champ requis' })}
              disabled={isSubmitting}
              placeholder="Entrez votre nom d'utilisateur"
            />
            {errors.username && <small className="error-message">{errors.username.message}</small>}
          </div>

          <div className="form-group">
            <label htmlFor="password">Mot de passe</label>
            <input
              type="password"
              id="password"
              {...register('password', { required: 'Champ requis' })}
              disabled={isSubmitting}
              placeholder="Entrez votre mot de passe"
            />
            {errors.password && <small className="error-message">{errors.password.message}</small>}
          </div>

          <div className="form-options">
            <label className="remember-me-checkbox">
              <input
                type="checkbox"
                checked={rememberMe}
                onChange={(e) => setRememberMe(e.target.checked)}
              />
              Remember for 30 days
            </label>
            <Link to="/forgot-password" className="forgot-password-link">
              Forgot password
            </Link>
          </div>

          <button type="submit" className="sign-in-button" disabled={isSubmitting}>
            {isSubmitting ? 'Connexion…' : 'Sign in'}
          </button>
        </form>

        <div className="divider">
          <span>OR</span>
        </div>

        <button
          className="sign-in-google-button"
          onClick={handleSignInWithGoogle}
          disabled={isSubmitting}
        >
          <img
            src="https://www.google.com/favicon.ico"
            alt="Google icon"
            className="google-icon"
          />
          Sign in with Google
        </button>

        <p className="signup-prompt">
          Don't have an account? <Link to="/signup">Sign up</Link>
        </p>
      </div>

      <div className="login-illustration">
       <lottie-player src="/assets/signup-animation.json" background="transparent" speed="1" loop autoplay />

      </div>
    </div>
  );
}
