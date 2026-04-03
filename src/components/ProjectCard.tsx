import { useRef, useState } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { HiOutlineExternalLink, HiOutlineCode } from 'react-icons/hi';

interface ProjectCardProps {
  title: string;
  description: string;
  image: string;
  tags: string[];
  githubUrl: string;
  liveUrl?: string;
  index: number;
  isFeatured?: boolean;
  accentColor?: string;
}

export default function ProjectCard({
  title,
  description,
  image,
  tags,
  githubUrl,
  liveUrl,
  index,
  isFeatured,
  accentColor = '#6366f1',
}: ProjectCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [isHovered, setIsHovered] = useState(false);

  // Mouse position values for tilt and spotlight
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  // Smooth springs for tilt
  const rotateX = useSpring(useTransform(mouseY, [0, 400], [10, -10]), { stiffness: 100, damping: 30 });
  const rotateY = useSpring(useTransform(mouseX, [0, 600], [-10, 10]), { stiffness: 100, damping: 30 });

  function handleMouseMove(e: React.MouseEvent<HTMLDivElement>) {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    
    mouseX.set(x);
    mouseY.set(y);
    
    // Update CSS variables for spotlight effect
    cardRef.current.style.setProperty('--mouse-x', `${x}px`);
    cardRef.current.style.setProperty('--mouse-y', `${y}px`);
  }

  return (
    <motion.div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => {
        setIsHovered(false);
        mouseX.set(300); // Reset springs to center
        mouseY.set(200);
      }}
      style={{
        rotateX,
        rotateY,
        transformStyle: "preserve-3d",
      }}
      className={`glass-card overflow-hidden group h-full flex flex-col relative ${
        isFeatured ? 'p-1' : ''
      }`}
    >
      {/* Numbering */}
      <div className="absolute top-8 left-8 z-40">
        <span 
          style={{ color: accentColor }}
          className="text-7xl font-black opacity-20 dark:opacity-40 select-none italic"
        >
          {String(index + 1).padStart(2, '0')}
        </span>
      </div>

      {/* Spotlight effect overlay */}
      <div 
        className="pointer-events-none absolute -inset-px opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-30"
        style={{
          background: `radial-gradient(600px circle at var(--mouse-x) var(--mouse-y), ${accentColor}25, transparent 40%)`,
        }}
      />

      {/* Project Image Wrapper */}
      <div className={`relative overflow-hidden transition-all duration-500 rounded-t-xl ${
        isFeatured ? 'h-[60%] sm:h-[65%]' : 'aspect-video'
      }`}>
        <div className="absolute inset-0 bg-gradient-to-t from-dark/90 via-dark/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-20 flex items-center justify-center gap-6">
          {liveUrl && liveUrl !== '#' && (
            <motion.a
              initial={{ scale: 0.5, opacity: 0 }}
              animate={isHovered ? { scale: 1, opacity: 1 } : { scale: 0.5, opacity: 0 }}
              href={liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="p-4 bg-white text-dark rounded-full hover:bg-primary hover:text-white transition-all shadow-2xl"
              title="Live Demo"
            >
              <HiOutlineExternalLink className="text-2xl" />
            </motion.a>
          )}
          <motion.a
            initial={{ scale: 0.5, opacity: 0 }}
            animate={isHovered ? { scale: 1, opacity: 1 } : { scale: 0.5, opacity: 0 }}
            transition={{ delay: 0.1 }}
            href={githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="p-4 bg-white text-dark rounded-full hover:bg-primary hover:text-white transition-all shadow-2xl"
            title="Source Code"
          >
            <HiOutlineCode className="text-2xl" />
          </motion.a>
        </div>
        
        <img
          src={image}
          alt={title}
          className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
        />
        
        <div className="absolute top-4 right-4 z-10">
          <span className="px-3 py-1 bg-dark/50 backdrop-blur-md border border-white/10 rounded-full text-[10px] uppercase font-black tracking-widest text-white shadow-xl">
             {tags[0]}
          </span>
        </div>
      </div>

      {/* Content */}
      <div className="p-8 flex-1 flex flex-col relative z-20 bg-white/5 dark:bg-dark/5 backdrop-blur-sm">
        <h3 className={`font-bold mb-3 group-hover:text-primary transition-colors ${
          isFeatured ? 'text-3xl' : 'text-xl'
        }`}>
          {title}
        </h3>
        <p className={`text-slate-600 dark:text-slate-400 mb-6 leading-relaxed line-clamp-3 ${
          isFeatured ? 'text-base' : 'text-sm'
        }`}>
          {description}
        </p>

        {/* Tags */}
        <div className="mt-auto flex flex-wrap gap-2">
          {tags.slice(0, 4).map((tag) => (
            <span
              key={tag}
              className="px-3 py-1 text-[10px] font-bold rounded-md bg-primary/10 text-primary border border-primary/20"
            >
              {tag}
            </span>
          ))}
          {tags.length > 4 && (
            <span className="text-[10px] text-slate-500 font-medium self-center ml-1">
              +{tags.length - 4} more
            </span>
          )}
        </div>
      </div>
    </motion.div>
  );
}