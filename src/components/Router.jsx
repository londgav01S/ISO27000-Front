import React, { useContext } from 'react';

// Crear un contexto para el router
const RouterContext = React.createContext();

// Hook para usar el router
export const useNavigate = () => {
  const context = useContext(RouterContext);
  if (!context) {
    throw new Error('useNavigate debe usarse dentro de un Router');
  }
  return context.navigate;
};

export const useCurrentPath = () => {
  const context = useContext(RouterContext);
  if (!context) {
    throw new Error('useCurrentPath debe usarse dentro de un Router');
  }
  return context.currentPath;
};

// Componente Router
export const Router = ({ children }) => {
  const [currentPath, setCurrentPath] = React.useState('/');

  const navigate = (path) => {
    setCurrentPath(path);
    window.history.pushState({ path }, '', path);
  };

  React.useEffect(() => {
    const handlePopState = (event) => {
      setCurrentPath(event.state?.path || '/');
    };

    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  return (
    <RouterContext.Provider value={{ navigate, currentPath }}>
      {children}
    </RouterContext.Provider>
  );
};

// Componente Route
export const Route = ({ path, component: Component }) => {
  const currentPath = useCurrentPath();
  
  if (path === currentPath) {
    return <Component />;
  }

  return null;
};

// Componente ProtectedRoute
export const ProtectedRoute = ({ path, component: Component, isAuthenticated, requiredRole = null }) => {
  const currentPath = useCurrentPath();
  
  if (path !== currentPath) {
    return null;
  }

  if (!isAuthenticated) {
    return <AuthRequiredPage />;
  }

  return <Component />;
};

// Página de autenticación requerida
const AuthRequiredPage = () => {
  const navigate = useNavigate();
  
  return (
    <div className="auth-required-screen">
      <h1>Acceso denegado</h1>
      <p>Por favor, inicia sesión para continuar</p>
      <button
        onClick={() => navigate('/')}
        className="auth-required-btn"
      >
        Ir a Login
      </button>
    </div>
  );
};
