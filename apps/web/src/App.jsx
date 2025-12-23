import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './contexts/AuthContext';
import { ProtectedRoute, PublicRoute } from './components/RouteGuards';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import UserManagement from './pages/UserManagement';
import UserForm from './pages/UserForm';
import SupervisionList from './pages/SupervisionList';
import SupervisionDetail from './pages/SupervisionDetail';
import Reports from './pages/Reports';
import MasterData from './pages/MasterData';
import MasterForm from './pages/MasterForm';
import Settings from './pages/Settings';
import PendingReviews from './pages/PendingReviews';
import Layout from './components/Layout';

function App() {
  return (
    <AuthProvider>
      <Router>
        <Routes>
          {/* Public Route - hanya bisa diakses jika BELUM login */}
          <Route path="/" element={
            <PublicRoute>
              <Login />
            </PublicRoute>
          } />
          
          {/* Protected Routes - hanya bisa diakses jika SUDAH login */}
          <Route path="/admin" element={
            <ProtectedRoute>
              <Layout />
            </ProtectedRoute>
          }>
             <Route path="dashboard" element={<Dashboard />} />
             <Route path="users" element={<UserManagement />} />
             <Route path="pending-reviews" element={<PendingReviews />} />
             <Route path="users/add" element={<UserForm />} />
             <Route path="users/edit/:id" element={<UserForm />} />
             
             {/* Supervision Routes */}
             <Route path="supervisions/:id" element={<SupervisionDetail />} />
             <Route path="supervisions" element={<SupervisionList />} />
             
             {/* Other Routes */}
             <Route path="reports" element={<Reports />} />
             <Route path="master" element={<MasterData />} />
             <Route path="master/:type/add" element={<MasterForm />} />
             <Route path="master/:type/edit/:id" element={<MasterForm />} />
             <Route path="settings" element={<Settings />} />
             
             {/* Redirect /admin to /admin/dashboard */}
             <Route index element={<Navigate to="dashboard" replace />} />
          </Route>
          
          {/* Catch all - redirect to login */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Router>
    </AuthProvider>
  );
}

export default App;
