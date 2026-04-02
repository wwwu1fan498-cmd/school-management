import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const { user, logout } = useAuth();
  const { dark, toggleDark } = useTheme();
  const location = useLocation();
  const navigate = useNavigate();

  const navLinks = [
    { to: '/', label: 'Home' },
    { to: '/about', label: 'About' },
    { to: '/admissions', label: 'Admissions' },
    { to: '/academics', label: 'Academics' },
    { to: '/faculty', label: 'Faculty' },
    { to: '/gallery', label: 'Gallery' },
    { to: '/contact', label: 'Contact' },
  ];

  const handleLogout = () => {
    logout();
    navigate('/');
    setMenuOpen(false);
  };

  const isActive = (path) => location.pathname === path;

  return (
    <nav className="bg-white dark:bg-gray-900 shadow-md sticky top-0 z-50 border-b-4 border-primary-500">
      {/* Top bar */}
      <div className="bg-primary-700 dark:bg-primary-900 text-white text-xs py-1 px-4 flex justify-between items-center">
        <span>📞 +91 98765 43210 &nbsp;|&nbsp; ✉ info@bharathidasanschool.edu.in</span>
        <span className="hidden sm:block">Eliyathur, 606201, Tamil Nadu</span>
      </div>

      <div className="max-w-7xl mx-auto px-4">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-3">
            <div className="w-12 h-12 bg-gradient-to-br from-saffron to-primary-600 rounded-full flex items-center justify-center text-white font-bold text-lg shadow-md">
              BM
            </div>
            <div>
              <div className="font-display font-bold text-primary-700 dark:text-primary-400 text-sm leading-tight">
                Bharathidasan
              </div>
              <div className="font-display font-bold text-primary-700 dark:text-primary-400 text-sm leading-tight">
                Matric School
              </div>
            </div>
          </Link>

          {/* Desktop nav */}
          <div className="hidden lg:flex items-center gap-1">
            {navLinks.map(link => (
              <Link
                key={link.to}
                to={link.to}
                className={`px-3 py-2 rounded text-sm font-medium transition-colors ${
                  isActive(link.to)
                    ? 'bg-primary-500 text-white'
                    : 'text-gray-700 dark:text-gray-300 hover:bg-primary-50 dark:hover:bg-gray-800 hover:text-primary-600'
                }`}
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* Right actions */}
          <div className="flex items-center gap-2">
            <button onClick={toggleDark} className="p-2 rounded-lg text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors" title="Toggle dark mode">
              {dark ? '☀️' : '🌙'}
            </button>

            {user ? (
              <div className="flex items-center gap-2">
                <Link
                  to={user.role === 'admin' ? '/admin' : user.role === 'teacher' ? '/teacher' : '/portal'}
                  className="hidden sm:flex items-center gap-2 bg-primary-500 text-white px-3 py-1.5 rounded-lg text-sm font-medium hover:bg-primary-600 transition-colors"
                >
                  <span>👤</span>
                  <span>{user.name.split(' ')[0]}</span>
                </Link>
                <button onClick={handleLogout} className="text-sm text-red-600 dark:text-red-400 hover:underline px-2">
                  Logout
                </button>
              </div>
            ) : (
              <Link to="/login" className="bg-primary-500 text-white px-4 py-2 rounded-lg text-sm font-semibold hover:bg-primary-600 transition-colors">
                Login
              </Link>
            )}

            {/* Mobile menu button */}
            <button onClick={() => setMenuOpen(!menuOpen)} className="lg:hidden p-2 rounded-lg text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800">
              <div className="w-5 h-0.5 bg-current mb-1"></div>
              <div className="w-5 h-0.5 bg-current mb-1"></div>
              <div className="w-5 h-0.5 bg-current"></div>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="lg:hidden bg-white dark:bg-gray-900 border-t dark:border-gray-700 px-4 pb-4">
          {navLinks.map(link => (
            <Link
              key={link.to}
              to={link.to}
              onClick={() => setMenuOpen(false)}
              className={`block py-2 px-3 rounded my-1 text-sm font-medium ${
                isActive(link.to)
                  ? 'bg-primary-500 text-white'
                  : 'text-gray-700 dark:text-gray-300 hover:bg-primary-50 dark:hover:bg-gray-800'
              }`}
            >
              {link.label}
            </Link>
          ))}
          {user && (
            <button onClick={handleLogout} className="block w-full text-left py-2 px-3 text-sm text-red-600 dark:text-red-400">
              Logout ({user.name})
            </button>
          )}
        </div>
      )}
    </nav>
  );
};

export default Navbar;
