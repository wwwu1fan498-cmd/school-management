import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import { ThemeProvider } from './context/ThemeContext';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import About from './pages/About';
import { Admissions, Academics, Faculty } from './pages/Academics';
import { Gallery, Contact } from './pages/Gallery';
import Login from './pages/Login';
import StudentPortal from './pages/StudentPortal';
import AdminDashboard from './pages/AdminDashboard';

const PrivateRoute = ({ children, roles }) => {
  const { user, loading } = useAuth();
  if (loading) return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-gray-950">
      <div className="text-center">
        <div className="text-5xl mb-4">🏫</div>
        <div className="text-gray-500 dark:text-gray-400">Loading...</div>
      </div>
    </div>
  );
  if (!user) return <Navigate to="/login" replace />;
  if (roles && !roles.includes(user.role)) return <Navigate to="/" replace />;
  return children;
};

const Layout = ({ children, showFooter = true }) => (
  <div className="min-h-screen flex flex-col font-body bg-gray-50 dark:bg-gray-950">
    <Navbar />
    <main className="flex-1">{children}</main>
    {showFooter && <Footer />}
  </div>
);

function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Layout><Home /></Layout>} />
      <Route path="/about" element={<Layout><About /></Layout>} />
      <Route path="/admissions" element={<Layout><Admissions /></Layout>} />
      <Route path="/academics" element={<Layout><Academics /></Layout>} />
      <Route path="/faculty" element={<Layout><Faculty /></Layout>} />
      <Route path="/gallery" element={<Layout><Gallery /></Layout>} />
      <Route path="/contact" element={<Layout><Contact /></Layout>} />
      <Route path="/login" element={<Login />} />

      <Route path="/portal" element={
        <PrivateRoute roles={['student']}>
          <Layout><StudentPortal /></Layout>
        </PrivateRoute>
      } />

      <Route path="/admin" element={
        <PrivateRoute roles={['admin']}>
          <Layout><AdminDashboard /></Layout>
        </PrivateRoute>
      } />

      <Route path="/teacher" element={
        <PrivateRoute roles={['teacher', 'admin']}>
          <Layout>
            <div className="max-w-4xl mx-auto px-4 py-16 text-center">
              <div className="text-6xl mb-4">👨‍🏫</div>
              <h2 className="font-display text-3xl font-bold text-gray-900 dark:text-white mb-3">Teacher Portal</h2>
              <p className="text-gray-600 dark:text-gray-400 mb-6">Manage attendance, marks and class activities.</p>
              <div className="grid sm:grid-cols-3 gap-4 max-w-lg mx-auto">
                {[['📅', 'Mark Attendance', '/admin'], ['📊', 'Enter Marks', '/admin'], ['📢', 'View Announcements', '/']].map(([icon, label, to]) => (
                  <a key={label} href={to} className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl p-5 hover:border-primary-300 transition-colors">
                    <div className="text-3xl mb-2">{icon}</div>
                    <div className="text-sm font-semibold text-gray-900 dark:text-white">{label}</div>
                  </a>
                ))}
              </div>
            </div>
          </Layout>
        </PrivateRoute>
      } />

      <Route path="*" element={
        <Layout>
          <div className="min-h-[60vh] flex items-center justify-center text-center px-4">
            <div>
              <div className="text-8xl mb-6">📚</div>
              <h2 className="font-display text-4xl font-bold text-gray-900 dark:text-white mb-3">Page Not Found</h2>
              <p className="text-gray-600 dark:text-gray-400 mb-6">The page you're looking for doesn't exist.</p>
              <a href="/" className="bg-primary-500 text-white px-6 py-3 rounded-xl font-semibold hover:bg-primary-600 transition-colors">
                Back to Home
              </a>
            </div>
          </div>
        </Layout>
      } />
    </Routes>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <BrowserRouter>
          <AppRoutes />
        </BrowserRouter>
      </AuthProvider>
    </ThemeProvider>
  );
}
