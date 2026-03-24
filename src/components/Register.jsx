import React, { useState } from 'react';
import { authService } from '../services/api';
import ReCaptchaWidget from './ReCaptchaWidget';
import './Register.css';

const Register = ({ onSwitchToLogin }) => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [captchaVerified, setCaptchaVerified] = useState(false);
  const [captchaToken, setCaptchaToken] = useState('');
  const [captchaResetKey, setCaptchaResetKey] = useState(0);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [loading, setLoading] = useState(false);
  const [passwordStrength, setPasswordStrength] = useState('');

  const validatePassword = (pwd) => {
    const requirements = {
      length: pwd.length >= 8,
      uppercase: /[A-Z]/.test(pwd),
      number: /\d/.test(pwd),
    };

    const passing = Object.values(requirements).filter(Boolean).length;

    if (passing === 0) return '';
    if (passing === 1) return 'Débil';
    if (passing === 2) return 'Media';
    return 'Fuerte';
  };

  const getPasswordRequirements = (pwd) => {
    return {
      length: pwd.length >= 8,
      uppercase: /[A-Z]/.test(pwd),
      number: /\d/.test(pwd),
    };
  };

  const handlePasswordChange = (e) => {
    const pwd = e.target.value;
    setPassword(pwd);
    setPasswordStrength(validatePassword(pwd));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!captchaVerified) {
      setError('Por favor, completa la verificación de seguridad');
      return;
    }

    if (!username || !password || !confirmPassword) {
      setError('Por favor, completa todos los campos');
      return;
    }

    if (password !== confirmPassword) {
      setError('Las contraseñas no coinciden');
      return;
    }

    const requirements = getPasswordRequirements(password);
    if (!requirements.length || !requirements.uppercase || !requirements.number) {
      setError('La contraseña debe tener mínimo 8 caracteres, una mayúscula y un número');
      return;
    }

    setLoading(true);
    setError('');
    setSuccess('');

    try {
      const response = await authService.register(username, password, captchaToken);
      setSuccess(`¡Cuenta creada exitosamente! Bienvenido ${response.username}. Ahora puedes iniciar sesión.`);
      
      // Limpiar formulario
      setUsername('');
      setPassword('');
      setConfirmPassword('');
      setCaptchaVerified(false);
      setCaptchaToken('');
      setCaptchaResetKey((prev) => prev + 1);
      setPasswordStrength('');

      // Redirigir a login después de 2 segundos
      setTimeout(() => {
        onSwitchToLogin();
      }, 2000);
    } catch (err) {
      setError(err.message || 'Error al registrarse. El usuario podría ya existir.');
      setCaptchaVerified(false);
      setCaptchaToken('');
      setCaptchaResetKey((prev) => prev + 1);
    } finally {
      setLoading(false);
    }
  };

  const requirements = getPasswordRequirements(password);

  return (
    <div className="register-container">
      <div className="register-card">
        <div className="register-header">
          <h1>🎓 Sistema de Gestión Académica</h1>
          <p className="subtitle">Universidad X - ISO 27001/27002</p>
        </div>

        <form onSubmit={handleSubmit} className="register-form">
          <h2>Crear Nueva Cuenta</h2>

          {error && <div className="alert alert-error">{error}</div>}
          {success && <div className="alert alert-success">{success}</div>}

          <div className="form-group">
            <label htmlFor="username">Usuario</label>
            <input
              id="username"
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="Elige un nombre de usuario único"
              disabled={loading}
            />
          </div>

          <div className="form-group">
            <label htmlFor="password">Contraseña</label>
            <input
              id="password"
              type="password"
              value={password}
              onChange={handlePasswordChange}
              placeholder="Crea una contraseña segura"
              disabled={loading}
            />
            {password && (
              <div className={`password-strength ${passwordStrength.toLowerCase()}`}>
                {passwordStrength && `Fortaleza: ${passwordStrength}`}
              </div>
            )}
          </div>

          <div className="password-requirements">
            <p className="requirements-title">Requisitos de contraseña:</p>
            <ul>
              <li className={requirements.length ? 'met' : ''}>
                {requirements.length ? '✓' : '✗'} Mínimo 8 caracteres
              </li>
              <li className={requirements.uppercase ? 'met' : ''}>
                {requirements.uppercase ? '✓' : '✗'} Al menos una mayúscula (A-Z)
              </li>
              <li className={requirements.number ? 'met' : ''}>
                {requirements.number ? '✓' : '✗'} Al menos un número (0-9)
              </li>
            </ul>
          </div>

          <div className="form-group">
            <label htmlFor="confirmPassword">Confirmar Contraseña</label>
            <input
              id="confirmPassword"
              type="password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              placeholder="Confirma tu contraseña"
              disabled={loading}
            />
            {confirmPassword && password !== confirmPassword && (
              <p className="mismatch-warning">⚠️ Las contraseñas no coinciden</p>
            )}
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
            disabled={!captchaVerified || loading || !requirements.length || !requirements.uppercase || !requirements.number}
          >
            {loading ? 'Registrando...' : 'Crear Cuenta'}
          </button>

          <div className="register-footer">
            <p>¿Ya tienes cuenta?</p>
            <button 
              type="button" 
              className="btn-link"
              onClick={onSwitchToLogin}
            >
              Inicia sesión aquí
            </button>
          </div>
        </form>

        <div className="security-notice">
          <p className="notice-title">🔐 Politica de Contraseñas Seguras:</p>
          <ul>
            <li>Mínimo 8 caracteres</li>
            <li>Una letra mayúscula requerida</li>
            <li>Un número requerido</li>
            <li>Validación en la creación de cuenta</li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default Register;
