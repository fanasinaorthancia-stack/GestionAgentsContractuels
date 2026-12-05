
import { useState } from 'react';
import './Login.css';

const BASE_URL = import.meta.env.VITE_API_URL ?? 'http://localhost:3000';
const API_URL = `${BASE_URL}/auth/login`;
const REGISTER_API_URL = `${BASE_URL}/auth/register`;

function Login({ onLogin }) {
  const [email, setEmail] = useState('');
  const [motDePasse, setMotDePasse] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [emailReady, setEmailReady] = useState(false);
  const [passwordReady, setPasswordReady] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const [page, setPage] = useState('login');
  const [forgotMessage, setForgotMessage] = useState('');

  const [nom, setNom] = useState('');
  const [prenom, setPrenom] = useState('');
  const [registerEmail, setRegisterEmail] = useState('');
  const [registerPassword, setRegisterPassword] = useState('');
  const [registerMessage, setRegisterMessage] = useState('');
  const [registerMessageType, setRegisterMessageType] = useState('');
  const [registerLoading, setRegisterLoading] = useState(false);

  // Connexion : code existant conservé
  async function handleSubmit(e) {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const response = await fetch(API_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          email,
          mot_de_passe: motDePasse,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          Array.isArray(data.message)
            ? data.message.join(', ')
            : data.message || 'Email ou mot de passe incorrect.',
        );
      }

      onLogin(data);
    } catch (err) {
      setError(
        err.message || 'Erreur de connexion au serveur.',
      );
    } finally {
      setLoading(false);
    }
  }

  // Création de compte
  async function handleRegister(e) {
    e.preventDefault();

    setRegisterMessage('');
    setRegisterMessageType('');
    setRegisterLoading(true);

    try {
      const response = await fetch(REGISTER_API_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          nom,
          prenom,
          email: registerEmail,
          mot_de_passe: registerPassword,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          Array.isArray(data.message)
            ? data.message.join(', ')
            : data.message || 'Erreur lors de la création du compte.',
        );
      }

      setRegisterMessage(
        'Votre compte a été créé. Veuillez contacter l’administrateur pour son activation avant de vous connecter.',
      );
      setRegisterMessageType('success');

      setNom('');
      setPrenom('');
      setRegisterEmail('');
      setRegisterPassword('');

    } catch (err) {
      setRegisterMessage(
        err.message || 'Erreur de connexion au serveur.',
      );
      setRegisterMessageType('error');
    } finally {
      setRegisterLoading(false);
    }
  }

  function afficherConnexion() {
    setPage('login');
    setError('');
    setForgotMessage('');
    setRegisterMessage('');
  }

  function afficherInscription() {
    setPage('register');
    setError('');
    setForgotMessage('');
    setRegisterMessage('');
  }

  function afficherMotDePasseOublie() {
    setPage('forgot');
    setError('');
    setForgotMessage(
      'Pour réinitialiser votre mot de passe, veuillez contacter l’administrateur de l’application.',
    );
  }

  return (
    <div className="login-page">
      <div className="login-card">

        <div className="login-logo">CISCO</div>

        {page === 'login' && (
          <>
            <h1>Bienvenue</h1>
            <p>Connectez-vous à votre espace de gestion</p>

            {error && (
              <div className="login-error">
                {error}
              </div>
            )}

            <form onSubmit={handleSubmit} autoComplete="off">

              <label>Adresse email</label>

              <input
                type="email"
                name="cisco_login_email"
                autoComplete="off"
                autoCorrect="off"
                spellCheck={false}
                readOnly={!emailReady}
                value={email}
                onFocus={() => setEmailReady(true)}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Votre adresse email"
                required
              />

              <label>Mot de passe</label>

              <div className="login-password">

                <input
                  type={showPassword ? 'text' : 'password'}
                  name="cisco_login_password"
                  autoComplete="new-password"
                  readOnly={!passwordReady}
                  value={motDePasse}
                  onFocus={() => setPasswordReady(true)}
                  onChange={(e) => setMotDePasse(e.target.value)}
                  placeholder="Votre mot de passe"
                  required
                />

                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  title={showPassword ? 'Masquer' : 'Afficher'}
                  aria-label={
                    showPassword
                      ? 'Masquer le mot de passe'
                      : 'Afficher le mot de passe'
                  }
                >
                  {showPassword ? (
                    <svg
                      viewBox="0 0 24 24"
                      width="21"
                      height="21"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7Z" />
                      <circle cx="12" cy="12" r="3" />
                    </svg>
                  ) : (
                    <svg
                      viewBox="0 0 24 24"
                      width="21"
                      height="21"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M3 3l18 18" />
                      <path d="M10.6 10.6a2 2 0 0 0 2.8 2.8" />
                      <path d="M9.9 5.2A11 11 0 0 1 12 5c7 0 10 7 10 7a15 15 0 0 1-2.2 3.1" />
                      <path d="M6.6 6.6C3.5 8.4 2 12 2 12s3 7 10 7a10 10 0 0 0 4.5-1" />
                    </svg>
                  )}
                </button>

              </div>

              <button
                type="submit"
                className="login-submit"
                disabled={loading}
              >
                {loading ? 'Connexion...' : 'Se connecter'}
              </button>

            </form>

            <div className="login-links">
              <button
                type="button"
                onClick={afficherMotDePasseOublie}
              >
                Mot de passe oublié ?
              </button>

              <button
                type="button"
                onClick={afficherInscription}
              >
                Créer un compte
              </button>
            </div>
          </>
        )}

        {page === 'register' && (
          <>
            <h1>Créer un compte</h1>
            <p>Remplissez les informations suivantes</p>

            <form
              className="register-form"
              onSubmit={handleRegister}
              autoComplete="new-password"
            >
              <label>Nom</label>
              <input
                type="text"
                value={nom}
                onChange={(e) => setNom(e.target.value)}
                placeholder="Votre nom"
                required
              />

              <label>Prénom</label>
              <input
                type="text"
                value={prenom}
                onChange={(e) => setPrenom(e.target.value)}
                placeholder="Votre prénom"
                required
              />

              <label>Adresse email</label>
             <input
  type="email"
  name="nouveau_compte_email"
  autoComplete="new-password"
  value={registerEmail}
  onChange={(e) => setRegisterEmail(e.target.value)}
  placeholder="Votre adresse email"
  required
/>

              <label>Mot de passe</label>
              <input
  type="password"
  name="nouveau_compte_mot_de_passe"
  autoComplete="new-password"
  value={registerPassword}
  onChange={(e) => setRegisterPassword(e.target.value)}
  placeholder="8 caractères minimum"
  minLength={8}
  required
/>

              {registerMessage && (
                <div className={`register-message ${registerMessageType}`}>
                  {registerMessage}
                </div>
              )}

              <button
                type="submit"
                className="login-submit"
                disabled={registerLoading}
              >
                {registerLoading
                  ? 'Création en cours...'
                  : 'Créer mon compte'}
              </button>
            </form>

            <button
              type="button"
              className="register-back"
              onClick={afficherConnexion}
            >
              Retour à la connexion
            </button>
          </>
        )}

        {page === 'forgot' && (
          <>
            <h1>Mot de passe oublié</h1>
            <p>Réinitialisation du mot de passe</p>

            <div className="register-message info">
              {forgotMessage}
            </div>

            <button
              type="button"
              className="login-submit"
              onClick={afficherConnexion}
            >
              Retour à la connexion
            </button>
          </>
        )}

        <div className="login-footer">
          Gestion des agents contractuels — CISCO Vohibato
        </div>

      </div>
    </div>
  );
}

export default Login;
