import { motion } from 'framer-motion';
import { BriefcaseIcon, CalendarIcon } from '@heroicons/react/24/outline';

export default function Experience() {
  return (
    <section id="experience" className="py-20">
      <div className="container">
        <h2 className="section-title">Experience</h2>
        
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="max-w-3xl mx-auto bg-white rounded-xl shadow-lg p-6"
        >
          <div className="flex items-start gap-4">
            <div className="flex-shrink-0">
              <BriefcaseIcon className="w-8 h-8 text-primary" />
            </div>
            <div>
              <h3 className="text-xl font-bold mb-2">Software Development Intern</h3>
              <div className="text-primary font-semibold mb-2">Hobit Technologies</div>
              <div className="flex items-center gap-2 text-gray-600 text-sm mb-4">
                <CalendarIcon className="w-4 h-4" />
                <span>June 2023 - August 2023</span>
              </div>
              
              <div className="space-y-4">
                <p className="text-gray-600">
                  Worked on developing and maintaining web applications using modern technologies
                  and best practices. Collaborated with senior developers to implement new features
                  and improve existing functionality.
                </p>
                
                <div>
                  <h4 className="font-semibold mb-2">Key Contributions:</h4>
                  <ul className="list-disc list-inside text-gray-600 space-y-1">
                    <li>Developed responsive UI components using React and TailwindCSS</li>
                    <li>Implemented RESTful APIs and integrated them with frontend</li>
                    <li>Optimized application performance and loading times</li>
                    <li>Participated in code reviews and team meetings</li>
                  </ul>
                </div>
                
                <div>
                  <h4 className="font-semibold mb-2">Technologies Used:</h4>
                  <div className="flex flex-wrap gap-2">
                    {['React', 'TypeScript', 'TailwindCSS', 'Node.js', 'PostgreSQL'].map((tech) => (
                      <span
                        key={tech}
                        className="px-2 py-1 bg-gray-100 rounded-full text-xs font-medium text-gray-600"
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