import { motion } from 'framer-motion';
import { useTheme } from '../context/ThemeContext';

interface ProjectCardProps {
  title: string;
  description: string;
  techStack: string[];
  features: string[];
  image: string;
  github: string;
  demo: string;
}

export default function ProjectCard({
  title,
  description,
  techStack,
  features,
  image,
  github,
  demo,
}: ProjectCardProps) {
  const { theme } = useTheme();

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      viewport={{ once: true }}
      className={`rounded-xl shadow-lg overflow-hidden backdrop-blur-sm transition-colors duration-300 ${
        theme === 'dark' 
          ? 'bg-gray-900/50 border border-gray-800' 
          : 'bg-white'
      }`}
    >
      <div className="relative group">
        <img
          src={image}
          alt={title}
          className="w-full h-48 object-cover transition-transform duration-300 group-hover:scale-105"
        />
        <div className={`absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 ${
          theme === 'dark' ? 'bg-[#10b981]/20' : 'bg-primary/20'
        }`}></div>
      </div>
      
      <div className="p-6">
        <h3 className={`text-xl font-bold mb-2 ${
          theme === 'dark' ? 'text-[#10b981]' : 'text-gray-900'
        }`}>{title}</h3>
        <p className={`mb-4 ${
          theme === 'dark' ? 'text-gray-300' : 'text-gray-600'
        }`}>{description}</p>
        
        <div className="mb-4">
          <h4 className={`text-sm font-semibold mb-2 ${
            theme === 'dark' ? 'text-[#10b981]' : 'text-gray-900'
          }`}>Tech Stack:</h4>
          <div className="flex flex-wrap gap-2">
            {techStack.map((tech) => (
              <span
                key={tech}
                className={`px-2 py-1 rounded-full text-xs font-medium transition-colors duration-200 ${
                  theme === 'dark'
                    ? 'bg-gray-800 text-[#10b981]'
                    : 'bg-gray-100 text-gray-600'
                }`}
              >
                {tech}
              </span>
            ))}
          </div>
        </div>
        
        <div className="mb-4">
          <h4 className={`text-sm font-semibold mb-2 ${
            theme === 'dark' ? 'text-[#10b981]' : 'text-gray-900'
          }`}>Key Features:</h4>
          <ul className={`list-disc list-inside text-sm space-y-1 ${
            theme === 'dark' ? 'text-gray-300' : 'text-gray-600'
          }`}>
            {features.map((feature) => (
              <li key={feature}>{feature}</li>
            ))}
          </ul>
        </div>
        
        <div className="flex gap-4 mt-6">
          <a
            href={github}
            target="_blank"
            rel="noopener noreferrer"
            className={`flex-1 text-center px-4 py-2 rounded-lg border transition-all duration-300 ${
              theme === 'dark'
                ? 'border-[#10b981] text-[#10b981] hover:bg-[#10b981] hover:text-white'
                : 'border-primary text-primary hover:bg-primary hover:text-white'
            }`}
          >
            GitHub
          </a>
          <a
            href={demo}
            target="_blank"
            rel="noopener noreferrer"
            className={`flex-1 text-center px-4 py-2 rounded-lg transition-all duration-300 ${
              theme === 'dark'
                ? 'bg-[#10b981] text-white hover:bg-[#10b981]/90'
                : 'bg-primary text-white hover:bg-primary/90'
            }`}
          >
            Live Demo
          </a>
        </div>
      </div>
    </motion.div>
  );
}