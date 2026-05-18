import { useState } from 'react';
import { Navigate, Outlet, Route, Routes } from 'react-router-dom';
import { Sidebar } from './components/layout/Sidebar';
import ProtectedRoute from './pages/ProtectedRoute';
import LoginPage from './pages/Login';
import DashboardPage from './pages/Dashboard';
import LeadsPage from './pages/Leads';
import NotFoundPage from './pages/NotFound';

const App: React.FC = () => {
  const [collapsed, setCollapsed] = useState(false);

  return (
    <Routes>
      <Route path="/login" element={<LoginPage />} />

      <Route
        path="/"
        element={
          <ProtectedRoute>
            <div className="min-h-screen bg-app text-app">
              <Sidebar collapsed={collapsed} onToggle={() => setCollapsed((prev) => !prev)} />
              <main className={`min-h-screen transition-all duration-300 ${collapsed ? 'pl-16' : 'pl-60'}`}>
                <Outlet />
              </main>
            </div>
          </ProtectedRoute>
        }
      >
        <Route index element={<Navigate to="/dashboard" replace />} />
        <Route path="dashboard" element={<DashboardPage />} />
        <Route path="leads" element={<LeadsPage />} />
      </Route>

      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  );
};

export default App;
