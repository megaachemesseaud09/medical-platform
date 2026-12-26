import { NavLink } from 'react-router-dom';
import {
  FiGrid,
  FiUsers,
  FiCalendar,
  FiFileText,
  FiUserCheck,
  FiPackage,
  FiClipboard,
  FiLogOut,
  FiActivity,
} from 'react-icons/fi';
import './Sidebar.css';

// Navigation links defined per clinic role
const MENU_BY_ROLE = {
  receptionist: [
    { to: '/receptionist/dashboard', label: 'Dashboard', icon: FiGrid },
    { to: '/receptionist/patients', label: 'Patients', icon: FiUsers },
    { to: '/receptionist/appointments', label: 'Appointments', icon: FiCalendar },
  ],
  doctor: [
    { to: '/doctor/dashboard', label: 'Dashboard', icon: FiGrid },
    { to: '/doctor/consultations', label: 'Consultations', icon: FiFileText },
    { to: '/doctor/patients', label: 'Patients', icon: FiUsers },
  ],
  admin: [
    { to: '/admin/dashboard', label: 'Dashboard', icon: FiGrid },
    { to: '/admin/doctors', label: 'Doctors', icon: FiUserCheck },
    { to: '/admin/medicines', label: 'Medicines', icon: FiPackage },
    { to: '/admin/prescriptions', label: 'Prescriptions', icon: FiClipboard },
  ],
};

// Reusable Sidebar component showing role-specific navigation and Logout
export default function Sidebar({ role, onLogout, isOpen, onClose }) {
  const menuItems = MENU_BY_ROLE[role] || [];

  return (
    <aside className={`sidebar ${isOpen ? 'open' : ''}`} aria-label="Main navigation">
      <div className="sidebar-brand">
        <span className="sidebar-logo" aria-hidden="true">
          <FiActivity />
        </span>
        <span className="sidebar-brand-name">ClinicCare</span>
      </div>

      <nav className="sidebar-nav">
        {menuItems.map((item) => {
          const Icon = item.icon;
          return (
            <NavLink
              key={item.to}
              to={item.to}
              onClick={onClose}
              className={({ isActive }) =>
                `sidebar-link ${isActive ? 'active' : ''}`
              }
            >
              <Icon className="sidebar-icon" aria-hidden="true" />
              <span>{item.label}</span>
            </NavLink>
          );
        })}
      </nav>

      <div className="sidebar-footer">
        <button type="button" className="sidebar-logout" onClick={onLogout}>
          <FiLogOut className="sidebar-icon" aria-hidden="true" />
          <span>Logout</span>
        </button>
      </div>
    </aside>
  );
}
