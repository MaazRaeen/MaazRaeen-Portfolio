import { motion } from 'framer-motion';
import { ArrowDownTrayIcon } from '@heroicons/react/24/outline';
import { useTheme } from '../context/ThemeContext';
import MaazRaeenResume from '../assets/MaazRaeenResume.pdf';
export default function About() {
  const { theme } = useTheme();

  return (
    <section id="about" className={`py-20 transition-colors duration-300 ${
      theme === 'dark' ? 'bg-[#1B1B1B] text-white' : 'bg-gray-50 text-gray-900'//111827
    }`}>
      <div className="container">
        <h2 className={`section-title ${
          theme === 'dark' ? 'text-[#F8B400]' : 'text-gray-900'
        }`}>About Me</h2>
        <div className="grid md:grid-cols-2 gap-8 items-center">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="relative"
          >
            <img
              src={MaazRaeenResume}
              alt="About Maaz"
              className="rounded-lg shadow-xl"
            />
            <div className={`absolute inset-0 rounded-lg ${
              theme === 'dark' ? 'bg-white/30' : 'bg-primary/10' // ->> need to change this backgroung section
            }`}></div>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
          >
            <h3 className={`text-2xl font-bold mb-4 ${
              theme === 'dark' ? 'text-[#3b82f6]' : 'text-gray-900'
            }`}>Passionate about Technology & Innovation</h3>
            <p className={`mb-6 ${
              theme === 'dark' ? 'text-gray-300' : 'text-gray-600'
            }`}>
              I'm currently pursuing my B.Tech in Engineering, with a deep passion for web development
              and machine learning. I combine creativity with technical skills to build solutions
              that make a real impact.
            </p>
            <p className={`mb-6 ${
              theme === 'dark' ? 'text-gray-300' : 'text-gray-600'
            }`}>
              My journey in tech has equipped me with strong problem-solving abilities and a keen eye
              for detail. I'm always eager to learn new technologies and apply them to create
              innovative solutions.
            </p>
            <a
              href={MaazRaeenResume}
              className={`inline-flex items-center gap-2 px-6 py-3 rounded-lg font-semibold transition-all duration-300 ${
                theme === 'dark' 
                  ? 'bg-[#3b82f6] text-white hover:bg-[#3b82f6]/90' 
                  : 'bg-primary text-white hover:bg-primary/90'
              }`}
              download
            >
              Download CV
              <ArrowDownTrayIcon className="w-5 h-5" />
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}