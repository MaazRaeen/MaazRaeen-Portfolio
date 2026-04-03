import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import ProjectCard from './ProjectCard';
import HobitDashboard from '../assets/HobitDashboard.png';
import PauseAIImg from '../assets/projects/pause-ai.png';
import ArtisanConnectImg from '../assets/projects/artisan-connect.png';
import SimonGameImg from '../assets/projects/simon-game.png';
import FoodioImg from '../assets/projects/foodio.png';

const projects = [
  {
    title: 'Pause-AI',
    description: 'An AI-powered video learning assistant for instant doubt resolution. Features Whisper-based transcription, OpenAI-driven RAG pipeline, and FastAPI backend.',
    tags: ['React', 'FastAPI', 'Whisper', 'OpenCV', 'OpenAI', 'Pinecone'],
    image: PauseAIImg,
    githubUrl: 'https://github.com/MaazRaeen/Pause-AI',
    liveUrl: 'https://pause-ai-seven.vercel.app',
    color: '#6366f1' // Indigo
  },
  {
    title: 'Artisan-Connect',
    description: 'A dedicated marketplace connecting local artisans with global consumers. Built with a focus on minimalist design, smooth UX, and robust product handling.',
    tags: ['React', 'Tailwind CSS', 'Vite', 'JavaScript'],
    image: ArtisanConnectImg,
    githubUrl: 'https://github.com/MaazRaeen/Artisan-Connect',
    liveUrl: 'https://artisans-connect.netlify.app',
    color: '#10b981' // Emerald
  },
  {
    title: 'Foodio',
    description: 'A modern food exploration and recipe platform. Features calorie tracking, meal discovery, and a premium interactive user interface.',
    tags: ['React', 'Node.js', 'Express', 'MongoDB', 'Framer Motion'],
    image: FoodioImg,
    githubUrl: 'https://github.com/MaazRaeen/Foodio',
    liveUrl: 'https://foodiey.vercel.app',
    color: '#f59e0b' // Amber
  },
  {
    title: 'Market Analytics Dashboard',
    description: 'Designed and deployed a full-featured marketing dashboard with data visualization and reporting tools. Integrated traffic analysis and performance tracking.',
    tags: ['HTML', 'CSS', 'JavaScript', 'Chart.js'],
    image: HobitDashboard,
    githubUrl: 'https://github.com/MaazRaeen/Hobit-Dashboard',
    liveUrl: 'https://hobit-dashboard-maazraeens-projects.vercel.app',
    color: '#3b82f6' // Blue
  },
  {
    title: 'E-Commerce Recommendation System',
    description: 'Developed using collaborative filtering to suggest relevant products. Incorporated MLOps practices, MLflow, and Scikit-learn for reproducibility.',
    tags: ['Python', 'Pandas', 'Scikit-learn', 'MLflow', 'MLOps'],
    image: 'https://images.unsplash.com/photo-1557821552-17105176677c?auto=format&fit=crop&q=80&w=800',
    githubUrl: 'https://github.com/MaazRaeen/ecommerce-recommendations',
    liveUrl: '#',
    color: '#8b5cf6' // Violet
  },
  {
    title: 'Simon-Game',
    description: 'A sleek, neon-styled version of the classic memory game. Features interactive sounds, progressive difficulty, and retro animations.',
    tags: ['HTML5', 'CSS3', 'JavaScript', 'jQuery'],
    image: SimonGameImg,
    githubUrl: 'https://github.com/MaazRaeen/Simon-Game',
    liveUrl: 'https://maazraeen.github.io/Simon-Game/',
    color: '#ec4899' // Pink
  },
  {
    title: 'F1-Racing-Board',
    description: 'Interactive Formula 1 dashboard fetching real-time race data from Ergast F1 API. Features dynamic visualizations of lap times, positions, and speed.',
    tags: ['HTML5', 'CSS3', 'JavaScript', 'Chart.js', 'API'],
    image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&q=80&w=800',
    githubUrl: 'https://github.com/MaazRaeen/F1Racing-DashBoard',
    liveUrl: 'https://f1racingdashboard.netlify.app',
    color: '#ef4444' // Red
  }
];

// Helper component for each stacked card
function StackedCard({ project, index, total, scrollYProgress }: { project: any, index: number, total: number, scrollYProgress: any }) {
  const targetScale = 1 - ( (total - index) * 0.05); 
  
  const start = index / total;
  const end = (index + 1) / total;
  
  const scale = useTransform(scrollYProgress, [start, end], [1, targetScale]);
  
  return (
    <div 
      style={{ top: `${index * 30}px` }}
      className="h-screen flex items-center justify-center sticky"
    >
      <motion.div
        style={{
          scale,
        }}
        className="w-full max-w-4xl px-4"
      >
        <ProjectCard 
          {...project} 
          index={index} 
          isFeatured={true}
          accentColor={project.color}
        />
      </motion.div>
    </div>
  );
}

export default function Projects() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end']
  });

  return (
    <section id="projects" ref={containerRef} className="relative py-24 bg-slate-50 dark:bg-dark-lighter/10">
      <div className="container mb-24 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="section-title">Selected Creations</h2>
          <p className="text-slate-600 dark:text-slate-400 max-w-2xl mx-auto text-lg">
             A journey through my technical evolution. Each card represents a milestone in my engineering path.
          </p>
        </motion.div>
      </div>

      <div className="relative">
        {projects.map((project, index) => (
          <StackedCard 
            key={project.title} 
            project={project} 
            index={index} 
            total={projects.length}
            scrollYProgress={scrollYProgress}
          />
        ))}
      </div>

      {/* Footer link in the last scroll space */}
      <div className="h-[50vh] flex items-center justify-center relative z-50">
        <motion.a 
          href="https://github.com/MaazRaeen" 
          target="_blank" 
          rel="noopener noreferrer"
          whileHover={{ scale: 1.05 }}
          className="btn-outline inline-flex items-center gap-3 py-4 px-10 text-xl group"
        >
          View Full Archive
          <span className="group-hover:translate-x-1 transition-transform">→</span>
        </motion.a>
      </div>
    </section>
  );
}