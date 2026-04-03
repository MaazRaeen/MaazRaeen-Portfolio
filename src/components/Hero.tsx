import { Link } from 'react-scroll';
import { motion } from 'framer-motion';
import MaazImg from '../assets/MaazImg.jpg';
import { HiArrowDown } from 'react-icons/hi';

export default function Hero() {
  return (
    <section id="home" className="min-h-screen flex items-center pt-20 relative overflow-hidden">
      {/* Decorative Orbs */}
      <div className="absolute top-1/4 -left-20 w-72 h-72 bg-primary/20 rounded-full blur-3xl animate-pulse" />
      <div className="absolute bottom-1/4 -right-20 w-96 h-96 bg-secondary/15 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '2s' }} />

      <div className="container relative z-10">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-12">
          {/* Text Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="flex-1 text-center lg:text-left"
          >
            <motion.span
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-bold tracking-wider uppercase mb-6 inline-block"
            >
              Available for work
            </motion.span>
            
            <h1 className="text-5xl sm:text-7xl font-extrabold mb-6 leading-tight">
              Hi, I'm <span className="bg-clip-text text-transparent bg-gradient-to-r from-primary to-secondary">Maaz</span>
            </h1>
            
            <h2 className="text-2xl sm:text-3xl font-bold text-slate-600 dark:text-slate-400 mb-8">
              Web Developer & <br className="sm:hidden" />
              <span className="text-slate-900 dark:text-white">Machine Learning Enthusiast</span>
            </h2>
            
            <p className="text-lg text-slate-600 dark:text-slate-400 mb-10 max-w-xl mx-auto lg:mx-0 leading-relaxed">
              I specialize in building exceptional digital experiences that combine robust backend logic with intuitive, high-performance frontends.
            </p>
            
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-5">
              <Link
                to="projects"
                spy={true}
                smooth={true}
                offset={-80}
                className="btn-primary cursor-pointer group"
              >
                Explore My Work
              </Link>
              <Link
                to="contact"
                spy={true}
                smooth={true}
                offset={-80}
                className="btn-outline cursor-pointer"
              >
                Let's Talk
              </Link>
            </div>
          </motion.div>

          {/* Profile Image with Floating Animation */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8, rotate: 5 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="flex-1 relative"
          >
             <div className="relative w-64 h-64 sm:w-80 sm:h-80 mx-auto">
                {/* Background decoration */}
                <div className="absolute inset-0 bg-gradient-to-br from-primary to-secondary rounded-3xl rotate-6 blur-sm opacity-20 animate-pulse" />
                
                <motion.div 
                  animate={{ y: [0, -15, 0] }}
                  transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
                  className="relative w-full h-full rounded-3xl overflow-hidden border-4 border-white dark:border-slate-800 shadow-2xl z-10"
                >
                  <img
                    src={MaazImg}
                    alt="Maaz"
                    className="w-full h-full object-cover transition-transform duration-500 hover:scale-110"
                  />
                </motion.div>

                {/* Floating Tech Chips */}
                <motion.div
                  animate={{ y: [0, 10, 0] }}
                  transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                  className="absolute -top-6 -right-6 glass-card p-4 shadow-xl z-20 hidden sm:block"
                >
                  <span className="text-2xl">🚀</span>
                </motion.div>
                <motion.div
                  animate={{ y: [0, -10, 0] }}
                  transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
                  className="absolute -bottom-6 -left-6 glass-card p-4 shadow-xl z-20 hidden sm:block"
                >
                  <span className="text-2xl">💻</span>
                </motion.div>
             </div>
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5, duration: 1 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 hidden lg:flex flex-col items-center gap-2 text-slate-400"
        >
          <span className="text-xs font-bold uppercase tracking-widest">Scroll</span>
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            <HiArrowDown className="text-xl" />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}