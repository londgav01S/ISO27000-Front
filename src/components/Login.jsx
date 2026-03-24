import React, { useState } from 'react';
import { useNavigate } from './Router';
import { authService } from '../services/api';
import { useAuth } from '../context/AuthContext';
import ReCaptchaWidget from './ReCaptchaWidget';
import './Login.css';

const Login = ({ onSwitchToRegister }) => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [captchaVerified, setCaptchaVerified] = useState(false);
  const [captchaToken, setCaptchaToken] = useState('');
  const [captchaResetKey, setCaptchaResetKey] = useState(0);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!captchaVerified) {
      setError('Por favor, completa la verificación de seguridad');
      return;
    }

    if (!username || !password) {
      setError('Por favor, completa todos los campos');
      return;
    }

    setLoading(true);
    setError('');

    try {
      const response = await authService.login(username, password, captchaToken);

      // Backend returns AuthResponse as: { token, username, role }
      const userData = {
        username: response.username || response.user?.username || username,
        role: response.role || response.user?.role || 'ROLE_USER',
        id: response.id || response.user?.id || null,
      };

      login(userData, response.token);
      navigate('/dashboard');
    } catch (err) {
      if (err.status === 401) {
        setError('Usuario o contrasena invalidos');
      } else {
        setError(err.message || 'Error al iniciar sesion. Verifica tus credenciales.');
      }
      setCaptchaVerified(false);
      setCaptchaToken('');
      setCaptchaResetKey((prev) => prev + 1);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-container">
      <div className="login-shell">
        <aside className="login-brand-panel">
          <p className="login-kicker">Student Management System</p>
          <h1>Portal Institucional Seguro</h1>
          <p className="subtitle">Controles basados en ISO 27001/27002 para autenticacion, autorizacion y trazabilidad.</p>

          <div className="security-notice">
            <p className="notice-title">Controles de Seguridad Activos</p>
            <ul>
              <li>Autenticacion segura con JWT</li>
              <li>Validacion CAPTCHA</li>
              <li>Control de acceso basado en roles</li>
              <li>Registro de actividades y monitoreo</li>
            </ul>
          </div>
        </aside>

        <div className="login-card">
          <div className="login-header">
            <h2>Iniciar Sesion</h2>
            <p>Accede con tus credenciales institucionales</p>
          </div>

          <form onSubmit={handleSubmit} className="login-form">
            {error && <div className="alert alert-error">{error}</div>}

            <div className="form-group">
              <label htmlFor="username">Usuario</label>
              <input
                id="username"
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="Ingresa tu usuario"
                disabled={loading}
              />
            </div>

            <div className="form-group">
              <label htmlFor="password">Contrasena</label>
              <input
                id="password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Ingresa tu contrasena"
                disabled={loading}
              />
            </div>

            <ReCaptchaWidget
              onVerify={(isValid, token) => {
                setCaptchaVerified(isValid);
                setCaptchaToken(token || '');
              }}
              resetToken={captchaResetKey}
              compact
            />

            <button
              type="submit"
              className="btn btn-primary btn-block"
              disabled={!captchaVerified || loading}
            >
              {loading ? 'Verificando...' : 'Iniciar sesion'}
            </button>

            <div className="login-footer">
              <p>No tienes cuenta?</p>
              <button
                type="button"
                className="btn-link"
                onClick={onSwitchToRegister}
              >
                Registrate aqui
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Login;
