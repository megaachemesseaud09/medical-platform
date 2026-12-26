import { useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { FiArrowLeft, FiLock } from 'react-icons/fi';
import { ROLE_LABELS, useAuth } from '../../context/AuthContext.jsx';
import Card from '../../components/Card/Card.jsx';
import Input from '../../components/Input/Input.jsx';
import Button from '../../components/Button/Button.jsx';
import './Login.css';

export default function Login() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const { login } = useAuth();

  // Read role from URL query string (?role=doctor), default to receptionist
  const rawRole = searchParams.get('role') || 'receptionist';
  const role = ROLE_LABELS[rawRole] ? rawRole : 'receptionist';
  const roleLabel = ROLE_LABELS[role];

  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!username.trim() || !password.trim()) {
      setError('Please enter both username and password.');
      return;
    }

    // Store session and redirect to the matching role dashboard
    const dashboardPath = login(username, role);
    navigate(dashboardPath);
  };

  return (
    <main className="login-page">
      <div className="login-wrapper">
        <Link to="/" className="login-back-link">
          <FiArrowLeft aria-hidden="true" />
          Back to role selection
        </Link>

        <Card className="login-card">
          <div className="login-header">
            <div className="login-icon" aria-hidden="true">
              <FiLock />
            </div>
            <h1 className="login-title">Login as {roleLabel}</h1>
            <p className="login-subtitle">Medical Clinic Management System</p>
          </div>

          <form className="login-form" onSubmit={handleSubmit}>
            {error && <div className="login-error">{error}</div>}

            <Input
              label="Username"
              name="username"
              value={username}
              onChange={(e) => {
                setUsername(e.target.value);
                if (error) setError('');
              }}
              placeholder={`Enter ${roleLabel.toLowerCase()} username`}
              autoComplete="username"
            />

            <Input
              label="Password"
              name="password"
              type="password"
              value={password}
              onChange={(e) => {
                setPassword(e.target.value);
                if (error) setError('');
              }}
              placeholder="Enter password"
              autoComplete="current-password"
            />

            <Button type="submit" fullWidth>
              Login
            </Button>
          </form>

          <p className="login-hint">
            Demo mode: enter any username and password to open the {roleLabel}{' '}
            dashboard.
          </p>
        </Card>
      </div>
    </main>
  );
}
