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
            Maaz Raeen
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
      <div 
        className={`lg:hidden ${mobileMenuOpen ? 'fixed inset-0 z-50' : 'hidden'}`}
        role="dialog"
        aria-modal="true"
      >
        <div 
          className="fixed inset-0 bg-black/40 backdrop-blur-sm" 
          onClick={() => setMobileMenuOpen(false)} 
        />
        <div className={`fixed inset-y-0 right-0 z-50 w-full overflow-y-auto px-6 py-4 sm:max-w-sm transition-all duration-300 transform ${
          mobileMenuOpen ? 'translate-x-0' : 'translate-x-full'
        } ${
          theme === 'dark' ? 'bg-gray-900 border-l border-gray-800' : 'bg-white border-l border-gray-200'
        }`}>
          <div className="flex items-center justify-between mb-8">
            <Link 
              to="home" 
              className={`text-xl font-bold transition-colors duration-200 ${
                theme === 'dark' ? 'text-[#3b82f6]' : 'text-primary'
              }`}
              onClick={() => setMobileMenuOpen(false)}
            >
              Maaz
            </Link>
            <button
              type="button"
              className={`p-2 rounded-lg transition-colors duration-200 ${
                theme === 'dark' 
                  ? 'text-gray-400 hover:text-gray-200 hover:bg-gray-800' 
                  : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100'
              }`}
              onClick={() => setMobileMenuOpen(false)}
              aria-label="Close menu"
            >
              <XMarkIcon className="h-6 w-6" aria-hidden="true" />
            </button>
          </div>
          <div className="mt-2">
            <div className="flex flex-col gap-1">
              {navigation.map((item) => (
                <Link
                  key={item.name}
                  to={item.href}
                  spy={true}
                  smooth={true}
                  offset={-100}
                  className={`px-4 py-3 text-base font-medium rounded-lg cursor-pointer transition-all duration-200 ${
                    theme === 'dark'
                      ? 'text-gray-200 hover:bg-gray-800 hover:text-[#3b82f6]'
                      : 'text-gray-800 hover:bg-gray-100 hover:text-primary'
                  }`}
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {item.name}
                </Link>
              ))}
            </div>
            <div className="mt-8 flex justify-center">
              <ThemeToggle />
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}