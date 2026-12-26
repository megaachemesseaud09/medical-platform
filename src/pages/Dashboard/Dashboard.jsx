import { Link } from 'react-router-dom';
import {
  FiUsers,
  FiCalendar,
  FiFileText,
  FiUserCheck,
  FiPackage,
  FiClipboard,
  FiArrowRight,
} from 'react-icons/fi';
import { useAuth } from '../../context/AuthContext.jsx';
import Card from '../../components/Card/Card.jsx';
import Table from '../../components/Table/Table.jsx';
import {
  initialPatients,
  initialAppointments,
  initialConsultations,
  initialDoctors,
  initialMedicines,
  initialPrescriptions,
} from '../../services/mockData.js';
import './Dashboard.css';

// Build dashboard stats and preview table based on the active role
function getDashboardConfig(role) {
  if (role === 'doctor') {
    return {
      title: 'Doctor Dashboard',
      subtitle: 'Overview of your consultations and clinic patients.',
      stats: [
        { label: 'Consultations', value: initialConsultations.length, note: 'Recorded sessions', icon: FiFileText },
        { label: 'Follow-ups', value: initialConsultations.filter((c) => c.status === 'Follow-up').length, note: 'Awaiting review', icon: FiCalendar },
        { label: 'Total Patients', value: initialPatients.length, note: 'Active profiles', icon: FiUsers },
      ],
      tableTitle: 'Recent Consultations',
      viewAllPath: '/doctor/consultations',
      rows: initialConsultations.slice(0, 4),
      columns: [
        { key: 'id', label: 'ID', render: (r) => <span className="mono-num">{r.id}</span> },
        { key: 'patientName', label: 'Patient', render: (r) => <span className="table-primary-text">{r.patientName}</span> },
        { key: 'diagnosis', label: 'Diagnosis' },
        { key: 'date', label: 'Date', render: (r) => <span className="mono-num">{r.date}</span> },
        { key: 'status', label: 'Status', render: (r) => <span className={`status-text ${r.status === 'Completed' ? 'status-success' : 'status-info'}`}>{r.status}</span> },
      ],
    };
  }

  if (role === 'admin') {
    const lowStockCount = initialMedicines.filter((m) => m.stock < 30).length;
    return {
      title: 'Administrator Dashboard',
      subtitle: 'Clinic staff, pharmacy stock, and prescription summary.',
      stats: [
        { label: 'Doctors', value: initialDoctors.length, note: 'Active specialists', icon: FiUserCheck },
        { label: 'Medicines', value: initialMedicines.length, note: `${lowStockCount} low stock`, icon: FiPackage },
        { label: 'Prescriptions', value: initialPrescriptions.length, note: 'Issued records', icon: FiClipboard },
      ],
      tableTitle: 'Clinic Doctors',
      viewAllPath: '/admin/doctors',
      rows: initialDoctors,
      columns: [
        { key: 'id', label: 'ID', render: (r) => <span className="mono-num">{r.id}</span> },
        { key: 'name', label: 'Doctor Name', render: (r) => <span className="table-primary-text">{r.name}</span> },
        { key: 'specialty', label: 'Specialty' },
        { key: 'phone', label: 'Phone', render: (r) => <span className="mono-num">{r.phone}</span> },
        { key: 'availability', label: 'Availability' },
      ],
    };
  }

  const scheduled = initialAppointments.filter((a) => a.status === 'Scheduled').length;
  return {
    title: 'Receptionist Dashboard',
    subtitle: 'Manage patient registrations and upcoming appointments.',
    stats: [
      { label: 'Total Patients', value: initialPatients.length, note: 'Registered records', icon: FiUsers },
      { label: 'Scheduled Appointments', value: scheduled, note: 'Upcoming visits', icon: FiCalendar },
      { label: 'Available Doctors', value: initialDoctors.length, note: 'On clinic roster', icon: FiUserCheck },
    ],
    tableTitle: 'Upcoming Appointments',
    viewAllPath: '/receptionist/appointments',
    rows: initialAppointments.slice(0, 4),
    columns: [
      { key: 'id', label: 'ID', render: (r) => <span className="mono-num">{r.id}</span> },
      { key: 'patientName', label: 'Patient', render: (r) => <span className="table-primary-text">{r.patientName}</span> },
      { key: 'doctorName', label: 'Doctor' },
      { key: 'date', label: 'Date', render: (r) => <span className="mono-num">{r.date} · {r.time}</span> },
      {
        key: 'status',
        label: 'Status',
        render: (r) => {
          const tone = r.status === 'Completed' ? 'status-success' : r.status === 'Cancelled' ? 'status-danger' : 'status-info';
          return <span className={`status-text ${tone}`}>{r.status}</span>;
        },
      },
    ],
  };
}

export default function Dashboard() {
  const { user } = useAuth();
  const config = getDashboardConfig(user?.role);

  return (
    <div>
      <div className="page-header">
        <div>
          <h1 className="page-title">{config.title}</h1>
          <p className="page-subtitle">
            Welcome, {user?.username}. {config.subtitle}
          </p>
        </div>
      </div>

      <section className="stats-grid" aria-label="Clinic summary statistics">
        {config.stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <Card key={stat.label} variant="compact">
              <div className="stat-card">
                <div>
                  <p className="stat-label">{stat.label}</p>
                  <p className="stat-value">{stat.value}</p>
                  <p className="stat-note">{stat.note}</p>
                </div>
                <span className="stat-icon" aria-hidden="true">
                  <Icon />
                </span>
              </div>
            </Card>
          );
        })}
      </section>

      <section>
        <div className="dashboard-section-header">
          <h2 className="dashboard-section-title">{config.tableTitle}</h2>
          <Link to={config.viewAllPath} className="dashboard-link">
            View all <FiArrowRight aria-hidden="true" />
          </Link>
        </div>
        <Table columns={config.columns} data={config.rows} />
      </section>
    </div>
  );
}
