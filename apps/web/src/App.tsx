import { useRoutes } from 'react-router-dom';
import { AuthProvider, useAuth } from './auth/AuthContext.js';
import { AppShell } from './components/shell/AppShell.js';
import { buildRoutes } from './router/buildRoutes.js';

function AppRoutes() {
  const { role } = useAuth();
  const element = useRoutes(buildRoutes(role));

  return <AppShell>{element}</AppShell>;
}

export function App() {
  return (
    <AuthProvider>
      <AppRoutes />
    </AuthProvider>
  );
}
