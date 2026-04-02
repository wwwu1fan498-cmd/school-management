import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import api from '../utils/api';

export default function StudentPortal() {
  const { user } = useAuth();
  const [tab, setTab] = useState('overview');

  const tabs = [
    { id: 'overview', label: '🏠 Overview' },
    { id: 'marks', label: '📊 Marks' },
    { id: 'attendance', label: '📅 Attendance' },
    { id: 'profile', label: '👤 Profile' },
  ];

  const mockMarks = [
    { subject: 'Tamil', max: 100, obtained: 89, grade: 'A+' },
    { subject: 'English', max: 100, obtained: 82, grade: 'A' },
    { subject: 'Mathematics', max: 100, obtained: 95, grade: 'A+' },
    { subject: 'Science', max: 100, obtained: 88, grade: 'A+' },
    { subject: 'Social Science', max: 100, obtained: 76, grade: 'B+' },
  ];
  const total = mockMarks.reduce((s, m) => s + m.obtained, 0);
  const maxTotal = mockMarks.reduce((s, m) => s + m.max, 0);
  const pct = ((total / maxTotal) * 100).toFixed(1);

  const attendanceSummary = { present: 82, absent: 8, late: 4, total: 94, percentage: 87.2 };

  const gradeColor = g => {
    if (g === 'A+') return 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-300';
    if (g === 'A') return 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-300';
    if (g === 'B+') return 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-300';
    return 'bg-gray-100 text-gray-700 dark:bg-gray-700 dark:text-gray-300';
  };

  return (
    <div className="bg-gray-50 dark:bg-gray-950 min-h-screen">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-600 to-blue-800 text-white px-4 py-8">
        <div className="max-w-5xl mx-auto">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center text-3xl">🎓</div>
            <div>
              <h1 className="font-display text-2xl font-bold">{user?.name}</h1>
              <p className="text-blue-200 text-sm">Student Portal</p>
              <p className="text-blue-300 text-xs mt-0.5">Academic Year 2024–25</p>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 py-8">
        {/* Tabs */}
        <div className="flex gap-2 mb-8 overflow-x-auto pb-1">
          {tabs.map(t => (
            <button key={t.id} onClick={() => setTab(t.id)} className={`px-4 py-2 rounded-xl text-sm font-medium whitespace-nowrap transition-colors ${tab === t.id ? 'bg-blue-600 text-white shadow-sm' : 'bg-white dark:bg-gray-800 text-gray-600 dark:text-gray-300 border border-gray-200 dark:border-gray-700 hover:border-blue-300'}`}>
              {t.label}
            </button>
          ))}
        </div>

        {/* Overview */}
        {tab === 'overview' && (
          <div className="space-y-6">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {[
                { label: 'Class', value: '10A', icon: '🏫' },
                { label: 'Roll No.', value: '10A001', icon: '🔢' },
                { label: 'Percentage', value: `${pct}%`, icon: '📊' },
                { label: 'Attendance', value: `${attendanceSummary.percentage}%`, icon: '✅' },
              ].map((s, i) => (
                <div key={i} className="bg-white dark:bg-gray-800 rounded-xl p-5 shadow-sm border border-gray-100 dark:border-gray-700 text-center">
                  <div className="text-3xl mb-2">{s.icon}</div>
                  <div className="font-bold text-xl text-gray-900 dark:text-white">{s.value}</div>
                  <div className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">{s.label}</div>
                </div>
              ))}
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              {/* Recent marks preview */}
              <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-sm border border-gray-100 dark:border-gray-700">
                <h3 className="font-bold text-gray-900 dark:text-white mb-4">📊 Latest Exam — Unit Test 2</h3>
                <div className="space-y-3">
                  {mockMarks.slice(0, 3).map((m, i) => (
                    <div key={i} className="flex items-center gap-3">
                      <span className="text-sm text-gray-600 dark:text-gray-400 w-28">{m.subject}</span>
                      <div className="flex-1 bg-gray-100 dark:bg-gray-700 rounded-full h-2">
                        <div className="bg-blue-500 h-2 rounded-full transition-all" style={{ width: `${m.obtained}%` }}></div>
                      </div>
                      <span className="text-sm font-bold text-gray-900 dark:text-white w-10 text-right">{m.obtained}</span>
                      <span className={`text-xs px-2 py-0.5 rounded font-semibold ${gradeColor(m.grade)}`}>{m.grade}</span>
                    </div>
                  ))}
                </div>
                <button onClick={() => setTab('marks')} className="mt-4 text-blue-600 dark:text-blue-400 text-sm font-semibold hover:underline">View all marks →</button>
              </div>

              {/* Attendance preview */}
              <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-sm border border-gray-100 dark:border-gray-700">
                <h3 className="font-bold text-gray-900 dark:text-white mb-4">📅 Attendance — Nov 2024</h3>
                <div className="flex items-center justify-center mb-4">
                  <div className="relative w-32 h-32">
                    <svg viewBox="0 0 100 100" className="w-full h-full -rotate-90">
                      <circle cx="50" cy="50" r="40" fill="none" stroke="#e5e7eb" strokeWidth="12" />
                      <circle cx="50" cy="50" r="40" fill="none" stroke="#2563eb" strokeWidth="12"
                        strokeDasharray={`${attendanceSummary.percentage * 2.51} 251`} />
                    </svg>
                    <div className="absolute inset-0 flex flex-col items-center justify-center">
                      <span className="text-2xl font-bold text-gray-900 dark:text-white">{attendanceSummary.percentage}%</span>
                      <span className="text-xs text-gray-400">Present</span>
                    </div>
                  </div>
                </div>
                <div className="grid grid-cols-3 gap-2 text-center text-sm">
                  <div className="bg-green-50 dark:bg-green-900/20 rounded-lg p-2"><div className="font-bold text-green-700 dark:text-green-300">{attendanceSummary.present}</div><div className="text-xs text-gray-500">Present</div></div>
                  <div className="bg-red-50 dark:bg-red-900/20 rounded-lg p-2"><div className="font-bold text-red-700 dark:text-red-300">{attendanceSummary.absent}</div><div className="text-xs text-gray-500">Absent</div></div>
                  <div className="bg-yellow-50 dark:bg-yellow-900/20 rounded-lg p-2"><div className="font-bold text-yellow-700 dark:text-yellow-300">{attendanceSummary.late}</div><div className="text-xs text-gray-500">Late</div></div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Marks */}
        {tab === 'marks' && (
          <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700 overflow-hidden">
            <div className="p-6 border-b border-gray-100 dark:border-gray-700 flex justify-between items-center">
              <h3 className="font-bold text-gray-900 dark:text-white">Unit Test 2 — November 2024</h3>
              <div className="text-right">
                <div className="font-bold text-xl text-gray-900 dark:text-white">{total}/{maxTotal}</div>
                <div className="text-sm text-primary-600 dark:text-primary-400 font-semibold">{pct}% — Rank: 3</div>
              </div>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead className="bg-gray-50 dark:bg-gray-700">
                  <tr>{['Subject', 'Max Marks', 'Marks Obtained', 'Grade', 'Remarks'].map(h => <th key={h} className="text-left px-6 py-3 text-xs text-gray-500 dark:text-gray-400 font-semibold uppercase tracking-wider">{h}</th>)}</tr>
                </thead>
                <tbody>
                  {mockMarks.map((m, i) => (
                    <tr key={i} className="border-t border-gray-100 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700/50">
                      <td className="px-6 py-4 font-medium text-gray-900 dark:text-white">{m.subject}</td>
                      <td className="px-6 py-4 text-gray-500 dark:text-gray-400">{m.max}</td>
                      <td className="px-6 py-4 text-gray-900 dark:text-white font-semibold">{m.obtained}</td>
                      <td className="px-6 py-4"><span className={`px-2 py-1 rounded text-xs font-semibold ${gradeColor(m.grade)}`}>{m.grade}</span></td>
                      <td className="px-6 py-4 text-gray-400 dark:text-gray-500 text-xs">{m.obtained >= 90 ? 'Excellent' : m.obtained >= 80 ? 'Very Good' : m.obtained >= 70 ? 'Good' : 'Satisfactory'}</td>
                    </tr>
                  ))}
                </tbody>
                <tfoot className="bg-primary-50 dark:bg-primary-900/20">
                  <tr>
                    <td className="px-6 py-4 font-bold text-gray-900 dark:text-white">Total</td>
                    <td className="px-6 py-4 font-bold text-gray-900 dark:text-white">{maxTotal}</td>
                    <td className="px-6 py-4 font-bold text-primary-600 dark:text-primary-400">{total}</td>
                    <td className="px-6 py-4 font-bold text-primary-600 dark:text-primary-400">{pct}%</td>
                    <td className="px-6 py-4 font-bold text-green-600 dark:text-green-400">PASS</td>
                  </tr>
                </tfoot>
              </table>
            </div>
          </div>
        )}

        {/* Attendance */}
        {tab === 'attendance' && (
          <div className="space-y-6">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {[
                { label: 'Total Days', value: attendanceSummary.total, color: 'text-gray-900 dark:text-white', bg: 'bg-white dark:bg-gray-800' },
                { label: 'Present', value: attendanceSummary.present, color: 'text-green-600 dark:text-green-400', bg: 'bg-green-50 dark:bg-green-900/20' },
                { label: 'Absent', value: attendanceSummary.absent, color: 'text-red-600 dark:text-red-400', bg: 'bg-red-50 dark:bg-red-900/20' },
                { label: 'Percentage', value: `${attendanceSummary.percentage}%`, color: 'text-blue-600 dark:text-blue-400', bg: 'bg-blue-50 dark:bg-blue-900/20' },
              ].map((s, i) => (
                <div key={i} className={`${s.bg} rounded-xl p-5 shadow-sm border border-gray-100 dark:border-gray-700 text-center`}>
                  <div className={`font-bold text-2xl ${s.color}`}>{s.value}</div>
                  <div className="text-xs text-gray-500 dark:text-gray-400 mt-1">{s.label}</div>
                </div>
              ))}
            </div>

            <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700 p-6">
              <h3 className="font-bold text-gray-900 dark:text-white mb-4">November 2024 Calendar</h3>
              <div className="grid grid-cols-7 gap-2 text-center text-xs">
                {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(d => (
                  <div key={d} className="font-semibold text-gray-500 py-2">{d}</div>
                ))}
                {/* 3 empty days for Nov 1 starting on Friday index */}
                {[...Array(4)].map((_, i) => <div key={i}></div>)}
                {Array.from({ length: 30 }, (_, i) => {
                  const day = i + 1;
                  const isWeekend = (day + 4) % 7 === 0 || (day + 4) % 7 === 6;
                  const statuses = { 1: 'holiday', 3: 'absent', 7: 'late', 15: 'holiday', 22: 'absent' };
                  const status = isWeekend ? 'weekend' : statuses[day] || 'present';
                  const colors = { present: 'bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-300', absent: 'bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-300', late: 'bg-yellow-100 dark:bg-yellow-900/30 text-yellow-700 dark:text-yellow-300', holiday: 'bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300', weekend: 'bg-gray-50 dark:bg-gray-700 text-gray-400 dark:text-gray-500' };
                  return (
                    <div key={day} className={`rounded-lg py-2 font-medium ${colors[status]}`}>{day}</div>
                  );
                })}
              </div>
              <div className="flex gap-4 mt-4 text-xs justify-center flex-wrap">
                {[['bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-300', 'Present'], ['bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-300', 'Absent'], ['bg-yellow-100 dark:bg-yellow-900/30 text-yellow-700 dark:text-yellow-300', 'Late'], ['bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300', 'Holiday']].map(([cls, label]) => (
                  <div key={label} className="flex items-center gap-1.5">
                    <div className={`w-3 h-3 rounded ${cls}`}></div>
                    <span className="text-gray-600 dark:text-gray-400">{label}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Profile */}
        {tab === 'profile' && (
          <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700 overflow-hidden">
            <div className="bg-gradient-to-r from-blue-500 to-blue-700 p-8 text-white text-center">
              <div className="text-6xl mb-3">🎓</div>
              <h3 className="font-display text-2xl font-bold">{user?.name}</h3>
              <p className="text-blue-200">Student | Class 10A</p>
            </div>
            <div className="p-8">
              <div className="grid md:grid-cols-2 gap-6">
                {[
                  { label: 'Roll Number', value: '10A001' },
                  { label: 'Admission Number', value: 'ADM2024001' },
                  { label: 'Class & Section', value: '10 – Section A' },
                  { label: 'Date of Birth', value: '12 May 2008' },
                  { label: 'Blood Group', value: 'O+' },
                  { label: 'Email', value: user?.email },
                  { label: 'Father\'s Name', value: 'Kumar Selvam' },
                  { label: 'Mother\'s Name', value: 'Lakshmi Kumar' },
                  { label: 'Parent Phone', value: '+91 98765 01001' },
                  { label: 'Address', value: 'No.5, Gandhi Street, Eliyathur – 606201' },
                ].map((item, i) => (
                  <div key={i} className="border-b border-gray-100 dark:border-gray-700 pb-3">
                    <div className="text-xs text-gray-400 dark:text-gray-500 uppercase tracking-wider mb-1">{item.label}</div>
                    <div className="text-gray-900 dark:text-white font-medium text-sm">{item.value}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
