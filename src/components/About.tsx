import { motion } from 'framer-motion';
import { ArrowDownTrayIcon } from '@heroicons/react/24/outline';

export default function About() {
  return (
    <section id="about" className="py-20 bg-gray-50">
      <div className="container">
        <h2 className="section-title">About Me</h2>
        <div className="grid md:grid-cols-2 gap-8 items-center">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="relative"
          >
            <img
              src="/about-image.jpg"
              alt="About Maaz"
              className="rounded-lg shadow-xl"
            />
            <div className="absolute inset-0 bg-primary/10 rounded-lg"></div>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
          >
            <h3 className="text-2xl font-bold mb-4">Passionate about Technology & Innovation</h3>
            <p className="text-gray-600 mb-6">
              I'm currently pursuing my B.Tech in Engineering, with a deep passion for web development
              and machine learning. I combine creativity with technical skills to build solutions
              that make a real impact.
            </p>
            <p className="text-gray-600 mb-6">
              My journey in tech has equipped me with strong problem-solving abilities and a keen eye
              for detail. I'm always eager to learn new technologies and apply them to create
              innovative solutions.
            </p>
            <a
              href="/path-to-cv.pdf"
              className="inline-flex items-center gap-2 btn-primary"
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