import { createContext, useContext, useState } from 'react';

// Create the authentication context
const AuthContext = createContext(null);

// Default display labels for each clinic role
export const ROLE_LABELS = {
  receptionist: 'Receptionist',
  doctor: 'Doctor',
  admin: 'Administrator',
};

// Default dashboard route for each role after login
export const ROLE_HOME_PATHS = {
  receptionist: '/receptionist/dashboard',
  doctor: '/doctor/dashboard',
  admin: '/admin/dashboard',
};

export function AuthProvider({ children }) {
  // Restore previous session from localStorage so page refresh keeps the user signed in
  const [user, setUser] = useState(() => {
    try {
      const saved = localStorage.getItem('clinic_user');
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  });

  // Save user info when logging in
  const login = (username, role) => {
    const safeRole = ROLE_LABELS[role] ? role : 'receptionist';
    const loggedInUser = {
      username: username.trim(),
      role: safeRole,
      roleLabel: ROLE_LABELS[safeRole],
    };
    setUser(loggedInUser);
    try {
      localStorage.setItem('clinic_user', JSON.stringify(loggedInUser));
    } catch {
      // Ignore storage errors in restricted environments
    }
    return ROLE_HOME_PATHS[safeRole];
  };

  // Clear user session on logout
  const logout = () => {
    setUser(null);
    try {
      localStorage.removeItem('clinic_user');
    } catch {
      // Ignore storage errors in restricted environments
    }
  };

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

// Custom hook for easy access to auth state in any component
export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used inside an AuthProvider');
  }
  return context;
}
