import { motion, type Variants } from 'framer-motion';
import { 
  SiReact, SiJavascript,
  SiPython, SiTensorflow, 
  SiGithub, SiVercel, SiChartdotjs,
  SiHtml5, SiCss3
} from 'react-icons/si';
import { FaJava, FaCode, FaBrain, FaDatabase, FaServer } from 'react-icons/fa';

const skillCategories = [
  {
    title: 'Languages',
    skills: [
      { name: 'Python', icon: SiPython, color: '#3776AB' },
      { name: 'Java', icon: FaJava, color: '#007396' },
      { name: 'C', icon: FaCode, color: '#A8B9CC' },
      { name: 'JavaScript', icon: SiJavascript, color: '#F7DF1E' },
      { name: 'SQL', icon: FaDatabase, color: '#4479A1' },
      { name: 'CSS', icon: SiCss3, color: '#1572B6' },
    ]
  },
  {
    title: 'Frameworks & Tech',
    skills: [
      { name: 'ReactJS', icon: SiReact, color: '#61DAFB' },
      { name: 'Chart.js', icon: SiChartdotjs, color: '#FF6384' },
      { name: 'GitHub/Git', icon: SiGithub, color: '#181717' },
      { name: 'Vercel', icon: SiVercel, color: '#000000' },
      { name: 'MLOps', icon: FaServer, color: '#4479A1' },
      { name: 'TensorFlow', icon: SiTensorflow, color: '#FF6F00' },
    ]
  },
  {
    title: 'Core Concepts',
    skills: [
      { name: 'DSA', icon: FaCode, color: '#6366F1' },
      { name: 'DBMS', icon: FaDatabase, color: '#10B981' },
      { name: 'AI', icon: FaBrain, color: '#F59E0B' },
      { name: 'OOP', icon: FaCode, color: '#EC4899' },
      { name: 'Web Dev', icon: SiHtml5, color: '#E34F26' },
    ]
  }
];

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const itemVariants: Variants = {
  hidden: { y: 20, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: {
      type: 'spring' as const,
      stiffness: 100,
    },
  },
};

export default function Skills() {
  return (
    <section id="skills" className="py-24 relative overflow-hidden bg-slate-50/50 dark:bg-dark/10">
      <div className="container relative z-10">
        <motion.div
           initial={{ opacity: 0, y: 20 }}
           whileInView={{ opacity: 1, y: 0 }}
           viewport={{ once: true }}
           transition={{ duration: 0.6 }}
        >
          <h2 className="section-title">Technical Arsenal</h2>
          <p className="text-center text-slate-600 dark:text-slate-400 mb-20 max-w-2xl mx-auto">
             A structured look at the languages, technologies, and core concepts I use to build intelligent systems.
          </p>
        </motion.div>

        <div className="space-y-16">
          {skillCategories.map((category) => (
            <div key={category.title}>
              <motion.h3 
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="text-xl font-extrabold uppercase tracking-widest text-slate-400 mb-8 px-2 border-l-4 border-primary"
              >
                {category.title}
              </motion.h3>
              
              <motion.div
                variants={containerVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-6"
              >
                {category.skills.map((skill) => (
                  <motion.div
                    key={skill.name}
                    variants={itemVariants}
                    whileHover={{ scale: 1.05, y: -5 }}
                    className="glass-card p-6 flex flex-col items-center justify-center gap-4 group transition-shadow hover:shadow-2xl hover:shadow-primary/10"
                  >
                    <div 
                      className="text-4xl transition-transform duration-300 group-hover:scale-110"
                      style={{ color: skill.color }}
                    >
                      <skill.icon />
                    </div>
                    <span className="font-bold text-xs text-slate-700 dark:text-slate-300 tracking-tight text-center">
                      {skill.name}
                    </span>
                    <div className="absolute inset-x-0 bottom-0 h-1 bg-gradient-to-r from-primary to-secondary scale-x-0 group-hover:scale-x-100 transition-transform duration-500 rounded-b-2xl" />
                  </motion.div>
                ))}
              </motion.div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}