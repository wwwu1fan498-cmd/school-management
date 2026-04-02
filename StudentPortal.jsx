import React, { useState } from 'react';
import api from '../utils/api';

export function Admissions() {
  const [form, setForm] = useState({ studentName: '', dob: '', gender: '', class: '', parentName: '', phone: '', email: '', address: '', previousSchool: '' });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async e => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => { setSubmitted(true); setLoading(false); }, 1200);
  };

  return (
    <div className="bg-gray-50 dark:bg-gray-950 min-h-screen">
      <div className="bg-gradient-to-r from-primary-700 to-primary-500 text-white py-16 px-4 text-center">
        <div className="text-sm uppercase tracking-widest text-primary-200 mb-2">Join Our School</div>
        <h1 className="font-display text-4xl md:text-5xl font-bold mb-3">Admissions 2025–26</h1>
        <p className="text-primary-100 max-w-2xl mx-auto">Limited seats available. Apply early to secure your child's future.</p>
      </div>

      <div className="max-w-6xl mx-auto px-4 py-16">
        <div className="grid lg:grid-cols-2 gap-12">
          {/* Info */}
          <div>
            <h2 className="font-display text-2xl font-bold text-gray-900 dark:text-white mb-6">Admission Information</h2>

            <div className="space-y-4 mb-8">
              {[
                { icon: '📅', title: 'Application Period', info: 'January 1 – April 30, 2025' },
                { icon: '📋', title: 'Classes Available', info: 'LKG, UKG, Std I to XII' },
                { icon: '📝', title: 'Entrance Test', info: 'Std VI and above (optional)' },
                { icon: '💰', title: 'Application Fee', info: '₹500 (non-refundable)' },
                { icon: '📞', title: 'Enquiry', info: '+91 98765 43210' },
              ].map((item, i) => (
                <div key={i} className="flex gap-4 bg-white dark:bg-gray-800 rounded-xl p-4 shadow-sm border border-gray-100 dark:border-gray-700">
                  <span className="text-2xl">{item.icon}</span>
                  <div>
                    <div className="font-semibold text-gray-900 dark:text-white text-sm">{item.title}</div>
                    <div className="text-gray-600 dark:text-gray-400 text-sm">{item.info}</div>
                  </div>
                </div>
              ))}
            </div>

            <h3 className="font-semibold text-gray-900 dark:text-white mb-3">Documents Required</h3>
            <ul className="space-y-2">
              {['Birth Certificate (original + copy)', 'Previous school Transfer Certificate', 'Report card of previous year', 'Aadhaar card of child and parents', '4 passport-size photographs', 'Community Certificate (if applicable)', 'Medical fitness certificate'].map((doc, i) => (
                <li key={i} className="flex gap-2 text-sm text-gray-600 dark:text-gray-400">
                  <span className="text-primary-500 font-bold mt-0.5">•</span>{doc}
                </li>
              ))}
            </ul>

            <div className="mt-8 bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-700 rounded-xl p-4">
              <div className="font-semibold text-yellow-800 dark:text-yellow-200 mb-1">⚠️ Important Note</div>
              <p className="text-yellow-700 dark:text-yellow-300 text-sm">Submission of application does not guarantee admission. Selection is based on availability of seats and merit.</p>
            </div>
          </div>

          {/* Form */}
          <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg border border-gray-100 dark:border-gray-700 p-8">
            {submitted ? (
              <div className="text-center py-10">
                <div className="text-6xl mb-4">🎉</div>
                <h3 className="font-display text-2xl font-bold text-gray-900 dark:text-white mb-2">Application Submitted!</h3>
                <p className="text-gray-600 dark:text-gray-400 mb-4">Thank you for applying to Bharathidasan Matric School. We will contact you within 3 working days.</p>
                <button onClick={() => setSubmitted(false)} className="bg-primary-500 text-white px-6 py-2 rounded-lg font-semibold hover:bg-primary-600 transition-colors">
                  Submit Another
                </button>
              </div>
            ) : (
              <>
                <h2 className="font-display text-2xl font-bold text-gray-900 dark:text-white mb-6">Apply Online</h2>
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="col-span-2">
                      <label className="block text-xs font-semibold text-gray-600 dark:text-gray-400 mb-1 uppercase tracking-wider">Student Full Name *</label>
                      <input name="studentName" value={form.studentName} onChange={handleChange} required className="w-full border border-gray-200 dark:border-gray-600 rounded-lg px-3 py-2.5 text-sm bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary-400" placeholder="Enter student name" />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-gray-600 dark:text-gray-400 mb-1 uppercase tracking-wider">Date of Birth *</label>
                      <input type="date" name="dob" value={form.dob} onChange={handleChange} required className="w-full border border-gray-200 dark:border-gray-600 rounded-lg px-3 py-2.5 text-sm bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary-400" />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-gray-600 dark:text-gray-400 mb-1 uppercase tracking-wider">Gender *</label>
                      <select name="gender" value={form.gender} onChange={handleChange} required className="w-full border border-gray-200 dark:border-gray-600 rounded-lg px-3 py-2.5 text-sm bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary-400">
                        <option value="">Select</option>
                        <option>Male</option><option>Female</option><option>Other</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-gray-600 dark:text-gray-400 mb-1 uppercase tracking-wider">Applying for Class *</label>
                      <select name="class" value={form.class} onChange={handleChange} required className="w-full border border-gray-200 dark:border-gray-600 rounded-lg px-3 py-2.5 text-sm bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary-400">
                        <option value="">Select Class</option>
                        {['LKG', 'UKG', ...Array.from({length: 12}, (_, i) => `Std ${i+1}`)].map(c => <option key={c}>{c}</option>)}
                      </select>
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-gray-600 dark:text-gray-400 mb-1 uppercase tracking-wider">Parent/Guardian Name *</label>
                      <input name="parentName" value={form.parentName} onChange={handleChange} required className="w-full border border-gray-200 dark:border-gray-600 rounded-lg px-3 py-2.5 text-sm bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary-400" placeholder="Parent name" />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-gray-600 dark:text-gray-400 mb-1 uppercase tracking-wider">Phone Number *</label>
                      <input type="tel" name="phone" value={form.phone} onChange={handleChange} required className="w-full border border-gray-200 dark:border-gray-600 rounded-lg px-3 py-2.5 text-sm bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary-400" placeholder="10-digit mobile" />
                    </div>
                    <div className="col-span-2">
                      <label className="block text-xs font-semibold text-gray-600 dark:text-gray-400 mb-1 uppercase tracking-wider">Email Address</label>
                      <input type="email" name="email" value={form.email} onChange={handleChange} className="w-full border border-gray-200 dark:border-gray-600 rounded-lg px-3 py-2.5 text-sm bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary-400" placeholder="parent@email.com" />
                    </div>
                    <div className="col-span-2">
                      <label className="block text-xs font-semibold text-gray-600 dark:text-gray-400 mb-1 uppercase tracking-wider">Address</label>
                      <textarea name="address" value={form.address} onChange={handleChange} rows={2} className="w-full border border-gray-200 dark:border-gray-600 rounded-lg px-3 py-2.5 text-sm bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary-400" placeholder="Full address" />
                    </div>
                    <div className="col-span-2">
                      <label className="block text-xs font-semibold text-gray-600 dark:text-gray-400 mb-1 uppercase tracking-wider">Previous School</label>
                      <input name="previousSchool" value={form.previousSchool} onChange={handleChange} className="w-full border border-gray-200 dark:border-gray-600 rounded-lg px-3 py-2.5 text-sm bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary-400" placeholder="School name (if applicable)" />
                    </div>
                  </div>
                  <button type="submit" disabled={loading} className="w-full bg-primary-500 text-white py-3 rounded-xl font-semibold hover:bg-primary-600 transition-colors disabled:opacity-60 mt-2">
                    {loading ? 'Submitting...' : 'Submit Application 📤'}
                  </button>
                </form>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export function Academics() {
  const departments = [
    { name: 'Mathematics', icon: '➗', subjects: ['Algebra', 'Geometry', 'Calculus', 'Statistics'], color: 'bg-blue-50 dark:bg-blue-900/20 border-blue-200 dark:border-blue-700' },
    { name: 'Science', icon: '🔬', subjects: ['Physics', 'Chemistry', 'Biology', 'Environmental Science'], color: 'bg-green-50 dark:bg-green-900/20 border-green-200 dark:border-green-700' },
    { name: 'Languages', icon: '📝', subjects: ['Tamil', 'English', 'Hindi', 'Sanskrit'], color: 'bg-yellow-50 dark:bg-yellow-900/20 border-yellow-200 dark:border-yellow-700' },
    { name: 'Social Studies', icon: '🌍', subjects: ['History', 'Geography', 'Civics', 'Economics'], color: 'bg-orange-50 dark:bg-orange-900/20 border-orange-200 dark:border-orange-700' },
    { name: 'Computer Science', icon: '💻', subjects: ['Programming', 'Web Design', 'Database', 'AI Basics'], color: 'bg-purple-50 dark:bg-purple-900/20 border-purple-200 dark:border-purple-700' },
    { name: 'Arts & Physical', icon: '🎨', subjects: ['Fine Arts', 'Music', 'Physical Education', 'Yoga'], color: 'bg-pink-50 dark:bg-pink-900/20 border-pink-200 dark:border-pink-700' },
  ];

  const timetable = [
    { time: '8:00 – 8:20 AM', period: 'Morning Assembly & Prayer' },
    { time: '8:20 – 9:05 AM', period: 'Period 1' },
    { time: '9:05 – 9:50 AM', period: 'Period 2' },
    { time: '9:50 – 10:35 AM', period: 'Period 3' },
    { time: '10:35 – 10:50 AM', period: '☕ Break' },
    { time: '10:50 – 11:35 AM', period: 'Period 4' },
    { time: '11:35 – 12:20 PM', period: 'Period 5' },
    { time: '12:20 – 1:00 PM', period: '🍽️ Lunch Break' },
    { time: '1:00 – 1:45 PM', period: 'Period 6' },
    { time: '1:45 – 2:30 PM', period: 'Period 7' },
    { time: '2:30 – 3:00 PM', period: 'Activity / Games' },
    { time: '3:00 PM', period: '🏫 School Dispersal' },
  ];

  return (
    <div className="bg-gray-50 dark:bg-gray-950 min-h-screen">
      <div className="bg-gradient-to-r from-primary-700 to-primary-500 text-white py-16 px-4 text-center">
        <div className="text-sm uppercase tracking-widest text-primary-200 mb-2">Learning</div>
        <h1 className="font-display text-4xl md:text-5xl font-bold mb-3">Academics</h1>
        <p className="text-primary-100 max-w-2xl mx-auto">Comprehensive curriculum from LKG to XII with a focus on excellence</p>
      </div>

      <div className="max-w-6xl mx-auto px-4 py-16">
        {/* Curriculum overview */}
        <div className="grid md:grid-cols-3 gap-6 mb-16">
          {[
            { label: 'Primary (LKG–V)', icon: '🌱', desc: 'Play-based learning with foundational skills in literacy, numeracy, and creativity.' },
            { label: 'Middle School (VI–VIII)', icon: '📖', desc: 'Subject-based learning with introduction to science labs, social studies and languages.' },
            { label: 'High & Higher Sec. (IX–XII)', icon: '🎓', desc: 'Board-focused curriculum with elective streams: Science, Commerce, and Arts.' },
          ].map((s, i) => (
            <div key={i} className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-sm border border-gray-100 dark:border-gray-700 text-center">
              <div className="text-4xl mb-3">{s.icon}</div>
              <h3 className="font-bold text-gray-900 dark:text-white mb-2">{s.label}</h3>
              <p className="text-gray-500 dark:text-gray-400 text-sm">{s.desc}</p>
            </div>
          ))}
        </div>

        {/* Departments */}
        <div className="mb-16">
          <div className="text-center mb-8">
            <div className="text-primary-500 font-semibold text-sm uppercase tracking-wider mb-2">What We Teach</div>
            <h2 className="font-display text-3xl font-bold text-gray-900 dark:text-white">Departments</h2>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {departments.map((dept, i) => (
              <div key={i} className={`rounded-xl p-5 border ${dept.color}`}>
                <div className="flex items-center gap-3 mb-3">
                  <span className="text-2xl">{dept.icon}</span>
                  <h3 className="font-bold text-gray-900 dark:text-white">{dept.name}</h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  {dept.subjects.map(s => (
                    <span key={s} className="bg-white dark:bg-gray-700 text-gray-700 dark:text-gray-300 text-xs px-2 py-1 rounded border border-gray-200 dark:border-gray-600">{s}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Timetable */}
        <div>
          <div className="text-center mb-8">
            <div className="text-primary-500 font-semibold text-sm uppercase tracking-wider mb-2">Daily Schedule</div>
            <h2 className="font-display text-3xl font-bold text-gray-900 dark:text-white">School Timetable</h2>
          </div>
          <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700 overflow-hidden">
            <div className="bg-primary-600 text-white px-6 py-3 grid grid-cols-2 text-sm font-semibold">
              <span>Time</span><span>Activity</span>
            </div>
            {timetable.map((row, i) => (
              <div key={i} className={`px-6 py-3 grid grid-cols-2 text-sm border-b border-gray-100 dark:border-gray-700 last:border-0 ${row.period.includes('Break') || row.period.includes('Lunch') || row.period.includes('Assembly') || row.period.includes('Dispersal') ? 'bg-primary-50 dark:bg-primary-900/20 font-medium text-primary-700 dark:text-primary-300' : 'text-gray-700 dark:text-gray-300'}`}>
                <span className="font-mono text-xs">{row.time}</span>
                <span>{row.period}</span>
              </div>
            ))}
          </div>
          <p className="text-center text-gray-500 dark:text-gray-400 text-xs mt-3">School hours: Monday to Saturday, 8:00 AM – 3:00 PM</p>
        </div>
      </div>
    </div>
  );
}

export function Faculty() {
  const [search, setSearch] = useState('');
  const [dept, setDept] = useState('All');

  const faculty = [
    { name: 'R. Meenakshisundaram', role: 'Principal', dept: 'Administration', exp: '25 yrs', icon: '👨‍💼', subjects: 'Mathematics', email: 'principal@bharathidasanschool.edu.in' },
    { name: 'S. Kavitha', role: 'Senior Teacher', dept: 'Science', exp: '15 yrs', icon: '👩‍🏫', subjects: 'Physics & Chemistry', email: 'kavitha@bharathidasanschool.edu.in' },
    { name: 'P. Rajendran', role: 'Teacher', dept: 'Mathematics', exp: '10 yrs', icon: '👨‍🏫', subjects: 'Mathematics', email: 'rajendran@bharathidasanschool.edu.in' },
    { name: 'M. Selvi', role: 'Teacher', dept: 'Tamil', exp: '12 yrs', icon: '👩‍🏫', subjects: 'Tamil & Social Science', email: 'selvi@bharathidasanschool.edu.in' },
    { name: 'K. Anbarasan', role: 'Teacher', dept: 'English', exp: '8 yrs', icon: '👨‍🏫', subjects: 'English', email: 'anbarasan@bharathidasanschool.edu.in' },
    { name: 'V. Sumathi', role: 'Teacher', dept: 'Science', exp: '9 yrs', icon: '👩‍🏫', subjects: 'Biology', email: 'sumathi@bharathidasanschool.edu.in' },
    { name: 'N. Murugan', role: 'Teacher', dept: 'Computer Science', exp: '6 yrs', icon: '👨‍🏫', subjects: 'Computer Science', email: 'murugan@bharathidasanschool.edu.in' },
    { name: 'T. Padmavathi', role: 'Teacher', dept: 'Arts', exp: '11 yrs', icon: '👩‍🏫', subjects: 'Fine Arts & Music', email: 'padmavathi@bharathidasanschool.edu.in' },
  ];

  const depts = ['All', ...new Set(faculty.map(f => f.dept))];
  const filtered = faculty.filter(f => {
    const matchDept = dept === 'All' || f.dept === dept;
    const matchSearch = f.name.toLowerCase().includes(search.toLowerCase()) || f.subjects.toLowerCase().includes(search.toLowerCase());
    return matchDept && matchSearch;
  });

  return (
    <div className="bg-gray-50 dark:bg-gray-950 min-h-screen">
      <div className="bg-gradient-to-r from-primary-700 to-primary-500 text-white py-16 px-4 text-center">
        <div className="text-sm uppercase tracking-widest text-primary-200 mb-2">Our Team</div>
        <h1 className="font-display text-4xl md:text-5xl font-bold mb-3">Faculty</h1>
        <p className="text-primary-100 max-w-2xl mx-auto">Meet our dedicated team of educators shaping the future</p>
      </div>

      <div className="max-w-6xl mx-auto px-4 py-16">
        <div className="flex flex-col sm:flex-row gap-4 mb-8">
          <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search by name or subject..." className="flex-1 border border-gray-200 dark:border-gray-600 rounded-xl px-4 py-2.5 text-sm bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary-400" />
          <div className="flex gap-2 flex-wrap">
            {depts.map(d => (
              <button key={d} onClick={() => setDept(d)} className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors ${dept === d ? 'bg-primary-500 text-white' : 'bg-white dark:bg-gray-800 text-gray-600 dark:text-gray-300 border border-gray-200 dark:border-gray-600 hover:border-primary-300'}`}>
                {d}
              </button>
            ))}
          </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-5">
          {filtered.map((f, i) => (
            <div key={i} className="bg-white dark:bg-gray-800 rounded-2xl overflow-hidden shadow-sm border border-gray-100 dark:border-gray-700 hover:shadow-md transition-shadow">
              <div className="bg-gradient-to-br from-primary-500 to-primary-700 p-6 text-center">
                <div className="text-5xl mb-2">{f.icon}</div>
                <div className="text-white font-bold text-sm">{f.name}</div>
                <div className="text-primary-200 text-xs">{f.role}</div>
              </div>
              <div className="p-4">
                <div className="space-y-2">
                  <div className="flex justify-between text-xs">
                    <span className="text-gray-500 dark:text-gray-400">Department</span>
                    <span className="text-gray-900 dark:text-white font-medium">{f.dept}</span>
                  </div>
                  <div className="flex justify-between text-xs">
                    <span className="text-gray-500 dark:text-gray-400">Subject(s)</span>
                    <span className="text-gray-900 dark:text-white font-medium text-right">{f.subjects}</span>
                  </div>
                  <div className="flex justify-between text-xs">
                    <span className="text-gray-500 dark:text-gray-400">Experience</span>
                    <span className="text-primary-600 dark:text-primary-400 font-semibold">{f.exp}</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {filtered.length === 0 && (
          <div className="text-center py-16 text-gray-400 dark:text-gray-500">
            <div className="text-5xl mb-3">🔍</div>
            <p>No faculty found matching your search.</p>
          </div>
        )}
      </div>
    </div>
  );
}
