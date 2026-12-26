import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { useAuth, ROLE_HOME_PATHS } from './context/AuthContext.jsx';
import DashboardLayout from './components/Layout/DashboardLayout.jsx';

// Public pages
import Welcome from './pages/Welcome/Welcome.jsx';
import Login from './pages/Login/Login.jsx';

// Shared dashboard overview
import Dashboard from './pages/Dashboard/Dashboard.jsx';

// Receptionist pages
import Patients from './pages/Receptionist/Patients/Patients.jsx';
import Appointments from './pages/Receptionist/Appointments/Appointments.jsx';

// Doctor pages
import Consultations from './pages/Doctor/Consultations/Consultations.jsx';
import DoctorPatients from './pages/Doctor/Patients/DoctorPatients.jsx';

// Admin pages
import Doctors from './pages/Admin/Doctors/Doctors.jsx';
import Medicines from './pages/Admin/Medicines/Medicines.jsx';
import Prescriptions from './pages/Admin/Prescriptions/Prescriptions.jsx';

// Simple guard that redirects unauthenticated users or wrong roles
function ProtectedRoute({ allowedRole, children }) {
  const { user } = useAuth();

  if (!user) {
    return <Navigate to={`/login?role=${allowedRole}`} replace />;
  }

  if (user.role !== allowedRole) {
    return <Navigate to={ROLE_HOME_PATHS[user.role] || '/'} replace />;
  }

  return children;
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Public routes */}
        <Route path="/" element={<Welcome />} />
        <Route path="/login" element={<Login />} />

        {/* Receptionist routes */}
        <Route
          path="/receptionist"
          element={
            <ProtectedRoute allowedRole="receptionist">
              <DashboardLayout />
            </ProtectedRoute>
          }
        >
          <Route index element={<Navigate to="dashboard" replace />} />
          <Route path="dashboard" element={<Dashboard />} />
          <Route path="patients" element={<Patients />} />
          <Route path="appointments" element={<Appointments />} />
        </Route>

        {/* Doctor routes */}
        <Route
          path="/doctor"
          element={
            <ProtectedRoute allowedRole="doctor">
              <DashboardLayout />
            </ProtectedRoute>
          }
        >
          <Route index element={<Navigate to="dashboard" replace />} />
          <Route path="dashboard" element={<Dashboard />} />
          <Route path="consultations" element={<Consultations />} />
          <Route path="patients" element={<DoctorPatients />} />
        </Route>

        {/* Administrator routes */}
        <Route
          path="/admin"
          element={
            <ProtectedRoute allowedRole="admin">
              <DashboardLayout />
            </ProtectedRoute>
          }
        >
          <Route index element={<Navigate to="dashboard" replace />} />
          <Route path="dashboard" element={<Dashboard />} />
          <Route path="doctors" element={<Doctors />} />
          <Route path="medicines" element={<Medicines />} />
          <Route path="prescriptions" element={<Prescriptions />} />
        </Route>

        {/* Fallback route */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}
