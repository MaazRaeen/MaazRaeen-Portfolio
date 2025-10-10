import ProjectCard from './ProjectCard';

const projects = [
  {
    title: 'Marketing Analytics Dashboard',
    description: 'Interactive dashboard for visualizing marketing metrics and KPIs with real-time data updates.',
    techStack: ['React', 'TailwindCSS', 'Chart.js', 'Node.js'],
    features: [
      'Real-time data visualization',
      'Interactive filters and sorting',
      'Responsive design for all devices',
      'Export reports in multiple formats'
    ],
    image: '/projects/marketing-dashboard.jpg',
    github: 'https://github.com/username/marketing-dashboard',
    demo: 'https://marketing-dashboard-demo.vercel.app'
  },
  {
    title: 'E-commerce Recommendation System',
    description: 'ML-powered product recommendation system for e-commerce platforms using collaborative filtering.',
    techStack: ['Python', 'scikit-learn', 'FastAPI', 'MLOps'],
    features: [
      'Collaborative filtering algorithm',
      'Real-time recommendations',
      'A/B testing framework',
      'Performance monitoring'
    ],
    image: '/projects/recommendation-system.jpg',
    github: 'https://github.com/username/ecommerce-recommendations',
    demo: 'https://recommendation-demo.vercel.app'
  },
  {
    title: 'ML Prediction App',
    description: 'Web application for making predictions using machine learning models with an intuitive interface.',
    techStack: ['Python', 'Streamlit', 'scikit-learn', 'pandas'],
    features: [
      'Multiple ML models integration',
      'Interactive data visualization',
      'Model performance metrics',
      'Easy data upload and processing'
    ],
    image: '/projects/ml-prediction-app.jpg',
    github: 'https://github.com/username/ml-prediction-app',
    demo: 'https://ml-prediction-demo.streamlit.app'
  }
];

export default function Projects() {
  return (
    <section id="projects" className="py-20 bg-gray-50">
      <div className="container">
        <h2 className="section-title">Featured Projects</h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project) => (
            <ProjectCard key={project.title} {...project} />
          ))}
        </div>
      </div>
    </section>
  );
}