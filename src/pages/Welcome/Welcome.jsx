import { useNavigate } from 'react-router-dom';
import {
  FiActivity,
  FiCalendar,
  FiShield,
  FiArrowRight,
} from 'react-icons/fi';
import { FaUserMd } from 'react-icons/fa';
import Card from '../../components/Card/Card.jsx';
import './Welcome.css';

// Available roles shown on the Welcome page
const ROLES = [
  {
    key: 'receptionist',
    title: 'Receptionist',
    description:
      'Register new patients, update contact records, and schedule daily clinic appointments.',
    icon: FiCalendar,
  },
  {
    key: 'doctor',
    title: 'Doctor',
    description:
      'Review patient profiles, record consultation diagnoses, and manage treatment plans.',
    icon: FaUserMd,
  },
  {
    key: 'admin',
    title: 'Administrator',
    description:
      'Manage clinic doctors, monitor medicine inventory, and oversee prescriptions.',
    icon: FiShield,
  },
];

export default function Welcome() {
  const navigate = useNavigate();

  const handleSelectRole = (roleKey) => {
    navigate(`/login?role=${roleKey}`);
  };

  return (
    <main className="welcome-page">
      <div className="welcome-container">
        <div className="welcome-brand-mark" aria-hidden="true">
          <FiActivity />
        </div>

        <h1 className="welcome-title">Medical Clinic Management System</h1>
        <p className="welcome-subtitle">Choose your role</p>

        <div className="role-grid">
          {ROLES.map((role) => {
            const Icon = role.icon;
            return (
              <Card
                key={role.key}
                interactive
                onClick={() => handleSelectRole(role.key)}
                className="role-card"
              >
                <div className="role-icon-box" aria-hidden="true">
                  <Icon />
                </div>
                <h2 className="role-card-title">{role.title}</h2>
                <p className="role-card-desc">{role.description}</p>
                <span className="role-card-action">
                  Continue as {role.title} <FiArrowRight aria-hidden="true" />
                </span>
              </Card>
            );
          })}
        </div>

        <p className="welcome-footer">ClinicCare · University Project Edition</p>
      </div>
    </main>
  );
}
