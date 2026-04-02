import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../utils/api';

const StatCard = ({ icon, value, label, color }) => (
  <div className={`${color} rounded-2xl p-6 text-white text-center shadow-lg`}>
    <div className="text-4xl mb-2">{icon}</div>
    <div className="text-3xl font-bold font-display">{value}</div>
    <div className="text-sm opacity-90 mt-1">{label}</div>
  </div>
);

const AnnouncementCard = ({ title, content, category, priority, date }) => {
  const priorityColors = { Urgent: 'bg-red-100 text-red-700 dark:bg-red-900 dark:text-red-300', High: 'bg-orange-100 text-orange-700 dark:bg-orange-900 dark:text-orange-300', Medium: 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900 dark:text-yellow-300', Low: 'bg-gray-100 text-gray-700 dark:bg-gray-700 dark:text-gray-300' };
  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl p-5 shadow-sm border border-gray-100 dark:border-gray-700 hover:shadow-md transition-shadow">
      <div className="flex justify-between items-start mb-3 gap-2">
        <span className="bg-primary-100 dark:bg-primary-900 text-primary-700 dark:text-primary-300 text-xs font-semibold px-2 py-1 rounded">{category}</span>
        <span className={`text-xs font-semibold px-2 py-1 rounded ${priorityColors[priority] || priorityColors.Low}`}>{priority}</span>
      </div>
      <h3 className="font-semibold text-gray-900 dark:text-white text-sm mb-2 leading-snug">{title}</h3>
      <p className="text-gray-600 dark:text-gray-400 text-xs line-clamp-2 leading-relaxed">{content}</p>
      <div className="mt-3 text-xs text-gray-400 dark:text-gray-500">{new Date(date).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}</div>
    </div>
  );
};

