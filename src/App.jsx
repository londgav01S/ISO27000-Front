import React from 'react';
import { AuthProvider, useAuth } from './context/AuthContext';
import { Router, Route, ProtectedRoute } from './components/Router.jsx';
import Login from './components/Login';
import Register from './components/Register';
import Dashboard from './components/Dashboard';
import './App.css';

function AppContent() {
  const [showRegister, setShowRegister] = React.useState(false);
  const { isAuthenticated, loading } = useAuth();

  const handleSwitchToRegister = () => {
    setShowRegister(true);
  };

  const handleSwitchToLogin = () => {
    setShowRegister(false);
  };

  if (loading) {
    return (
      <div className="app-loading-screen">
        <div className="app-loading-card">
          <div className="app-loading-spinner" aria-hidden="true" />
          <p>Cargando sesion segura...</p>
        </div>
      </div>
    );
  }

  return (
    <Router>
      {isAuthenticated ? (
        <>
          <ProtectedRoute 
            path="/dashboard" 
            component={Dashboard} 
            isAuthenticated={isAuthenticated}
          />
          <Route path="/" component={Dashboard} />
        </>
      ) : (
        <>
          <Route 
            path="/" 
            component={() => 
              showRegister ? 
                <Register onSwitchToLogin={handleSwitchToLogin} /> : 
                <Login onSwitchToRegister={handleSwitchToRegister} />
            } 
          />
          <Route 
            path="/register" 
            component={() => <Register onSwitchToLogin={handleSwitchToLogin} />} 
          />
          <Route 
            path="/login" 
            component={() => <Login onSwitchToRegister={handleSwitchToRegister} />} 
          />
        </>
      )}
    </Router>
  );
}

function App() {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  );
}

export default App;
