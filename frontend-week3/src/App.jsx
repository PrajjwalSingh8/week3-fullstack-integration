import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import ProtectedRoute from './components/ProtectedRoute';
import AuthPage from './pages/AuthPage';
import TaskManagerPage from './pages/TaskManagerPage';
import ImageUploadPage from './pages/ImageUploadPage';

function Navbar() {
  const { token, logout } = useAuth();
  return (
    <nav style={{ padding: '14px 20px', background: '#0f172a', display: 'flex', justifyContent: 'space-between' }}>
      <div style={{ display: 'flex', gap: '20px' }}>
        <Link to="/" style={{ color: '#fff', textDecoration: 'none' }}>Task Manager</Link>
        <Link to="/upload" style={{ color: '#fff', textDecoration: 'none' }}>Image Upload</Link>
      </div>
      {token ? (
        <button onClick={logout} style={{ background: '#ef4444', color: '#fff', border: 'none', padding: '4px 12px', borderRadius: '4px' }}>Logout</button>
      ) : (
        <Link to="/login" style={{ color: '#fff', textDecoration: 'none' }}>Login</Link>
      )}
    </nav>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Navbar />
        <Routes>
          <Route path="/login" element={<AuthPage />} />
          <Route path="/" element={<ProtectedRoute><TaskManagerPage /></ProtectedRoute>} />
          <Route path="/upload" element={<ProtectedRoute><ImageUploadPage /></ProtectedRoute>} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}
