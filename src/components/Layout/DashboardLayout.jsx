import { useState } from 'react';
import { Outlet, useNavigate } from 'react-router-dom';
import Sidebar from '../Sidebar/Sidebar.jsx';
import Navbar from '../Navbar/Navbar.jsx';
import { useAuth } from '../../context/AuthContext.jsx';

// Shared layout shell for all authenticated dashboards (Sidebar + Navbar + page Outlet)
export default function DashboardLayout() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <div className="app-shell">
      <Sidebar
        role={user?.role}
        onLogout={handleLogout}
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
      />

      {sidebarOpen && (
        <div
          className="sidebar-backdrop"
          onClick={() => setSidebarOpen(false)}
          aria-hidden="true"
        />
      )}

      <div className="app-main">
        <Navbar
          user={user}
          onToggleMenu={() => setSidebarOpen((prev) => !prev)}
        />
        <main className="app-content">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
