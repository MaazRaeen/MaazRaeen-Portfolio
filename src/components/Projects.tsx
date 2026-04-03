import { motion } from 'framer-motion';
import ProjectCard from './ProjectCard';
import HobitDashboard from '../assets/HobitDashboard.png';

const projects = [
  {
    title: 'Marketing Analytics Dashboard',
    description: 'A comprehensive interactive dashboard for visualizing complex marketing metrics and KPIs with real-time data flow.',
    tags: ['React', 'Tailwind CSS', 'Chart.js', 'Node.js'],
    image: HobitDashboard,
    githubUrl: 'https://github.com/MaazRaeen/Hobit-Dashboard',
    liveUrl: 'https://hobit-dashboard-maazraeens-projects.vercel.app'
  },
  {
    title: 'E-commerce Recommendation System',
    description: 'ML-powered product recommendation engine for e-commerce platforms using collaborative filtering and advanced MLOps.',
    tags: ['Python', 'scikit-learn', 'FastAPI', 'MLOps'],
    image: 'https://images.unsplash.com/photo-1557821552-17105176677c?auto=format&fit=crop&q=80&w=800',
    githubUrl: 'https://github.com/username/ecommerce-recommendations',
    liveUrl: 'https://recommendation-demo.vercel.app'
  },
  {
    title: 'ML Prediction App',
    description: 'Intuitive web application for making real-time predictions using various machine learning models with automated data processing.',
    tags: ['Python', 'Streamlit', 'scikit-learn', 'Pandas'],
    image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&q=80&w=800',
    githubUrl: 'https://github.com/username/ml-prediction-app',
    liveUrl: 'https://ml-prediction-demo.streamlit.app'
  }
];

export default function Projects() {
  return (
    <section id="projects" className="py-24 relative">
      <div className="container relative z-10">
        <motion.div
           initial={{ opacity: 0, y: 20 }}
           whileInView={{ opacity: 1, y: 0 }}
           viewport={{ once: true }}
           transition={{ duration: 0.6 }}
        >
          <h2 className="section-title">Featured Creations</h2>
          <p className="text-center text-slate-600 dark:text-slate-400 mb-20 max-w-2xl mx-auto">
             A collection of projects that demonstrate my technical skills and problem-solving abilities.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <ProjectCard 
              key={project.title} 
              {...project} 
              index={index}
            />
          ))}
        </div>
        
        <motion.div 
           initial={{ opacity: 0 }}
           whileInView={{ opacity: 1 }}
           viewport={{ once: true }}
           transition={{ delay: 0.5 }}
           className="mt-20 text-center"
        >
           <a 
            href="https://github.com/MaazRaeen" 
            target="_blank" 
            rel="noopener noreferrer"
            className="btn-outline inline-flex items-center gap-2 group"
           >
             View More on GitHub
             <span className="group-hover:translate-x-1 transition-transform">→</span>
           </a>
        </motion.div>
      </div>
    </section>
  );
}