import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Login() {
  const [form, setForm] = useState({ email: '', password: '' });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async e => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      const user = await login(form.email, form.password);
      if (user.role === 'admin') navigate('/admin');
      else if (user.role === 'teacher') navigate('/teacher');
      else navigate('/portal');
    } catch (err) {
      setError(err.response?.data?.message || 'Invalid email or password');
    } finally {
      setLoading(false);
    }
  };

  const demoLogins = [
    { label: '🔐 Admin Demo', email: 'admin@bharathidasanschool.edu.in', password: 'Admin@123', color: 'bg-primary-50 dark:bg-primary-900/20 border-primary-200 dark:border-primary-700 text-primary-700 dark:text-primary-300' },
    { label: '👨‍🏫 Teacher Demo', email: 'meenakshi@bharathidasanschool.edu.in', password: 'Teacher@123', color: 'bg-blue-50 dark:bg-blue-900/20 border-blue-200 dark:border-blue-700 text-blue-700 dark:text-blue-300' },
    { label: '🎓 Student Demo', email: 'arun@student.bharathidasanschool.edu.in', password: 'Student@123', color: 'bg-green-50 dark:bg-green-900/20 border-green-200 dark:border-green-700 text-green-700 dark:text-green-300' },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-600 to-primary-900 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        {/* Logo */}
        <div className="text-center mb-8">
          <div className="w-20 h-20 bg-white rounded-full flex items-center justify-center text-primary-600 font-bold text-2xl mx-auto mb-4 shadow-xl">BM</div>
          <h1 className="font-display text-2xl font-bold text-white">Bharathidasan Matric School</h1>
          <p className="text-primary-200 text-sm">Eliyathur, Tamil Nadu</p>
        </div>

        {/* Card */}
        <div className="bg-white dark:bg-gray-900 rounded-3xl shadow-2xl p-8">
          <h2 className="font-display text-2xl font-bold text-gray-900 dark:text-white mb-6 text-center">Sign In to Portal</h2>

          {error && (
            <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-700 text-red-700 dark:text-red-300 text-sm rounded-xl px-4 py-3 mb-4">
              ❌ {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-gray-600 dark:text-gray-400 mb-1.5 uppercase tracking-wider">Email Address</label>
              <input
                type="email"
                value={form.email}
                onChange={e => setForm({ ...form, email: e.target.value })}
                required
                className="w-full border border-gray-200 dark:border-gray-600 rounded-xl px-4 py-3 text-sm bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary-400"
                placeholder="your@school.edu.in"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-gray-600 dark:text-gray-400 mb-1.5 uppercase tracking-wider">Password</label>
              <input
                type="password"
                value={form.password}
                onChange={e => setForm({ ...form, password: e.target.value })}
                required
                className="w-full border border-gray-200 dark:border-gray-600 rounded-xl px-4 py-3 text-sm bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary-400"
                placeholder="Enter your password"
              />
            </div>
            <button type="submit" disabled={loading} className="w-full bg-primary-500 text-white py-3 rounded-xl font-semibold hover:bg-primary-600 transition-colors disabled:opacity-60 mt-2">
              {loading ? 'Signing in...' : 'Sign In →'}
            </button>
          </form>

          <div className="mt-6 pt-6 border-t border-gray-100 dark:border-gray-700">
            <p className="text-xs text-gray-400 dark:text-gray-500 text-center mb-3">Demo Accounts (click to fill)</p>
            <div className="space-y-2">
              {demoLogins.map((d, i) => (
                <button key={i} onClick={() => setForm({ email: d.email, password: d.password })}
                  className={`w-full text-left px-3 py-2 rounded-lg border text-xs font-medium ${d.color} hover:opacity-80 transition-opacity`}>
                  {d.label}: {d.email}
                </button>
              ))}
            </div>
          </div>
        </div>

        <p className="text-center text-primary-200 text-xs mt-6">
          <Link to="/" className="hover:text-white">← Back to School Website</Link>
        </p>
      </div>
    </div>
  );
}
