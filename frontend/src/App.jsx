import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import { ThemeContextProvider } from './context/ThemeContext';
import Layout from './components/Layout';

// Public
import Landing from './pages/public/Landing';
import TreatmentList from './pages/public/TreatmentList';
import DoctorList from './pages/public/DoctorList';

// Auth
import Login from './pages/auth/Login';
import Register from './pages/auth/Register';

// Patient
import PatientDashboard from './pages/patient/PatientDashboard';
import BookAppointment from './pages/patient/BookAppointment';
import PatientAppointments from './pages/patient/PatientAppointments';
import SkinAnalysis from './pages/patient/SkinAnalysis';
import PatientRecords from './pages/patient/PatientRecords';

// Doctor
import DoctorDashboard from './pages/doctor/DoctorDashboard';
import DoctorAppointments from './pages/doctor/DoctorAppointments';
import DoctorTreatments from './pages/doctor/DoctorTreatments';
import DoctorReviews from './pages/doctor/DoctorReviews';
import DoctorRecords from './pages/doctor/DoctorRecords';

// Admin
import AdminDashboard from './pages/admin/AdminDashboard';
import AdminUsers from './pages/admin/AdminUsers';
import AdminClinics from './pages/admin/AdminClinics';
import AdminInvoices from './pages/admin/AdminInvoices';
import AdminInventory from './pages/admin/AdminInventory';

import '@fontsource/inter/400.css';
import '@fontsource/inter/500.css';
import '@fontsource/inter/600.css';
import '@fontsource/inter/700.css';
import '@fontsource/inter/800.css';

function ProtectedRoute({ children, roles }) {
  const { user } = useAuth();
  if (!user) return <Navigate to="/login" replace />;
  if (roles && !roles.includes(user.role)) return <Navigate to="/" replace />;
  return children;
}

function AppRoutes() {
  return (
    <Layout>
      <Routes>
        {/* Public */}
        <Route path="/" element={<Landing />} />
        <Route path="/treatments" element={<TreatmentList />} />
        <Route path="/doctors" element={<DoctorList />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* Patient */}
        <Route path="/patient/dashboard" element={<ProtectedRoute roles={['PATIENT']}><PatientDashboard /></ProtectedRoute>} />
        <Route path="/patient/book" element={<ProtectedRoute roles={['PATIENT']}><BookAppointment /></ProtectedRoute>} />
        <Route path="/patient/appointments" element={<ProtectedRoute roles={['PATIENT']}><PatientAppointments /></ProtectedRoute>} />
        <Route path="/patient/skin-analysis" element={<ProtectedRoute roles={['PATIENT']}><SkinAnalysis /></ProtectedRoute>} />
        <Route path="/patient/records" element={<ProtectedRoute roles={['PATIENT']}><PatientRecords /></ProtectedRoute>} />

        {/* Doctor */}
        <Route path="/doctor/dashboard" element={<ProtectedRoute roles={['DOCTOR']}><DoctorDashboard /></ProtectedRoute>} />
        <Route path="/doctor/appointments" element={<ProtectedRoute roles={['DOCTOR']}><DoctorAppointments /></ProtectedRoute>} />
        <Route path="/doctor/treatments" element={<ProtectedRoute roles={['DOCTOR']}><DoctorTreatments /></ProtectedRoute>} />
        <Route path="/doctor/reviews" element={<ProtectedRoute roles={['DOCTOR']}><DoctorReviews /></ProtectedRoute>} />
        <Route path="/doctor/records" element={<ProtectedRoute roles={['DOCTOR']}><DoctorRecords /></ProtectedRoute>} />

        {/* Admin */}
        <Route path="/admin/dashboard" element={<ProtectedRoute roles={['ADMIN']}><AdminDashboard /></ProtectedRoute>} />
        <Route path="/admin/users" element={<ProtectedRoute roles={['ADMIN']}><AdminUsers /></ProtectedRoute>} />
        <Route path="/admin/clinics" element={<ProtectedRoute roles={['ADMIN']}><AdminClinics /></ProtectedRoute>} />
        <Route path="/admin/appointments" element={<ProtectedRoute roles={['ADMIN']}><DoctorAppointments /></ProtectedRoute>} />
        <Route path="/admin/invoices" element={<ProtectedRoute roles={['ADMIN']}><AdminInvoices /></ProtectedRoute>} />
        <Route path="/admin/inventory" element={<ProtectedRoute roles={['ADMIN']}><AdminInventory /></ProtectedRoute>} />
        <Route path="/admin/analytics" element={<ProtectedRoute roles={['ADMIN']}><AdminDashboard /></ProtectedRoute>} />

        {/* Fallback */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Layout>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <ThemeContextProvider>
        <AuthProvider>
          <AppRoutes />
        </AuthProvider>
      </ThemeContextProvider>
    </BrowserRouter>
  );
}
