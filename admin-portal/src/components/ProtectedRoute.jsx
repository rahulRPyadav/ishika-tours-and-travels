
import { Navigate } from 'react-router-dom';

const ProtectedRoute = ({ children }) => {
  const token = localStorage.getItem('adminToken');

  let user = null;

  try {
    user = JSON.parse(localStorage.getItem('adminUser') || 'null');
  } catch {
    // Invalid user data means access is denied.
  }

  if (!token || user?.role !== 'admin') {
    return <Navigate to="/admin-login" replace />;
  }

  return children;
};

export default ProtectedRoute;
