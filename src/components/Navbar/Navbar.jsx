import { FiMenu } from 'react-icons/fi';
import './Navbar.css';

// Reusable top Navbar displaying current section and signed-in user
export default function Navbar({ user, onToggleMenu }) {
  return (
    <header className="navbar">
      <div className="navbar-left">
        <button
          type="button"
          className="navbar-menu-btn"
          onClick={onToggleMenu}
          aria-label="Open navigation menu"
        >
          <FiMenu />
        </button>
        <span className="navbar-title">Medical Clinic Management System</span>
      </div>

      {user && (
        <div className="navbar-right">
          <span className="navbar-user-name">{user.username}</span>
          <span className="navbar-separator" aria-hidden="true">/</span>
          <span className="navbar-user-role">{user.roleLabel}</span>
        </div>
      )}
    </header>
  );
}
