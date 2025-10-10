import { useState } from 'react';
import { Link } from 'react-scroll';
import { Bars3Icon, XMarkIcon } from '@heroicons/react/24/outline';
import { useTheme } from '../context/ThemeContext';
import ThemeToggle from './ThemeToggle';

const navigation = [
  { name: 'Home', href: 'home' },
  { name: 'About', href: 'about' },
  { name: 'Skills', href: 'skills' },
  { name: 'Projects', href: 'projects' },
  { name: 'Experience', href: 'experience' },
  { name: 'Contact', href: 'contact' },
];

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { theme } = useTheme();

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 backdrop-blur-sm transition-colors duration-200 ${
      theme === 'dark' ? 'bg-gray-900/80' : 'bg-white/80'
    }`}>
      <nav className="container flex items-center justify-between py-4">
        <div className="flex lg:flex-1">
          <Link 
            to="home" 
            className={`text-xl font-bold text-primary cursor-pointer ${
              theme === 'dark' ? 'hover:text-primary/90' : 'hover:text-primary/80'
            }`}
          >
            Maaz
          </Link>
        </div>
        <div className="flex items-center gap-4">
          <ThemeToggle />
          <div className="flex lg:hidden">
            <button
              type="button"
              className={`-m-2.5 inline-flex items-center justify-center rounded-md p-2.5 ${
                theme === 'dark' ? 'text-gray-400 hover:text-gray-300' : 'text-gray-700 hover:text-gray-900'
              }`}
              onClick={() => setMobileMenuOpen(true)}
            >
              <Bars3Icon className="h-6 w-6" aria-hidden="true" />
            </button>
          </div>
        </div>
        <div className="hidden lg:flex lg:gap-x-8">
          {navigation.map((item) => (
            <Link
              key={item.name}
              to={item.href}
              spy={true}
              smooth={true}
              offset={-100}
              className={`text-sm font-semibold leading-6 cursor-pointer transition-colors duration-200 ${
                theme === 'dark'
                  ? 'text-gray-300 hover:text-primary'
                  : 'text-gray-900 hover:text-primary'
              }`}
            >
              {item.name}
            </Link>
          ))}
        </div>
      </nav>
      
      {/* Mobile menu */}
      <div className={`lg:hidden ${mobileMenuOpen ? 'fixed inset-0 z-50' : 'hidden'}`}>
        <div className="fixed inset-0 bg-black/20" onClick={() => setMobileMenuOpen(false)} />
        <div className={`fixed inset-y-0 right-0 z-50 w-full overflow-y-auto px-6 py-6 sm:max-w-sm transition-colors duration-200 ${
          theme === 'dark' ? 'bg-gray-900' : 'bg-white'
        }`}>
          <div className="flex items-center justify-between">
            <Link 
              to="home" 
              className="text-xl font-bold text-primary"
            >
              Maaz
            </Link>
            <button
              type="button"
              className={`-m-2.5 rounded-md p-2.5 ${
                theme === 'dark' ? 'text-gray-400 hover:text-gray-300' : 'text-gray-700 hover:text-gray-900'
              }`}
              onClick={() => setMobileMenuOpen(false)}
            >
              <XMarkIcon className="h-6 w-6" aria-hidden="true" />
            </button>
          </div>
          <div className="mt-6 flow-root">
            <div className="space-y-2 py-6">
              {navigation.map((item) => (
                <Link
                  key={item.name}
                  to={item.href}
                  spy={true}
                  smooth={true}
                  offset={-100}
                  className={`block px-3 py-2 text-base font-semibold leading-7 rounded-lg cursor-pointer transition-colors duration-200 ${
                    theme === 'dark'
                      ? 'text-gray-300 hover:bg-gray-800'
                      : 'text-gray-900 hover:bg-gray-50'
                  }`}
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {item.name}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}