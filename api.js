import React from 'react';

export default function About() {
  return (
    <div className="bg-gray-50 dark:bg-gray-950 min-h-screen">
      {/* Page Header */}
      <div className="bg-gradient-to-r from-primary-700 to-primary-500 text-white py-16 px-4 text-center">
        <div className="text-sm uppercase tracking-widest text-primary-200 mb-2">Who We Are</div>
        <h1 className="font-display text-4xl md:text-5xl font-bold mb-3">About Us</h1>
        <p className="text-primary-100 max-w-2xl mx-auto">Discover the story, values, and people behind Bharathidasan Matric School</p>
      </div>

      {/* History */}
      <section className="max-w-6xl mx-auto px-4 py-16">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <div className="text-primary-500 font-semibold text-sm uppercase tracking-wider mb-2">Our History</div>
            <h2 className="font-display text-3xl font-bold text-gray-900 dark:text-white mb-4">A Legacy of Excellence Since 1995</h2>
            <p className="text-gray-600 dark:text-gray-400 leading-relaxed mb-4">
              Bharathidasan Matric School was founded in 1995 by visionary educationists who believed every child in Eliyathur deserved world-class education. Starting with just 120 students and 8 teachers, the school has grown into a full-fledged institution serving over 1,200 students.
            </p>
            <p className="text-gray-600 dark:text-gray-400 leading-relaxed mb-4">
              Named after the great Tamil poet Bharathidasan — known for his visionary poems on equality, education, and social reform — the school embodies his ideals. We have consistently produced state-rank holders and alumni who have gone on to distinguished careers in medicine, engineering, arts, and administration.
            </p>
            <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
              Today, with modern infrastructure, smart classrooms, well-equipped labs and a dedicated faculty, we continue our founding mission: to nurture academically excellent, socially responsible, and morally upright citizens.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-4">
            {[
              { year: '1995', event: 'School Founded', icon: '🏗️' },
              { year: '2001', event: 'Higher Secondary Added', icon: '📚' },
              { year: '2008', event: 'Computer Lab Established', icon: '💻' },
              { year: '2015', event: 'Smart Classrooms Installed', icon: '🖥️' },
              { year: '2019', event: 'Science Block Inaugurated', icon: '🔬' },
              { year: '2024', event: 'Digital Library Launched', icon: '📖' },
            ].map((item, i) => (
              <div key={i} className="bg-white dark:bg-gray-800 rounded-xl p-4 shadow-sm border border-gray-100 dark:border-gray-700 flex items-start gap-3">
                <div className="text-2xl">{item.icon}</div>
                <div>
                  <div className="text-primary-600 dark:text-primary-400 font-bold text-sm">{item.year}</div>
                  <div className="text-gray-700 dark:text-gray-300 text-xs font-medium">{item.event}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="bg-gradient-to-br from-primary-50 to-orange-50 dark:from-gray-900 dark:to-gray-800 py-16">
        <div className="max-w-6xl mx-auto px-4">
          <div className="text-center mb-10">
            <div className="text-primary-500 font-semibold text-sm uppercase tracking-wider mb-2">Our Purpose</div>
            <h2 className="font-display text-3xl font-bold text-gray-900 dark:text-white">Vision & Mission</h2>
          </div>
          <div className="grid md:grid-cols-2 gap-8 mb-12">
            <div className="bg-white dark:bg-gray-800 rounded-2xl p-8 shadow-sm border-l-4 border-primary-500">
              <div className="text-4xl mb-4">🎯</div>
              <h3 className="font-display text-2xl font-bold text-gray-900 dark:text-white mb-4">Our Vision</h3>
              <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
                To be the most respected educational institution in Tamil Nadu — one that produces academically brilliant, culturally rooted, and globally competitive individuals who contribute positively to society.
              </p>
            </div>
            <div className="bg-white dark:bg-gray-800 rounded-2xl p-8 shadow-sm border-l-4 border-schoolGreen">
              <div className="text-4xl mb-4">🚀</div>
              <h3 className="font-display text-2xl font-bold text-gray-900 dark:text-white mb-4">Our Mission</h3>
              <ul className="text-gray-600 dark:text-gray-400 space-y-2 text-sm leading-relaxed">
                {[
                  'Provide quality, inclusive education from LKG to XII',
                  'Integrate modern technology with traditional values',
                  'Develop critical thinking and problem-solving skills',
                  'Foster creativity, sports, and arts alongside academics',
                  'Build character through discipline and social responsibility',
                ].map((m, i) => <li key={i} className="flex gap-2"><span className="text-schoolGreen mt-0.5">✓</span><span>{m}</span></li>)}
              </ul>
            </div>
          </div>

          {/* Core Values */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { icon: '⚖️', title: 'Integrity', desc: 'Honesty in every action' },
              { icon: '🌟', title: 'Excellence', desc: 'Striving for the best' },
              { icon: '🤝', title: 'Respect', desc: 'Dignity for all' },
              { icon: '💪', title: 'Resilience', desc: 'Never stop learning' },
            ].map((v, i) => (
              <div key={i} className="bg-white dark:bg-gray-800 rounded-xl p-5 text-center shadow-sm">
                <div className="text-3xl mb-3">{v.icon}</div>
                <div className="font-bold text-gray-900 dark:text-white text-sm mb-1">{v.title}</div>
                <div className="text-gray-500 dark:text-gray-400 text-xs">{v.desc}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Principal's Message */}
      <section className="max-w-6xl mx-auto px-4 py-16">
        <div className="text-center mb-10">
          <div className="text-primary-500 font-semibold text-sm uppercase tracking-wider mb-2">Leadership</div>
          <h2 className="font-display text-3xl font-bold text-gray-900 dark:text-white">Principal's Message</h2>
        </div>
        <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg border border-gray-100 dark:border-gray-700 overflow-hidden max-w-4xl mx-auto">
          <div className="bg-gradient-to-r from-primary-600 to-primary-800 p-6 text-white flex items-center gap-6">
            <div className="w-24 h-24 bg-white/20 rounded-full flex items-center justify-center text-5xl flex-shrink-0">👨‍💼</div>
            <div>
              <h3 className="font-display text-2xl font-bold">Mr. R. Meenakshisundaram</h3>
              <p className="text-primary-200">Principal, M.Sc., B.Ed.</p>
              <p className="text-primary-200 text-sm">25+ Years of Educational Excellence</p>
            </div>
          </div>
          <div className="p-8">
            <div className="text-5xl text-primary-300 dark:text-primary-700 font-display leading-none mb-2">"</div>
            <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-4 italic">
              Welcome to Bharathidasan Matric School — where every child's potential is our priority. Education is not merely the transfer of knowledge; it is the transformation of character. At Bharathidasan, we believe in nurturing the whole child: intellectually, physically, emotionally, and spiritually.
            </p>
            <p className="text-gray-600 dark:text-gray-400 leading-relaxed mb-4">
              Our experienced teachers work tirelessly to make learning engaging, relevant, and joyful. We celebrate every achievement — whether in academics, sports, arts, or community service — because we understand that each child is unique and gifted in their own way.
            </p>
            <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
              I invite parents to partner with us in this noble journey of shaping our children into confident, compassionate, and capable citizens who will make our school, community, and nation proud. Together, we can build a brighter tomorrow.
            </p>
            <div className="mt-6 text-right text-primary-600 dark:text-primary-400 font-semibold">
              — R. Meenakshisundaram, Principal
            </div>
          </div>
        </div>
      </section>

      {/* Facilities */}
      <section className="bg-gray-100 dark:bg-gray-900 py-16">
        <div className="max-w-6xl mx-auto px-4">
          <div className="text-center mb-10">
            <div className="text-primary-500 font-semibold text-sm uppercase tracking-wider mb-2">Infrastructure</div>
            <h2 className="font-display text-3xl font-bold text-gray-900 dark:text-white">Our Facilities</h2>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {[
              { icon: '🖥️', name: 'Smart Classrooms', count: '30 Rooms' },
              { icon: '🔬', name: 'Science Labs', count: '3 Labs' },
              { icon: '💻', name: 'Computer Lab', count: '60 Systems' },
              { icon: '📚', name: 'Library', count: '5,000+ Books' },
              { icon: '⚽', name: 'Sports Ground', count: '2 Acres' },
              { icon: '🎨', name: 'Art Room', count: 'Full Equipped' },
              { icon: '🎵', name: 'Music Room', count: 'All Instruments' },
              { icon: '🏥', name: 'Medical Room', count: 'On-campus Nurse' },
            ].map((f, i) => (
              <div key={i} className="bg-white dark:bg-gray-800 rounded-xl p-5 text-center shadow-sm border border-gray-100 dark:border-gray-700 hover:border-primary-200 dark:hover:border-primary-700 transition-colors">
                <div className="text-3xl mb-2">{f.icon}</div>
                <div className="font-semibold text-gray-900 dark:text-white text-sm mb-1">{f.name}</div>
                <div className="text-primary-600 dark:text-primary-400 text-xs font-medium">{f.count}</div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
