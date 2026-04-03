import { motion } from 'framer-motion';
import { HiOutlineBriefcase, HiOutlineAcademicCap } from 'react-icons/hi';

const experiences = [
  {
    type: 'work',
    title: 'Full Stack Web Developer Intern',
    company: 'Tech Innovators Corp',
    duration: 'June 2023 - Present',
    description: 'Leading development of internal dashboards using React, Node.js, and MongoDB. Optimized performance by 40% and implemented real-time data sync.',
    color: 'border-primary'
  },
  {
    type: 'work',
    title: 'Machine Learning Researcher',
    company: 'AI Research Lab',
    duration: 'Jan 2023 - May 2023',
    description: 'Collaborated on developing NLP models for sentiment analysis. Specialized in fine-tuning BERT-based architectures.',
    color: 'border-secondary'
  },
  {
    type: 'edu',
    title: 'B.Tech in Computer Science',
    company: 'Global Institute of Technology',
    duration: '2020 - 2024',
    description: 'Specializing in Artificial Intelligence and Machine Learning. GPA: 3.9/4.0.',
    color: 'border-accent'
  },
];

export default function Experience() {
  return (
    <section id="experience" className="py-24 relative">
      <div className="container relative z-10">
        <motion.div
           initial={{ opacity: 0, y: 20 }}
           whileInView={{ opacity: 1, y: 0 }}
           viewport={{ once: true }}
           transition={{ duration: 0.6 }}
        >
          <h2 className="section-title">Professional Journey</h2>
          <p className="text-center text-slate-600 dark:text-slate-400 mb-20 max-w-2xl mx-auto">
             A timeline of my growth, experience, and academic background.
          </p>
        </motion.div>

        <div className="relative max-w-4xl mx-auto pl-10 sm:pl-0 sm:before:content-[''] sm:before:absolute sm:before:left-1/2 sm:before:top-0 sm:before:h-full sm:before:w-0.5 sm:before:bg-slate-200 dark:sm:before:bg-slate-800">
           <div className="absolute left-0 top-0 h-full w-0.5 bg-slate-200 dark:bg-slate-800 sm:hidden" />
           
           {experiences.map((exp, idx) => (
              <motion.div
                key={exp.title + idx}
                initial={{ opacity: 0, x: idx % 2 === 0 ? -50 : 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: idx * 0.1 }}
                className={`relative mb-16 flex flex-col items-start ${idx % 2 === 0 ? 'sm:items-end sm:flex-row-reverse' : 'sm:flex-row'}`}
              >
                {/* Timeline dot */}
                <div className={`absolute -left-10 top-0 sm:left-1/2 sm:-translate-x-1/2 h-8 w-8 rounded-full border-4 ${exp.color} bg-white dark:bg-dark-lighter z-10 shadow-lg flex items-center justify-center`}>
                  {exp.type === 'work' ? <HiOutlineBriefcase className="text-xs" /> : <HiOutlineAcademicCap className="text-xs" />}
                </div>

                {/* Content Box */}
                <div className={`w-full sm:w-[45%] glass-card p-8 group hover:-translate-y-2 transition-all duration-300 border-l-4 ${exp.color}`}>
                   <span className="text-xs font-extrabold uppercase tracking-widest text-primary mb-2 block">{exp.duration}</span>
                   <h3 className="text-xl font-bold mb-1 group-hover:text-primary transition-colors">{exp.title}</h3>
                   <p className="font-bold text-slate-600 dark:text-slate-300 mb-4">{exp.company}</p>
                   <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed">{exp.description}</p>
                </div>
              </motion.div>
           ))}
        </div>
      </div>
    </section>
  );
}