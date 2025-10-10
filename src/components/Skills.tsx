import { motion } from 'framer-motion';
import { useTheme } from '../context/ThemeContext';

const skills = [
  {
    category: 'Programming Languages',
    items: ['Python', 'Java', 'C', 'JavaScript'],
  },
  {
    category: 'Web Development',
    items: ['React', 'TailwindCSS', 'Vite', 'HTML/CSS'],
  },
  {
    category: 'Machine Learning / Data',
    items: ['scikit-learn', 'pandas', 'numpy', 'MLOps'],
  },
  {
    category: 'Tools',
    items: ['Git', 'VS Code', 'Jupyter Notebook'],
  },
];

export default function Skills() {
  const { theme } = useTheme();

  return (
    <section id="skills" className={`py-20 transition-colors duration-300 ${
      theme === 'dark' ? 'bg-[#27272a]' : 'bg-gray-50'
    }`}>
      <div className="container">
        <h2 className={`section-title mb-12 ${
          theme === 'dark' ? 'text-[#f472b6]' : 'text-gray-900'
        }`}>Skills & Tech Stack</h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {skills.map((skillGroup, index) => (
            <motion.div
              key={skillGroup.category}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              className={`p-6 rounded-lg shadow-lg backdrop-blur-sm transition-colors duration-300 ${
                theme === 'dark' 
                  ? 'bg-gray-900/50 border border-gray-800' 
                  : 'bg-white'
              }`}
            >
              <h3 className={`text-xl font-semibold mb-4 ${
                theme === 'dark' ? 'text-[#f472b6]' : 'text-primary'
              }`}>
                {skillGroup.category}
              </h3>
              <ul className="space-y-3">
                {skillGroup.items.map((skill) => (
                  <li key={skill} className="flex items-center gap-2">
                    <div className={`w-full rounded-full h-2.5 ${
                      theme === 'dark' ? 'bg-gray-800' : 'bg-gray-200'
                    }`}>
                      <motion.div
                        className={`h-2.5 rounded-full ${
                          theme === 'dark' ? 'bg-[#f472b6]' : 'bg-primary'
                        }`}
                        initial={{ width: 0 }}
                        whileInView={{ width: '85%' }}
                        transition={{ duration: 0.8, delay: 0.3 }}
                        viewport={{ once: true }}
                      />
                    </div>
                    <span className={`text-sm font-medium min-w-[100px] ${
                      theme === 'dark' ? 'text-gray-300' : 'text-gray-600'
                    }`}>
                      {skill}
                    </span>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}