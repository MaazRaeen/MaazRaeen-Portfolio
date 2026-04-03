import { motion } from 'framer-motion';
import { HiOutlineLightBulb, HiOutlinePuzzle, HiOutlineLightningBolt } from 'react-icons/hi';

const features = [
  {
    title: 'Problem Solver',
    description: 'I love tackling complex challenges and finding elegant solutions that are both scalable and efficient.',
    icon: HiOutlinePuzzle,
    color: 'from-blue-400 to-indigo-500'
  },
  {
    title: 'Rapid Learner',
    description: 'The tech landscape moves fast, and so do I. I’m always diving into new frameworks and ML architectures.',
    icon: HiOutlineLightningBolt,
    color: 'from-emerald-400 to-teal-500'
  },
  {
    title: 'Creative Thinker',
    description: 'I believe great code is a blend of logic and creativity, resulting in intuitive user experiences.',
    icon: HiOutlineLightBulb,
    color: 'from-amber-400 to-orange-500'
  }
];

export default function About() {
  return (
    <section id="about" className="py-24 relative overflow-hidden bg-slate-100/30 dark:bg-dark-lighter/20">
      <div className="container relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Text Content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-4xl sm:text-5xl font-extrabold mb-8 leading-tight">
              Crafting Digital Excellence Through <br />
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-primary to-secondary">Code & Innovation</span>
            </h2>
            <p className="text-lg text-slate-600 dark:text-slate-400 mb-6 leading-relaxed">
              I am a passionate Web Developer and Machine Learning Enthusiast based on a mission to build intelligent systems that enhance human capabilities. 
              My journey started with a curiosity for how things work under the hood, which evolved into a full-blown obsession with building high-performance web applications.
            </p>
            <p className="text-lg text-slate-600 dark:text-slate-400 mb-10 leading-relaxed">
              With a background in both front-end aesthetics and back-end logic, I bridge the gap between design and technology. I thrive in collaborative environments where I can push the limits of what's possible.
            </p>

            <div className="flex gap-8 items-center border-t border-slate-200 dark:border-slate-800 pt-10">
               <div>
                  <h4 className="text-3xl font-extrabold text-primary mb-1">2+</h4>
                  <p className="text-xs font-bold uppercase tracking-widest text-slate-500">Years Experience</p>
               </div>
               <div>
                  <h4 className="text-3xl font-extrabold text-secondary mb-1">15+</h4>
                  <p className="text-xs font-bold uppercase tracking-widest text-slate-500">Projects Completed</p>
               </div>
               <div>
                  <h4 className="text-3xl font-extrabold text-accent mb-1">10+</h4>
                  <p className="text-xs font-bold uppercase tracking-widest text-slate-500">Hackathons</p>
               </div>
            </div>
          </motion.div>

          {/* Cards Grid */}
          <div className="grid sm:grid-cols-2 gap-6 items-start">
             {features.map((feature, idx) => (
                <motion.div
                  key={feature.title}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.2 }}
                  className={`glass-card p-8 ${idx === 1 ? 'sm:mt-10' : ''} h-full flex flex-col group hover:-translate-y-2 transition-all duration-300`}
                >
                  <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${feature.color} flex items-center justify-center text-white text-3xl mb-6 shadow-lg shadow-indigo-500/20 group-hover:scale-110 transition-transform`}>
                    <feature.icon />
                  </div>
                  <h3 className="text-xl font-bold mb-4">{feature.title}</h3>
                  <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed">
                    {feature.description}
                  </p>
                </motion.div>
             ))}
          </div>
        </div>
      </div>
    </section>
  );
}