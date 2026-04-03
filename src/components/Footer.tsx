import { Link } from 'react-scroll';
import { SiLinkedin, SiGithub, SiTwitter, SiInstagram } from 'react-icons/si';

const socials = [
  { icon: SiLinkedin, link: '#', name: 'LinkedIn' },
  { icon: SiGithub, link: '#', name: 'GitHub' },
  { icon: SiTwitter, link: '#', name: 'Twitter' },
  { icon: SiInstagram, link: '#', name: 'Instagram' }
];

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="py-12 bg-slate-50 dark:bg-dark-lighter/30 border-t border-slate-200 dark:border-slate-800">
      <div className="container">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="flex flex-col items-center md:items-start gap-4">
            <Link
              to="home"
              smooth={true}
              className="text-2xl font-bold cursor-pointer group"
            >
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-primary to-secondary group-hover:from-secondary group-hover:to-primary transition-all duration-500">
                MAAZ
              </span>
            </Link>
            <p className="text-slate-500 text-sm max-w-xs text-center md:text-left">
              Building intelligent solutions for the modern web. Let's create something together.
            </p>
          </div>

          <div className="flex flex-col items-center gap-6">
            <div className="flex gap-4">
              {socials.map((social) => (
                <a
                  key={social.name}
                  href={social.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 glass-card flex items-center justify-center text-lg hover:bg-primary hover:text-white transition-all transform hover:scale-110"
                  title={social.name}
                >
                  <social.icon />
                </a>
              ))}
            </div>
            <p className="text-slate-400 text-sm">
              &copy; {currentYear} Maaz Raeen. All rights reserved.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}