import { motion } from 'framer-motion';
import { SiUdemy, SiPython } from 'react-icons/si';
import { HiOutlineBadgeCheck } from 'react-icons/hi';

const certificates = [
  {
    title: 'The Complete 2024 Web Development Bootcamp',
    issuer: 'Udemy',
    date: '2024',
    icon: SiUdemy,
    color: 'text-purple-600',
    description: 'Comprehensive course covering full-stack web development including HTML, CSS, Javascript, Node, React, and MongoDB.'
  },
  {
    title: 'Python Crash Course',
    issuer: 'Campus Code',
    date: '2023',
    icon: SiPython,
    color: 'text-blue-500',
    description: 'Intensive training on Python programming fundamentals, data structures, and algorithmic thinking.'
  }
];

export default function Certificates() {
  return (
    <section id="certificates" className="py-24 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full -z-10">
        <div className="absolute top-0 right-0 w-96 h-96 bg-purple-500/10 blur-[120px] rounded-full" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-blue-500/10 blur-[120px] rounded-full" />
      </div>

      <div className="container relative z-10">
        <motion.div
           initial={{ opacity: 0, y: 20 }}
           whileInView={{ opacity: 1, y: 0 }}
           viewport={{ once: true }}
           transition={{ duration: 0.6 }}
        >
          <h2 className="section-title">Certifications & Honors</h2>
          <p className="text-center text-slate-600 dark:text-slate-400 mb-20 max-w-2xl mx-auto">
             Continuous learning is the key to mastering new technologies. Here are some of the professional certifications I have earned.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {certificates.map((cert, index) => (
            <motion.div
              key={cert.title}
              initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="glass-card p-8 group hover:border-purple-500/50 transition-colors"
            >
              <div className="flex items-start gap-6">
                <div className={`p-4 rounded-2xl bg-white dark:bg-slate-800 shadow-xl group-hover:scale-110 transition-transform duration-300`}>
                  <cert.icon className={`text-4xl ${cert.color}`} />
                </div>
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-semibold text-purple-600 dark:text-purple-400 uppercase tracking-wider">
                      {cert.issuer}
                    </span>
                    <span className="text-sm text-slate-500">
                      {cert.date}
                    </span>
                  </div>
                  <h3 className="text-xl font-bold mb-3 group-hover:text-purple-600 transition-colors">
                    {cert.title}
                  </h3>
                  <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed mb-6">
                    {cert.description}
                  </p>
                  <div className="flex items-center gap-2 text-green-600 dark:text-green-400 font-medium text-sm">
                    <HiOutlineBadgeCheck className="text-lg" />
                    Verified Achievement
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
