import React, { useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from './Router';
import { authService, userService } from '../services/api';
import './Dashboard.css';

const Dashboard = () => {
  const { user, logout, isAdmin } = useAuth();
  const navigate = useNavigate();
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [successMessage, setSuccessMessage] = useState('');
  const [deletingId, setDeletingId] = useState(null);
  const [logs, setLogs] = useState([]);
  const [logSummary, setLogSummary] = useState(null);
  const [loadingLogs, setLoadingLogs] = useState(false);
  const [activeTab, setActiveTab] = useState('dashboard');

  // Cargar lista de usuarios
  useEffect(() => {
    loadUsers();
    if (isAdmin) {
      loadLogs();
    }
  }, [isAdmin]);

  const loadUsers = async () => {
    try {
      setLoading(true);
      const data = await userService.listUsers();
      setUsers(data);
      setError('');
    } catch (err) {
      setError('Error al cargar usuarios: ' + err.message);
      setUsers([]);
    } finally {
      setLoading(false);
    }
  };

  const loadLogs = async () => {
    try {
      setLoadingLogs(true);
      const analysis = await userService.getLogAnalysis(200);
      setLogSummary(analysis.summary || null);
      setLogs(analysis.events || []);
    } catch (err) {
      setError('Error al cargar logs analiticos: ' + err.message);
      setLogs([]);
      setLogSummary(null);
    } finally {
      setLoadingLogs(false);
    }
  };

  const handleDeleteUser = async (userId, username) => {
    if (!window.confirm(`¿Estás seguro de que deseas eliminar el usuario "${username}"? Esta acción no se puede deshacer.`)) {
      return;
    }

    const adminPassword = window.prompt('Re-autenticación requerida (step-up): ingresa tu contraseña de administrador para continuar.');
    if (!adminPassword) {
      return;
    }

    try {
      setDeletingId(userId);

      const stepUp = await authService.stepUpAuthenticate(adminPassword);
      await userService.deleteUser(userId, stepUp.token);

      setSuccessMessage(`Usuario "${username}" eliminado exitosamente`);
      loadUsers();
      setTimeout(() => setSuccessMessage(''), 3000);
    } catch (err) {
      setError('Error al eliminar usuario (step-up): ' + err.message);
    } finally {
      setDeletingId(null);
    }
  };

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <div className="dashboard-container">
      {/* Navbar */}
      <nav className="navbar">
        <div className="navbar-brand">
          <h1>🎓 Dashboard - Sistema de Gestión Académica</h1>
        </div>
        <div className="navbar-user">
          <span className="user-info">
            👤 {user?.username} 
            {isAdmin && <span className="admin-badge">👮 ADMIN</span>}
          </span>
          <button onClick={handleLogout} className="btn-logout">
            Cerrar Sesión
          </button>
        </div>
      </nav>

      {/* Contenido Principal */}
      <div className="dashboard-content">
        {/* Tabs */}
        {isAdmin && (
          <div className="tabs">
            <button 
              className={`tab-btn ${activeTab === 'dashboard' ? 'active' : ''}`}
              onClick={() => setActiveTab('dashboard')}
            >
              📊 Dashboard
            </button>
            <button 
              className={`tab-btn ${activeTab === 'users' ? 'active' : ''}`}
              onClick={() => setActiveTab('users')}
            >
              👥 Gestión de Usuarios
            </button>
            <button 
              className={`tab-btn ${activeTab === 'logs' ? 'active' : ''}`}
              onClick={() => setActiveTab('logs')}
            >
              📋 Registros de Auditoría (Logs)
            </button>
          </div>
        )}

        {/* Desktop View */}
        {activeTab === 'dashboard' && (
          <section className="dashboard-section">
            <div className="welcome-card">
              <h2>¡Bienvenido, {user?.username}!</h2>
              <p>Has iniciado sesión en el Sistema de Gestión Académica de la Universidad X.</p>
              <div className="user-details">
                <div className="detail-item">
                  <span className="label">Rol:</span>
                  <span className="value">{user?.role}</span>
                </div>
                <div className="detail-item">
                  <span className="label">ID de Usuario:</span>
                  <span className="value">{user?.id || 'N/A'}</span>
                </div>
              </div>
            </div>

            {isAdmin && (
              <div className="admin-stats">
                <div className="stat-card">
                  <div className="stat-icon">👥</div>
                  <div className="stat-info">
                    <div className="stat-number">{users.length}</div>
                    <div className="stat-label">Total de Usuarios</div>
                  </div>
                </div>
                <div className="stat-card">
                  <div className="stat-icon">🔐</div>
                  <div className="stat-info">
                    <div className="stat-number">{logSummary?.totalEvents ?? logs.length}</div>
                    <div className="stat-label">Eventos Registrados</div>
                  </div>
                </div>
                <div className="stat-card">
                  <div className="stat-icon">⚙️</div>
                  <div className="stat-info">
                    <div className="stat-number">3</div>
                    <div className="stat-label">Controles Activos</div>
                  </div>
                </div>
              </div>
            )}

            <div className="info-cards">
              <div className="info-card">
                <h3>🔐 Controles de Seguridad Implementados</h3>
                <ul>
                  <li><strong>Control de Acceso (5.15):</strong> Autenticación con usuario y contraseña</li>
                  <li><strong>Información de Autenticación (5.17):</strong> Políticas de contraseña segura</li>
                  <li><strong>Derechos de Acceso (5.18):</strong> Roles (Admin y Usuario)</li>
                  <li><strong>Registro de Eventos (8.15):</strong> Logs de actividades del sistema</li>
                </ul>
              </div>

              <div className="info-card">
                <h3>✅ Características Disponibles</h3>
                <ul>
                  <li>Autenticación segura con JWT</li>
                  <li>Validación de contraseñas robustas</li>
                  <li>CAPTCHA en login y registro</li>
                  <li>Control basado en roles</li>
                  {isAdmin && <li>Panel de administración con logs de auditoría</li>}
                </ul>
              </div>
            </div>
          </section>
        )}

        {/* Users Management View */}
        {activeTab === 'users' && isAdmin && (
          <section className="dashboard-section">
            <h2>👥 Gestión de Usuarios</h2>
            
            {successMessage && <div className="alert alert-success">{successMessage}</div>}
            {error && <div className="alert alert-error">{error}</div>}

            {loading ? (
              <div className="loading">Cargando usuarios...</div>
            ) : users.length === 0 ? (
              <div className="no-data">No hay usuarios registrados</div>
            ) : (
              <div className="users-table-container">
                <table className="users-table">
                  <thead>
                    <tr>
                      <th>ID</th>
                      <th>Usuario</th>
                      <th>Rol</th>
                      <th>Acciones</th>
                    </tr>
                  </thead>
                  <tbody>
                    {users.map((u) => (
                      <tr key={u.id}>
                        <td>{u.id}</td>
                        <td className="username-cell">{u.username}</td>
                        <td>
                          <span className={`role-badge role-${u.role.toLowerCase()}`}>
                            {u.role}
                          </span>
                        </td>
                        <td>
                          <button
                            onClick={() => handleDeleteUser(u.id, u.username)}
                            className="btn-delete"
                            disabled={deletingId === u.id}
                            title="Eliminar usuario"
                          >
                            {deletingId === u.id ? 'Eliminando...' : '🗑️ Eliminar'}
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </section>
        )}

        {/* Logs View */}
        {activeTab === 'logs' && isAdmin && (
          <section className="dashboard-section">
            <h2>📋 Registros de Auditoría (Logs)</h2>
            <p className="section-description">
              Historial completo de eventos y actividades del sistema para propósitos de auditoría según ISO 27002 (Registro de Eventos - 8.15)
            </p>

            {loadingLogs && <div className="loading">Analizando logs...</div>}

            {!loadingLogs && logSummary && (
              <div className="log-analysis-grid">
                <div className="log-analysis-card">
                  <span className="analysis-label">Eventos Totales</span>
                  <strong>{logSummary.totalEvents}</strong>
                </div>
                <div className="log-analysis-card">
                  <span className="analysis-label">Exitosos</span>
                  <strong>{logSummary.successfulEvents}</strong>
                </div>
                <div className="log-analysis-card">
                  <span className="analysis-label">Fallidos</span>
                  <strong>{logSummary.failedEvents}</strong>
                </div>
                <div className={`log-analysis-card risk-${(logSummary.riskLevel || 'LOW').toLowerCase()}`}>
                  <span className="analysis-label">Riesgo</span>
                  <strong>{logSummary.riskLevel} ({logSummary.riskScore}%)</strong>
                </div>
              </div>
            )}

            {!loadingLogs && logs.length === 0 ? (
              <div className="no-data">No hay logs disponibles</div>
            ) : (
              <div className="logs-container">
                {logs.map((log) => (
                  <div key={`${log.timestamp}-${log.eventType}-${log.username}`} className={`log-entry log-${log.status.toLowerCase()}`}>
                    <div className="log-header">
                      <span className={`log-action log-action-${log.eventType.toLowerCase()}`}>
                        {getActionIcon(log.eventType)} {log.eventType}
                      </span>
                      <span className={`log-status log-status-${log.status.toLowerCase()}`}>
                        {log.status}
                      </span>
                    </div>
                    <div className="log-details">
                      <div className="log-detail">
                        <span className="log-label">Usuario:</span>
                        <span className="log-value">{log.username || 'unknown'}</span>
                      </div>
                      <div className="log-detail">
                        <span className="log-label">Detalles:</span>
                        <span className="log-value">{log.details}</span>
                      </div>
                      <div className="log-detail">
                        <span className="log-label">Timestamp:</span>
                        <span className="log-value">{log.timestamp}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </section>
        )}
      </div>
    </div>
  );
};

function getActionIcon(action) {
  const icons = {
    'LOGIN': '🔑',
    'RECAPTCHA': '🛡️',
    'USER_REGISTERED': '➕',
    'USER_DELETED': '🗑️',
    'DEFAULT': '📝'
  };
  return icons[action] || icons['DEFAULT'];
}

export default Dashboard;
