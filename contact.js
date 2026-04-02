import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => (
  <footer className="bg-gray-900 text-gray-300">
    {/* Tricolor stripe */}
    <div className="flex h-2">
      <div className="flex-1 bg-saffron"></div>
      <div className="flex-1 bg-white"></div>
      <div className="flex-1 bg-schoolGreen"></div>
    </div>

    <div className="max-w-7xl mx-auto px-4 py-12">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        {/* Brand */}
        <div>
          <div className="flex items-center gap-3 mb-4">
            <div className="w-12 h-12 bg-gradient-to-br from-saffron to-primary-600 rounded-full flex items-center justify-center text-white font-bold text-lg">BM</div>
            <div>
              <div className="font-display font-bold text-white text-sm">Bharathidasan</div>
              <div className="font-display font-bold text-white text-sm">Matric School</div>
            </div>
          </div>
          <p className="text-sm text-gray-400 leading-relaxed">
            Nurturing young minds with quality education since 1995. Affiliated to Tamil Nadu Matriculation Board.
          </p>
          <div className="mt-4 flex gap-3">
            {['📘', '📸', '▶️', '🐦'].map((icon, i) => (
              <button key={i} className="w-9 h-9 bg-gray-800 hover:bg-primary-600 rounded-full flex items-center justify-center text-sm transition-colors">
                {icon}
              </button>
            ))}
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h4 className="text-white font-semibold mb-4 text-sm uppercase tracking-wider">Quick Links</h4>
          <ul className="space-y-2">
            {[
              { to: '/', label: 'Home' },
              { to: '/about', label: 'About Us' },
              { to: '/admissions', label: 'Admissions' },
              { to: '/academics', label: 'Academics' },
              { to: '/faculty', label: 'Faculty' },
              { to: '/contact', label: 'Contact' },
            ].map(link => (
              <li key={link.to}>
                <Link to={link.to} className="text-sm text-gray-400 hover:text-primary-400 transition-colors">
                  → {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h4 className="text-white font-semibold mb-4 text-sm uppercase tracking-wider">Contact Us</h4>
          <div className="space-y-3 text-sm">
            <div className="flex gap-2">
              <span>📍</span>
              <span className="text-gray-400">Eliyathur, 606201<br />Tamil Nadu, India</span>
            </div>
            <div className="flex gap-2">
              <span>📞</span>
              <span className="text-gray-400">+91 98765 43210</span>
            </div>
            <div className="flex gap-2">
              <span>✉️</span>
              <span className="text-gray-400 break-all">info@bharathidasanschool.edu.in</span>
            </div>
            <div className="flex gap-2">
              <span>🕐</span>
              <span className="text-gray-400">Mon–Sat: 8:00 AM – 4:00 PM</span>
            </div>
          </div>
        </div>

        {/* Portal */}
        <div>
          <h4 className="text-white font-semibold mb-4 text-sm uppercase tracking-wider">Portals</h4>
          <div className="space-y-2">
            {[
              { to: '/login', label: '🎓 Student Portal', color: 'bg-blue-600 hover:bg-blue-700' },
              { to: '/login', label: '👨‍🏫 Teacher Portal', color: 'bg-green-700 hover:bg-green-800' },
              { to: '/login', label: '🔐 Admin Portal', color: 'bg-primary-600 hover:bg-primary-700' },
            ].map((item, i) => (
              <Link key={i} to={item.to} className={`block text-center text-white text-sm py-2 px-4 rounded-lg ${item.color} transition-colors`}>
                {item.label}
              </Link>
            ))}
          </div>
          <div className="mt-6">
            <h5 className="text-white text-xs uppercase tracking-wider mb-2">Affiliations</h5>
            <p className="text-xs text-gray-500">Tamil Nadu Matriculation Board<br />Reg. No: TN/MAT/2024/001</p>
          </div>
        </div>
      </div>

      <div className="border-t border-gray-800 mt-10 pt-6 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs text-gray-500">
        <span>© {new Date().getFullYear()} Bharathidasan Matric School, Eliyathur. All rights reserved.</span>
        <div className="flex gap-4">
          <Link to="#" className="hover:text-gray-300">Privacy Policy</Link>
          <Link to="#" className="hover:text-gray-300">Terms of Use</Link>
          <Link to="#" className="hover:text-gray-300">RTI</Link>
        </div>
      </div>
    </div>
  </footer>
);

export default Footer;
