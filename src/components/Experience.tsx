import { motion } from 'framer-motion';
import { BriefcaseIcon, CalendarIcon } from '@heroicons/react/24/outline';
import { useTheme } from '../context/ThemeContext';

export default function Experience() {
  const { theme } = useTheme();

  return (
    <section id="experience" className={`py-20 transition-colors duration-300 ${
      theme === 'dark' ? 'bg-[#1f2937]' : 'bg-gray-50'
    }`}>
      <div className="container">
        <h2 className={`section-title ${
          theme === 'dark' ? 'text-[#fbbf24]' : 'text-gray-900'
        }`}>Experience</h2>
        
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className={`max-w-3xl mx-auto rounded-xl shadow-lg p-6 transition-colors duration-300 ${
            theme === 'dark' 
              ? 'bg-gray-900/50 backdrop-blur-sm border border-gray-800' 
              : 'bg-white'
          }`}
        >
          <div className="flex items-start gap-4">
            <div className="flex-shrink-0">
              <BriefcaseIcon className={`w-8 h-8 ${
                theme === 'dark' ? 'text-[#fbbf24]' : 'text-primary'
              }`} />
            </div>
            <div>
              <h3 className={`text-xl font-bold mb-2 ${
                theme === 'dark' ? 'text-[#fbbf24]' : 'text-gray-900'
              }`}>Software Development Intern</h3>
              <div className={`font-semibold mb-2 ${
                theme === 'dark' ? 'text-[#fbbf24]' : 'text-primary'
              }`}>Hobit Technologies</div>
              <div className={`flex items-center gap-2 text-sm mb-4 ${
                theme === 'dark' ? 'text-gray-400' : 'text-gray-600'
              }`}>
                <CalendarIcon className="w-4 h-4" />
                <span>June 2023 - August 2023</span>
              </div>
              
              <div className="space-y-4">
                <p className={`${
                  theme === 'dark' ? 'text-gray-300' : 'text-gray-600'
                }`}>
                  Worked on developing and maintaining web applications using modern technologies
                  and best practices. Collaborated with senior developers to implement new features
                  and improve existing functionality.
                </p>
                
                <div>
                  <h4 className={`font-semibold mb-2 ${
                    theme === 'dark' ? 'text-[#fbbf24]' : 'text-gray-900'
                  }`}>Key Contributions:</h4>
                  <ul className={`list-disc list-inside space-y-1 ${
                    theme === 'dark' ? 'text-gray-300' : 'text-gray-600'
                  }`}>
                    <li>Developed responsive UI components using React and TailwindCSS</li>
                    <li>Implemented RESTful APIs and integrated them with frontend</li>
                    <li>Optimized application performance and loading times</li>
                    <li>Participated in code reviews and team meetings</li>
                  </ul>
                </div>
                
                <div>
                  <h4 className={`font-semibold mb-2 ${
                    theme === 'dark' ? 'text-[#fbbf24]' : 'text-gray-900'
                  }`}>Technologies Used:</h4>
                  <div className="flex flex-wrap gap-2">
                    {['React', 'TypeScript', 'TailwindCSS', 'Node.js', 'PostgreSQL'].map((tech) => (
                      <span
                        key={tech}
                        className={`px-2 py-1 rounded-full text-xs font-medium transition-colors duration-200 ${
                          theme === 'dark'
                            ? 'bg-gray-800 text-[#fbbf24]'
                            : 'bg-gray-100 text-gray-600'
                        }`}
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>

    </section>
  );
}