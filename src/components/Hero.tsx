import { Link } from 'react-scroll';
import { motion } from 'framer-motion';
import MaazImg from '../assets/MaazImg.jpg';

export default function Hero() {
  return (
    <section id="home" className="min-h-screen flex items-center pt-20">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="max-w-3xl mx-auto text-center"
        >
          <h1 className="text-4xl sm:text-5xl font-bold mb-6 text-yellow-500">
            Hi, I'm Maaz —{' '}
            <span className="text-primary">
              Web Developer & Machine Learning Enthusiast
            </span>
          </h1>
          <p className="text-lg sm:text-xl text-gray-600 mb-8">
            I build interactive web dashboards and intelligent ML systems that solve real-world problems.
          </p>
          <div className="flex items-center justify-center gap-4">
            <Link
              to="projects"
              spy={true}
              smooth={true}
              offset={-100}
              className="btn-primary cursor-pointer"
            >
              View My Work
            </Link>
            <Link
              to="contact"
              spy={true}
              smooth={true}
              offset={-100}
              className="btn-outline cursor-pointer"
            >
              Contact Me
            </Link>
          </div>
          
          {/* Optional: Add a profile image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="mt-12"
          >
            
            <img
              src={MaazImg}
              alt="Maaz"
              className="w-48 h-48 rounded-full mx-auto object-cover border-4 border-primary"
            />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}