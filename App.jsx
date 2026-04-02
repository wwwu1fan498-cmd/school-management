import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import api from '../utils/api';

const StatCard = ({ icon, value, label, color, to }) => (
  <Link to={to || '#'} className={`${color} rounded-2xl p-6 text-white shadow-md hover:shadow-lg transition-shadow`}>
    <div className="flex justify-between items-start">
      <div>
        <div className="text-3xl font-bold font-display">{value}</div>
        <div className="text-sm opacity-90 mt-1">{label}</div>
      </div>
      <div className="text-4xl opacity-80">{icon}</div>
    </div>
  </Link>
);

export default function AdminDashboard() {
  const { user } = useAuth();
  const [tab, setTab] = useState('overview');
  const [students, setStudents] = useState([]);
  const [teachers, setTeachers] = useState([]);
  const [announcements, setAnnouncements] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [annForm, setAnnForm] = useState({ title: '', content: '', category: 'General', priority: 'Medium' });
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    const load = async () => {
      try {
        const [s, t, a] = await Promise.all([
          api.get('/students').catch(() => ({ data: { students: [] } })),
          api.get('/teachers').catch(() => ({ data: { teachers: [] } })),
          api.get('/announcements').catch(() => ({ data: { announcements: [] } })),
        ]);
        setStudents(s.data.students || []);
        setTeachers(t.data.teachers || []);
        setAnnouncements(a.data.announcements || []);
      } catch {} finally { setLoading(false); }
    };
    load();
  }, []);

  const tabs = [
    { id: 'overview', label: '📊 Overview' },
    { id: 'students', label: '🎓 Students' },
    { id: 'teachers', label: '👨‍🏫 Teachers' },
    { id: 'announcements', label: '📢 Announcements' },
  ];

  const filteredStudents = students.filter(s =>
    s.name?.toLowerCase().includes(search.toLowerCase()) ||
    s.rollNumber?.toLowerCase().includes(search.toLowerCase()) ||
    s.class?.toLowerCase().includes(search.toLowerCase())
  );

  const submitAnnouncement = async e => {
    e.preventDefault();
    setSaving(true);
    try {
      const { data } = await api.post('/announcements', annForm);
      setAnnouncements(prev => [data.announcement, ...prev]);
      setAnnForm({ title: '', content: '', category: 'General', priority: 'Medium' });
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to save');
    } finally { setSaving(false); }
  };

  const deleteAnnouncement = async id => {
    if (!window.confirm('Remove this announcement?')) return;
    try {
      await api.delete(`/announcements/${id}`);
      setAnnouncements(prev => prev.filter(a => a._id !== id));
    } catch {}
  };

  return (
    <div className="bg-gray-50 dark:bg-gray-950 min-h-screen">
      {/* Header */}
      <div className="bg-gradient-to-r from-primary-700 to-primary-900 text-white px-4 py-8">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 bg-white/20 rounded-full flex items-center justify-center text-2xl">🔐</div>
            <div>
              <h1 className="font-display text-2xl font-bold">Admin Dashboard</h1>
              <p className="text-primary-200 text-sm">Welcome back, {user?.name} · Bharathidasan Matric School</p>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Tabs */}
        <div className="flex gap-2 mb-8 overflow-x-auto pb-1">
          {tabs.map(t => (
            <button key={t.id} onClick={() => setTab(t.id)} className={`px-4 py-2 rounded-xl text-sm font-medium whitespace-nowrap transition-colors ${tab === t.id ? 'bg-primary-500 text-white shadow-sm' : 'bg-white dark:bg-gray-800 text-gray-600 dark:text-gray-300 border border-gray-200 dark:border-gray-700 hover:border-primary-300'}`}>
              {t.label}
            </button>
          ))}
        </div>

        {/* Overview */}
        {tab === 'overview' && (
          <div className="space-y-8">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              <StatCard icon="🎓" value={loading ? '...' : students.length} label="Total Students" color="bg-gradient-to-br from-blue-500 to-blue-700" />
              <StatCard icon="👨‍🏫" value={loading ? '...' : teachers.length} label="Faculty Members" color="bg-gradient-to-br from-primary-500 to-primary-700" />
              <StatCard icon="📢" value={loading ? '...' : announcements.length} label="Announcements" color="bg-gradient-to-br from-purple-500 to-purple-700" />
              <StatCard icon="🏆" value="100%" label="Board Pass Rate" color="bg-gradient-to-br from-green-500 to-green-700" />
            </div>

            {/* Recent students */}
            <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700 overflow-hidden">
              <div className="px-6 py-4 border-b border-gray-100 dark:border-gray-700 flex justify-between items-center">
                <h3 className="font-bold text-gray-900 dark:text-white">Recent Students</h3>
                <button onClick={() => setTab('students')} className="text-primary-600 dark:text-primary-400 text-sm hover:underline">View All →</button>
              </div>
              {loading ? (
                <div className="p-6 text-center text-gray-400">Loading...</div>
              ) : students.length > 0 ? (
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead className="bg-gray-50 dark:bg-gray-700">
                      <tr>{['Name', 'Roll No.', 'Class', 'Gender', 'Status'].map(h => <th key={h} className="text-left px-6 py-3 text-xs text-gray-500 dark:text-gray-400 font-semibold uppercase tracking-wider">{h}</th>)}</tr>
                    </thead>
                    <tbody>
                      {students.slice(0, 5).map((s, i) => (
                        <tr key={i} className="border-t border-gray-100 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700/50">
                          <td className="px-6 py-3 font-medium text-gray-900 dark:text-white">{s.name}</td>
                          <td className="px-6 py-3 text-gray-500 dark:text-gray-400">{s.rollNumber}</td>
                          <td className="px-6 py-3 text-gray-500 dark:text-gray-400">{s.class}</td>
                          <td className="px-6 py-3 text-gray-500 dark:text-gray-400">{s.gender}</td>
                          <td className="px-6 py-3"><span className="bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-300 text-xs px-2 py-1 rounded font-semibold">Active</span></td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              ) : (
                <div className="p-6 text-center text-gray-400">No students yet. <button onClick={() => setTab('students')} className="text-primary-500 hover:underline">Add students</button></div>
              )}
            </div>

            {/* Quick actions */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {[
                { icon: '➕', label: 'Add Student', action: () => setTab('students') },
                { icon: '📢', label: 'New Announcement', action: () => setTab('announcements') },
                { icon: '📊', label: 'Update Marks', action: () => {} },
                { icon: '📅', label: 'Mark Attendance', action: () => {} },
              ].map((a, i) => (
                <button key={i} onClick={a.action} className="bg-white dark:bg-gray-800 rounded-xl p-5 shadow-sm border border-gray-100 dark:border-gray-700 hover:border-primary-200 dark:hover:border-primary-700 transition-all text-center group">
                  <div className="text-3xl mb-2 group-hover:scale-110 transition-transform">{a.icon}</div>
                  <div className="text-sm font-semibold text-gray-900 dark:text-white">{a.label}</div>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Students */}
        {tab === 'students' && (
          <div>
            <div className="flex flex-col sm:flex-row gap-4 mb-6 justify-between items-start sm:items-center">
              <h2 className="font-display text-xl font-bold text-gray-900 dark:text-white">Student Management</h2>
              <div className="flex gap-3 w-full sm:w-auto">
                <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search students..." className="flex-1 sm:w-64 border border-gray-200 dark:border-gray-600 rounded-xl px-4 py-2 text-sm bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary-400" />
              </div>
            </div>

            <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700 overflow-hidden">
              {loading ? (
                <div className="p-8 text-center text-gray-400">Loading students...</div>
              ) : filteredStudents.length > 0 ? (
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead className="bg-gray-50 dark:bg-gray-700">
                      <tr>{['Name', 'Roll No.', 'Admission No.', 'Class', 'Gender', 'Parent Phone', 'Actions'].map(h => <th key={h} className="text-left px-4 py-3 text-xs text-gray-500 dark:text-gray-400 font-semibold uppercase tracking-wider">{h}</th>)}</tr>
                    </thead>
                    <tbody>
                      {filteredStudents.map((s, i) => (
                        <tr key={i} className="border-t border-gray-100 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700/50">
                          <td className="px-4 py-3 font-medium text-gray-900 dark:text-white">{s.name}</td>
                          <td className="px-4 py-3 text-gray-500 dark:text-gray-400">{s.rollNumber}</td>
                          <td className="px-4 py-3 text-gray-500 dark:text-gray-400">{s.admissionNumber}</td>
                          <td className="px-4 py-3 text-gray-500 dark:text-gray-400">{s.class}</td>
                          <td className="px-4 py-3 text-gray-500 dark:text-gray-400">{s.gender}</td>
                          <td className="px-4 py-3 text-gray-500 dark:text-gray-400">{s.parentInfo?.fatherPhone || '–'}</td>
                          <td className="px-4 py-3">
                            <div className="flex gap-2">
                              <button className="text-blue-600 dark:text-blue-400 hover:underline text-xs">Edit</button>
                              <button className="text-red-500 dark:text-red-400 hover:underline text-xs">Remove</button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              ) : (
                <div className="p-8 text-center text-gray-400">
                  <div className="text-5xl mb-3">🎓</div>
                  <p>{search ? 'No students match your search.' : 'No students added yet. Run the seed script or add via API.'}</p>
                </div>
              )}
            </div>
          </div>
        )}

        {/* Teachers */}
        {tab === 'teachers' && (
          <div>
            <h2 className="font-display text-xl font-bold text-gray-900 dark:text-white mb-6">Faculty Management</h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
              {loading ? (
                [1,2,3].map(i => <div key={i} className="bg-white dark:bg-gray-800 rounded-xl h-36 animate-pulse"></div>)
              ) : teachers.length > 0 ? teachers.map((t, i) => (
                <div key={i} className="bg-white dark:bg-gray-800 rounded-xl p-5 shadow-sm border border-gray-100 dark:border-gray-700">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="text-3xl">👨‍🏫</div>
                    <div>
                      <div className="font-semibold text-gray-900 dark:text-white text-sm">{t.name}</div>
                      <div className="text-xs text-primary-600 dark:text-primary-400">{t.designation}</div>
                    </div>
                  </div>
                  <div className="text-xs text-gray-500 dark:text-gray-400 space-y-1">
                    <div>Dept: {t.department}</div>
                    <div>Subjects: {(t.subjects || []).join(', ')}</div>
                    <div>Experience: {t.experience} years</div>
                  </div>
                </div>
              )) : (
                <div className="col-span-3 p-8 text-center text-gray-400 bg-white dark:bg-gray-800 rounded-xl">
                  <div className="text-5xl mb-3">👨‍🏫</div>
                  <p>No teachers found. Run the seed script to populate sample data.</p>
                </div>
              )}
            </div>
          </div>
        )}

        {/* Announcements */}
        {tab === 'announcements' && (
          <div className="grid lg:grid-cols-2 gap-8">
            {/* Form */}
            <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700 p-6">
              <h3 className="font-bold text-gray-900 dark:text-white mb-4">📢 New Announcement</h3>
              <form onSubmit={submitAnnouncement} className="space-y-4">
                <div>
                  <label className="block text-xs font-semibold text-gray-600 dark:text-gray-400 mb-1 uppercase tracking-wider">Title *</label>
                  <input value={annForm.title} onChange={e => setAnnForm({ ...annForm, title: e.target.value })} required className="w-full border border-gray-200 dark:border-gray-600 rounded-lg px-3 py-2.5 text-sm bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary-400" placeholder="Announcement title" />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-gray-600 dark:text-gray-400 mb-1 uppercase tracking-wider">Category</label>
                    <select value={annForm.category} onChange={e => setAnnForm({ ...annForm, category: e.target.value })} className="w-full border border-gray-200 dark:border-gray-600 rounded-lg px-3 py-2.5 text-sm bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary-400">
                      {['General', 'Exam', 'Holiday', 'Event', 'Fee', 'Admission', 'Sports', 'Cultural'].map(c => <option key={c}>{c}</option>)}
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-gray-600 dark:text-gray-400 mb-1 uppercase tracking-wider">Priority</label>
                    <select value={annForm.priority} onChange={e => setAnnForm({ ...annForm, priority: e.target.value })} className="w-full border border-gray-200 dark:border-gray-600 rounded-lg px-3 py-2.5 text-sm bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary-400">
                      {['Low', 'Medium', 'High', 'Urgent'].map(p => <option key={p}>{p}</option>)}
                    </select>
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-600 dark:text-gray-400 mb-1 uppercase tracking-wider">Content *</label>
                  <textarea value={annForm.content} onChange={e => setAnnForm({ ...annForm, content: e.target.value })} required rows={4} className="w-full border border-gray-200 dark:border-gray-600 rounded-lg px-3 py-2.5 text-sm bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary-400 resize-none" placeholder="Write announcement content..." />
                </div>
                <button type="submit" disabled={saving} className="w-full bg-primary-500 text-white py-2.5 rounded-lg font-semibold hover:bg-primary-600 transition-colors disabled:opacity-60 text-sm">
                  {saving ? 'Publishing...' : 'Publish Announcement 📤'}
                </button>
              </form>
            </div>

            {/* List */}
            <div className="space-y-3">
              <h3 className="font-bold text-gray-900 dark:text-white">Active Announcements ({announcements.length})</h3>
              {announcements.length === 0 ? (
                <div className="bg-white dark:bg-gray-800 rounded-xl p-8 text-center text-gray-400 border border-gray-100 dark:border-gray-700">
                  <div className="text-4xl mb-2">📢</div>
                  <p className="text-sm">No announcements yet.</p>
                </div>
              ) : announcements.map((a, i) => (
                <div key={i} className="bg-white dark:bg-gray-800 rounded-xl p-4 shadow-sm border border-gray-100 dark:border-gray-700">
                  <div className="flex justify-between items-start gap-2">
                    <div className="flex-1">
                      <div className="flex gap-2 mb-1 flex-wrap">
                        <span className="bg-primary-100 dark:bg-primary-900/30 text-primary-700 dark:text-primary-300 text-xs px-2 py-0.5 rounded">{a.category}</span>
                        <span className={`text-xs px-2 py-0.5 rounded ${a.priority === 'Urgent' ? 'bg-red-100 text-red-700' : a.priority === 'High' ? 'bg-orange-100 text-orange-700' : 'bg-gray-100 text-gray-600'}`}>{a.priority}</span>
                      </div>
                      <div className="font-semibold text-gray-900 dark:text-white text-sm">{a.title}</div>
                      <div className="text-gray-500 dark:text-gray-400 text-xs mt-1 line-clamp-2">{a.content}</div>
                    </div>
                    <button onClick={() => deleteAnnouncement(a._id)} className="text-red-400 hover:text-red-600 text-lg flex-shrink-0">×</button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
