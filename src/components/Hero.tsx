import { Link } from 'react-scroll';
import { motion } from 'framer-motion';
import MaazImg from '../assets/Maaz.jpeg';
import { HiArrowDown, HiOutlineDocumentDownload } from 'react-icons/hi';
import { SiPython, SiReact, SiJavascript, SiTensorflow } from 'react-icons/si';

const techIcons = [
  { icon: SiPython, color: 'text-[#3776AB]', delay: 0 },
  { icon: SiReact, color: 'text-[#61DAFB]', delay: 1 },
  { icon: SiJavascript, color: 'text-[#F7DF1E]', delay: 2 },
  { icon: SiTensorflow, color: 'text-[#FF6F00]', delay: 3 },
];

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
              Open for Work
            </motion.span>
            
            <h1 className="text-5xl sm:text-7xl font-extrabold mb-6 leading-tight">
              Hi, I'm <span className="bg-clip-text text-transparent bg-gradient-to-r from-primary to-secondary">Maaz</span>
            </h1>
            
            <h2 className="text-2xl sm:text-3xl font-bold text-slate-600 dark:text-slate-400 mb-8">
              B.Tech CSE Student <br className="sm:hidden" />
              <span className="text-slate-900 dark:text-white">& AI/ML Enthusiast</span>
            </h2>
            
            <p className="text-lg text-slate-600 dark:text-slate-400 mb-10 max-w-xl mx-auto lg:mx-0 leading-relaxed">
              Passionate developer specializing in building intelligent web experiences and scalable systems using modern technology stacks.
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
              <a
                href="/src/assets/MaazRaeenResume.pdf"
                download
                className="btn-outline flex items-center gap-2 group"
              >
                Download CV
                <HiOutlineDocumentDownload className="text-xl group-hover:translate-y-0.5 transition-transform" />
              </a>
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
                <div className="absolute inset-0 bg-gradient-to-br from-primary/30 to-secondary/30 rounded-3xl rotate-12 blur-2xl animate-pulse" />
                
                <motion.div 
                  animate={{ y: [0, -15, 0] }}
                  transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                  className="relative w-full h-full rounded-3xl overflow-hidden border-4 border-white/50 dark:border-slate-800/50 backdrop-blur-sm shadow-2xl z-10 group"
                >
                  <img
                    src={MaazImg}
                    alt="Maaz"
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  {/* Decorative Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-primary/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                </motion.div>

                {/* Floating Tech Chips */}
                {techIcons.map((tech, idx) => (
                  <motion.div
                    key={idx}
                    animate={{ 
                      y: [0, idx % 2 === 0 ? 12 : -12, 0],
                      x: [0, idx % 3 === 0 ? 8 : -8, 0]
                    }}
                    transition={{ 
                      duration: 4 + idx, 
                      repeat: Infinity, 
                      ease: "easeInOut",
                      delay: tech.delay 
                    }}
                    className={`absolute z-20 glass-card p-3 shadow-xl hidden sm:block ${
                      idx === 0 ? '-top-4 -right-4' : 
                      idx === 1 ? '-bottom-4 -left-4' :
                      idx === 2 ? 'top-1/4 -left-12' :
                      'bottom-1/4 -right-12'
                    }`}
                  >
                    <tech.icon className={`text-2xl ${tech.color}`} />
                  </motion.div>
                ))}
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
          <span className="text-[10px] font-bold uppercase tracking-[0.3em] opacity-60">Scroll</span>
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            <HiArrowDown className="text-lg opacity-60" />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}