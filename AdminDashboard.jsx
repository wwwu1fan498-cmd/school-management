import React, { useState, useEffect } from 'react';
import api from '../utils/api';

export function Gallery() {
  const [filter, setFilter] = useState('All');
  const categories = ['All', 'Academic', 'Sports', 'Cultural', 'Annual Day', 'Science Fair', 'Infrastructure'];

  const photos = [
    { title: 'Annual Day 2024', category: 'Annual Day', emoji: '🎭', color: 'from-purple-400 to-pink-400' },
    { title: 'Science Exhibition', category: 'Science Fair', emoji: '🔬', color: 'from-blue-400 to-cyan-400' },
    { title: 'Sports Day', category: 'Sports', emoji: '🏆', color: 'from-green-400 to-teal-400' },
    { title: 'Smart Classroom', category: 'Infrastructure', emoji: '🖥️', color: 'from-orange-400 to-yellow-400' },
    { title: 'Cultural Program', category: 'Cultural', emoji: '🎵', color: 'from-pink-400 to-red-400' },
    { title: 'Republic Day', category: 'Academic', emoji: '🇮🇳', color: 'from-saffron to-green-500' },
    { title: 'Cricket Tournament', category: 'Sports', emoji: '🏏', color: 'from-lime-400 to-green-500' },
    { title: 'Dance Performance', category: 'Cultural', emoji: '💃', color: 'from-violet-400 to-purple-500' },
    { title: 'Science Lab', category: 'Infrastructure', emoji: '⚗️', color: 'from-sky-400 to-blue-500' },
    { title: 'Prize Distribution', category: 'Annual Day', emoji: '🏅', color: 'from-amber-400 to-orange-500' },
    { title: 'Yoga Day', category: 'Sports', emoji: '🧘', color: 'from-emerald-400 to-teal-500' },
    { title: 'Classroom Activity', category: 'Academic', emoji: '✏️', color: 'from-rose-400 to-pink-500' },
  ];

  const filtered = filter === 'All' ? photos : photos.filter(p => p.category === filter);

  return (
    <div className="bg-gray-50 dark:bg-gray-950 min-h-screen">
      <div className="bg-gradient-to-r from-primary-700 to-primary-500 text-white py-16 px-4 text-center">
        <div className="text-sm uppercase tracking-widest text-primary-200 mb-2">Memories</div>
        <h1 className="font-display text-4xl md:text-5xl font-bold mb-3">Gallery</h1>
        <p className="text-primary-100 max-w-2xl mx-auto">Capturing moments of learning, celebration, and achievement</p>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="flex gap-2 flex-wrap justify-center mb-8">
          {categories.map(c => (
            <button key={c} onClick={() => setFilter(c)} className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${filter === c ? 'bg-primary-500 text-white' : 'bg-white dark:bg-gray-800 text-gray-600 dark:text-gray-300 border border-gray-200 dark:border-gray-600 hover:border-primary-300'}`}>
              {c}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {filtered.map((photo, i) => (
            <div key={i} className={`bg-gradient-to-br ${photo.color} rounded-2xl overflow-hidden shadow-sm hover:shadow-lg transition-shadow cursor-pointer group`}>
              <div className="aspect-square flex flex-col items-center justify-center p-6">
                <div className="text-6xl group-hover:scale-125 transition-transform duration-300">{photo.emoji}</div>
              </div>
              <div className="bg-black/20 backdrop-blur-sm px-4 py-3 text-white">
                <div className="font-semibold text-sm">{photo.title}</div>
                <div className="text-xs opacity-80">{photo.category}</div>
              </div>
            </div>
          ))}
        </div>

        {filtered.length === 0 && (
          <div className="text-center py-16 text-gray-400">
            <div className="text-5xl mb-3">📷</div>
            <p>No photos in this category yet.</p>
          </div>
        )}
      </div>
    </div>
  );
}

export function Contact() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', subject: '', message: '' });
  const [status, setStatus] = useState('');
  const [loading, setLoading] = useState(false);

  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async e => {
    e.preventDefault();
    setLoading(true);
    setStatus('');
    try {
      await api.post('/contact', form);
      setStatus('success');
      setForm({ name: '', email: '', phone: '', subject: '', message: '' });
    } catch {
      setStatus('error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-gray-50 dark:bg-gray-950 min-h-screen">
      <div className="bg-gradient-to-r from-primary-700 to-primary-500 text-white py-16 px-4 text-center">
        <div className="text-sm uppercase tracking-widest text-primary-200 mb-2">Get In Touch</div>
        <h1 className="font-display text-4xl md:text-5xl font-bold mb-3">Contact Us</h1>
        <p className="text-primary-100 max-w-2xl mx-auto">We'd love to hear from you. Reach out with any questions or enquiries.</p>
      </div>

      <div className="max-w-6xl mx-auto px-4 py-16">
        <div className="grid lg:grid-cols-2 gap-12">
          {/* Info */}
          <div>
            <h2 className="font-display text-2xl font-bold text-gray-900 dark:text-white mb-6">School Information</h2>
            <div className="space-y-5 mb-8">
              {[
                { icon: '📍', title: 'Address', lines: ['Bharathidasan Matric School', 'Eliyathur, 606201', 'Tamil Nadu, India'] },
                { icon: '📞', title: 'Phone', lines: ['+91 98765 43210', '+91 98765 43211'] },
                { icon: '✉️', title: 'Email', lines: ['info@bharathidasanschool.edu.in', 'admissions@bharathidasanschool.edu.in'] },
                { icon: '🕐', title: 'School Hours', lines: ['Monday – Saturday: 8:00 AM – 3:00 PM', 'Office: 8:00 AM – 5:00 PM'] },
              ].map((item, i) => (
                <div key={i} className="flex gap-4">
                  <div className="w-12 h-12 bg-primary-100 dark:bg-primary-900/30 rounded-xl flex items-center justify-center text-xl flex-shrink-0">{item.icon}</div>
                  <div>
                    <div className="font-semibold text-gray-900 dark:text-white text-sm mb-1">{item.title}</div>
                    {item.lines.map((l, j) => <div key={j} className="text-gray-600 dark:text-gray-400 text-sm">{l}</div>)}
                  </div>
                </div>
              ))}
            </div>

            {/* Google Maps embed placeholder */}
            <div className="bg-gray-200 dark:bg-gray-700 rounded-2xl overflow-hidden h-64 flex items-center justify-center">
              <div className="text-center text-gray-500 dark:text-gray-400">
                <div className="text-5xl mb-3">🗺️</div>
                <p className="font-medium">Google Maps</p>
                <p className="text-xs">Eliyathur, 606201, Tamil Nadu</p>
                <a href="https://maps.google.com/?q=Eliyathur+Tamil+Nadu+606201" target="_blank" rel="noopener noreferrer" className="mt-3 inline-block bg-primary-500 text-white text-xs px-4 py-2 rounded-lg hover:bg-primary-600 transition-colors">
                  Open in Google Maps
                </a>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg border border-gray-100 dark:border-gray-700 p-8">
            <h2 className="font-display text-2xl font-bold text-gray-900 dark:text-white mb-6">Send a Message</h2>

            {status === 'success' && (
              <div className="bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-700 rounded-xl p-4 mb-6 text-green-700 dark:text-green-300 text-sm">
                ✅ Message sent successfully! We will reply within 24 hours.
              </div>
            )}
            {status === 'error' && (
              <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-700 rounded-xl p-4 mb-6 text-red-700 dark:text-red-300 text-sm">
                ❌ Failed to send message. Please try again or call us directly.
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="col-span-2 sm:col-span-1">
                  <label className="block text-xs font-semibold text-gray-600 dark:text-gray-400 mb-1 uppercase tracking-wider">Name *</label>
                  <input name="name" value={form.name} onChange={handleChange} required className="w-full border border-gray-200 dark:border-gray-600 rounded-lg px-3 py-2.5 text-sm bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary-400" placeholder="Your full name" />
                </div>
                <div className="col-span-2 sm:col-span-1">
                  <label className="block text-xs font-semibold text-gray-600 dark:text-gray-400 mb-1 uppercase tracking-wider">Phone</label>
                  <input type="tel" name="phone" value={form.phone} onChange={handleChange} className="w-full border border-gray-200 dark:border-gray-600 rounded-lg px-3 py-2.5 text-sm bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary-400" placeholder="Mobile number" />
                </div>
                <div className="col-span-2">
                  <label className="block text-xs font-semibold text-gray-600 dark:text-gray-400 mb-1 uppercase tracking-wider">Email *</label>
                  <input type="email" name="email" value={form.email} onChange={handleChange} required className="w-full border border-gray-200 dark:border-gray-600 rounded-lg px-3 py-2.5 text-sm bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary-400" placeholder="your@email.com" />
                </div>
                <div className="col-span-2">
                  <label className="block text-xs font-semibold text-gray-600 dark:text-gray-400 mb-1 uppercase tracking-wider">Subject</label>
                  <select name="subject" value={form.subject} onChange={handleChange} className="w-full border border-gray-200 dark:border-gray-600 rounded-lg px-3 py-2.5 text-sm bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary-400">
                    <option value="">Select a topic</option>
                    <option>Admission Enquiry</option>
                    <option>Fee Information</option>
                    <option>Academic Query</option>
                    <option>Student Welfare</option>
                    <option>General Enquiry</option>
                    <option>Other</option>
                  </select>
                </div>
                <div className="col-span-2">
                  <label className="block text-xs font-semibold text-gray-600 dark:text-gray-400 mb-1 uppercase tracking-wider">Message *</label>
                  <textarea name="message" value={form.message} onChange={handleChange} required rows={5} className="w-full border border-gray-200 dark:border-gray-600 rounded-lg px-3 py-2.5 text-sm bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary-400 resize-none" placeholder="Write your message here..." />
                </div>
              </div>
              <button type="submit" disabled={loading} className="w-full bg-primary-500 text-white py-3 rounded-xl font-semibold hover:bg-primary-600 transition-colors disabled:opacity-60">
                {loading ? 'Sending...' : 'Send Message 📨'}
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