export default function Home() {
  const [announcements, setAnnouncements] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get('/announcements?limit=6').then(r => setAnnouncements(r.data.announcements || [])).catch(() => {}).finally(() => setLoading(false));
  }, []);

  const stats = [
    { icon: '🎓', value: '1200+', label: 'Students Enrolled', color: 'bg-gradient-to-br from-blue-500 to-blue-700' },
    { icon: '👨‍🏫', value: '45+', label: 'Expert Faculty', color: 'bg-gradient-to-br from-primary-500 to-primary-700' },
    { icon: '🏆', value: '28+', label: 'Years of Excellence', color: 'bg-gradient-to-br from-schoolGreen to-green-700' },
    { icon: '🏫', value: '100%', label: 'Board Pass Rate', color: 'bg-gradient-to-br from-purple-500 to-purple-700' },
  ];

  const quickLinks = [
    { to: '/admissions', icon: '📋', label: 'Apply Now', desc: 'Admissions open 2025-26' },
    { to: '/academics', icon: '📚', label: 'Timetable', desc: 'View class schedule' },
    { to: '/portal', icon: '🎓', label: 'Student Portal', desc: 'Check marks & attendance' },
    { to: '/gallery', icon: '🖼️', label: 'Gallery', desc: 'Photos & events' },
    { to: '/contact', icon: '📞', label: 'Contact', desc: 'Get in touch' },
    { to: '/faculty', icon: '👨‍🏫', label: 'Faculty', desc: 'Meet our teachers' },
  ];

  return (
    <div className="bg-gray-50 dark:bg-gray-950 min-h-screen">
      {/* Hero */}
      <section className="relative bg-gradient-to-br from-primary-700 via-primary-600 to-saffron overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-10 left-10 w-32 h-32 border-4 border-white rounded-full"></div>
          <div className="absolute bottom-10 right-10 w-48 h-48 border-4 border-white rounded-full"></div>
          <div className="absolute top-1/2 left-1/3 w-20 h-20 border-4 border-white rounded-full"></div>
        </div>

        <div className="max-w-7xl mx-auto px-4 py-16 md:py-24 relative z-10">
          <div className="flex flex-col lg:flex-row items-center gap-10">
            <div className="flex-1 text-center lg:text-left text-white">
              <div className="inline-block bg-white/20 backdrop-blur-sm px-4 py-1.5 rounded-full text-sm font-medium mb-4">
                🏅 Affiliated to Tamil Nadu Matriculation Board
              </div>
              <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-4 drop-shadow">
                Bharathidasan<br />
                <span className="text-yellow-200">Matric School</span>
              </h1>
              <p className="text-lg text-primary-100 mb-2 font-tamil">பாரதிதாசன் மெட்ரிக் பள்ளி</p>
              <p className="text-primary-100 text-lg mb-8 max-w-lg">
                Nurturing excellence, character & knowledge in the heart of Eliyathur since 1995. Where every child's future shines bright.
              </p>
              <div className="flex flex-wrap gap-4 justify-center lg:justify-start">
                <Link to="/admissions" className="bg-white text-primary-700 font-bold px-6 py-3 rounded-xl hover:bg-yellow-50 transition-colors shadow-lg">
                  Apply for Admission
                </Link>
                <Link to="/about" className="border-2 border-white text-white font-bold px-6 py-3 rounded-xl hover:bg-white/10 transition-colors">
                  Learn More
                </Link>
              </div>
            </div>
            <div className="flex-shrink-0">
              <div className="bg-white/10 backdrop-blur-sm rounded-3xl p-8 text-center text-white border border-white/20 shadow-2xl">
                <div className="text-7xl mb-4">🏫</div>
                <div className="font-display text-2xl font-bold mb-1">Est. 1995</div>
                <div className="text-primary-200 text-sm mb-4">Eliyathur, Tamil Nadu</div>
                <div className="grid grid-cols-2 gap-3 text-sm">
                  {[['LKG - XII', 'Classes'], ['Tamil Medium', 'Medium'], ['CBSE & State', 'Boards'], ['Co-Education', 'Type']].map(([val, key]) => (
                    <div key={key} className="bg-white/10 rounded-lg p-2">
                      <div className="font-bold text-xs">{val}</div>
                      <div className="text-primary-200 text-xs">{key}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Wave */}
        <div className="absolute bottom-0 left-0 right-0">
          <svg viewBox="0 0 1200 60" className="fill-gray-50 dark:fill-gray-950 w-full">
            <path d="M0,60 C300,0 900,60 1200,0 L1200,60 Z" />
          </svg>
        </div>
      </section>

      {/* Stats */}
      <section className="max-w-7xl mx-auto px-4 -mt-6 relative z-10">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {stats.map((s, i) => <StatCard key={i} {...s} />)}
        </div>
      </section>

      {/* About Preview */}
      <section className="max-w-7xl mx-auto px-4 py-16">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <div className="text-primary-500 font-semibold text-sm uppercase tracking-wider mb-2">About Our School</div>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
              28 Years of Shaping<br />Tomorrow's Leaders
            </h2>
            <p className="text-gray-600 dark:text-gray-400 leading-relaxed mb-4">
              Founded in 1995, Bharathidasan Matric School has been a cornerstone of quality education in Eliyathur. 
              We offer a holistic curriculum that balances academic excellence with cultural values and character development.
            </p>
            <p className="text-gray-600 dark:text-gray-400 leading-relaxed mb-6">
              Our dedicated faculty of 45+ teachers ensures personalized attention, while state-of-the-art facilities 
              provide an environment conducive to learning, creativity, and growth.
            </p>
            <div className="flex flex-wrap gap-3 mb-6">
              {['Smart Classrooms', 'Science Labs', 'Library', 'Sports Ground', 'Computer Lab', 'Art Room'].map(f => (
                <span key={f} className="bg-primary-50 dark:bg-primary-900/30 text-primary-700 dark:text-primary-300 text-sm px-3 py-1 rounded-full border border-primary-200 dark:border-primary-700">✓ {f}</span>
              ))}
            </div>
            <Link to="/about" className="inline-block bg-primary-500 text-white px-6 py-3 rounded-xl font-semibold hover:bg-primary-600 transition-colors">
              Read Our Story →
            </Link>
          </div>
          <div className="grid grid-cols-2 gap-4">
            {[
              { icon: '🎯', title: 'Our Vision', desc: 'To be the leading institution producing academically excellent and morally sound citizens.' },
              { icon: '🚀', title: 'Our Mission', desc: 'Providing quality education with modern technology while preserving cultural heritage.' },
              { icon: '💡', title: 'Innovation', desc: 'Smart classrooms and e-learning tools integrated into daily curriculum.' },
              { icon: '🤝', title: 'Values', desc: 'Instilling discipline, respect, integrity and compassion in every student.' },
            ].map((item, i) => (
              <div key={i} className="bg-white dark:bg-gray-800 rounded-xl p-5 shadow-sm border border-gray-100 dark:border-gray-700">
                <div className="text-3xl mb-3">{item.icon}</div>
                <h3 className="font-semibold text-gray-900 dark:text-white text-sm mb-2">{item.title}</h3>
                <p className="text-gray-500 dark:text-gray-400 text-xs leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Announcements */}
      <section className="bg-gradient-to-br from-primary-50 to-orange-50 dark:from-gray-900 dark:to-gray-800 py-16">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex justify-between items-center mb-8">
            <div>
              <div className="text-primary-500 font-semibold text-sm uppercase tracking-wider mb-1">Latest News</div>
              <h2 className="font-display text-3xl font-bold text-gray-900 dark:text-white">Announcements</h2>
            </div>
            <Link to="/contact" className="text-primary-600 dark:text-primary-400 font-semibold text-sm hover:underline">View All →</Link>
          </div>

          {loading ? (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
              {[1,2,3,4,5,6].map(i => <div key={i} className="bg-white dark:bg-gray-800 rounded-xl p-5 h-36 animate-pulse"></div>)}
            </div>
          ) : announcements.length > 0 ? (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
              {announcements.map(a => <AnnouncementCard key={a._id} {...a} date={a.createdAt} />)}
            </div>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
              {[
                { title: 'Annual Day Celebration 2025', content: 'Grand Annual Day on 15th February. Cultural programs, prizes, and sports awards.', category: 'Event', priority: 'High', createdAt: new Date() },
                { title: 'Half-Yearly Exam Schedule', content: 'Examinations from 20th November. Timetables issued to all students.', category: 'Exam', priority: 'Urgent', createdAt: new Date() },
                { title: 'Admissions Open 2025-26', content: 'Seats available for LKG to XII. Contact school office for details.', category: 'Admission', priority: 'High', createdAt: new Date() },
              ].map((a, i) => <AnnouncementCard key={i} {...a} date={a.createdAt} />)}
            </div>
          )}
        </div>
      </section>

      {/* Quick Links */}
      <section className="max-w-7xl mx-auto px-4 py-16">
        <div className="text-center mb-10">
          <div className="text-primary-500 font-semibold text-sm uppercase tracking-wider mb-1">Navigate</div>
          <h2 className="font-display text-3xl font-bold text-gray-900 dark:text-white">Quick Links</h2>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {quickLinks.map((ql, i) => (
            <Link key={i} to={ql.to} className="bg-white dark:bg-gray-800 rounded-xl p-5 text-center shadow-sm border border-gray-100 dark:border-gray-700 hover:shadow-md hover:border-primary-200 dark:hover:border-primary-700 transition-all group">
              <div className="text-3xl mb-2 group-hover:scale-110 transition-transform">{ql.icon}</div>
              <div className="font-semibold text-gray-900 dark:text-white text-sm mb-1">{ql.label}</div>
              <div className="text-gray-400 dark:text-gray-500 text-xs">{ql.desc}</div>
            </Link>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="bg-gradient-to-r from-primary-600 to-primary-800 py-16">
        <div className="max-w-4xl mx-auto px-4 text-center text-white">
          <h2 className="font-display text-3xl md:text-4xl font-bold mb-4">Ready to Join Our School Family?</h2>
          <p className="text-primary-100 text-lg mb-8">Admissions are now open for the academic year 2025–26. Give your child the best start in life.</p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Link to="/admissions" className="bg-white text-primary-700 font-bold px-8 py-3 rounded-xl hover:bg-yellow-50 transition-colors shadow-lg">
              Apply for Admission
            </Link>
            <Link to="/contact" className="border-2 border-white text-white font-bold px-8 py-3 rounded-xl hover:bg-white/10 transition-colors">
              Contact Us
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
