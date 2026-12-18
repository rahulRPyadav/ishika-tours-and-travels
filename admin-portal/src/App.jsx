
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate
} from 'react-router-dom';

import AdminLogin from './pages/AdminLogin';
import AdminDashboard from './pages/AdminDashboard';
import AdminTourLeads from './pages/AdminTourLeads';
import AdminCabBookings from './pages/AdminCabBookings';
import AdminManageTours from './pages/AdminManageTours';
import AdminContactEnquiries from './pages/AdminContactEnquiries';
import ProtectedRoute from './components/ProtectedRoute';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/admin-login" element={<AdminLogin />} />

        <Route
          path="/admin"
          element={
            <ProtectedRoute>
              <AdminDashboard />
            </ProtectedRoute>
          }
        >
          <Route path="tour-leads" element={<AdminTourLeads />} />
          <Route path="cab-bookings" element={<AdminCabBookings />} />
          <Route path="manage-tours" element={<AdminManageTours />} />
          <Route path="contact-enquiries" element={<AdminContactEnquiries />} />

          <Route index element={<Navigate to="/admin" replace />} />
        </Route>

        <Route path="*" element={<Navigate to="/admin-login" replace />} />
      </Routes>
    </Router>
  );
}

export default App;
