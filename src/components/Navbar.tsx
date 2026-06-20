import { useState } from 'react';
import { Menu, X } from 'lucide-react';

interface NavbarProps {
  onNavigate: (section: string) => void;
  activeSection: string;
}

export default function Navbar({ onNavigate, activeSection }: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);

  const navItems = [
    { label: 'Home', id: 'home' },
    { label: 'Prodotti', id: 'prodotti' },
    { label: 'Chi siamo', id: 'chi-siamo' },
    { label: 'Recensioni', id: 'recensioni-clienti' },
    { label: 'Contatti', id: 'contatti' },
  ];

  const handleItemClick = (id: string) => {
    onNavigate(id);
    setIsOpen(false);
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-20 bg-bg-surface/85 backdrop-blur-md border-b border-white/5 px-6 py-5">
      <div className="max-w-[88rem] mx-auto flex items-center justify-between">
        {/* Left: Logo */}
        <button 
          onClick={() => handleItemClick('home')}
          className="flex items-center space-x-3 group cursor-pointer focus:outline-none"
        >
          {/* Generic Abstract Logo SVG */}
          <svg
            className="w-8 h-8 text-text-primary transition-transform duration-300 group-hover:scale-105 group-hover:text-accent-link"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M12 2L2 7l10 5 10-5-10-5z" />
            <path d="M2 17l10 5 10-5" />
            <path d="M2 12l10 5 10-5" />
          </svg>
          <span className="text-2xl font-medium tracking-tight text-text-primary group-hover:text-accent-link transition-colors duration-200">
            Colorificio
          </span>
        </button>

        {/* Center: Desktop Links */}
        <div className="hidden md:flex items-center space-x-10">
          {navItems.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <button
                key={item.id}
                onClick={() => handleItemClick(item.id)}
                className={`text-base font-medium transition-colors duration-200 cursor-pointer focus:outline-none relative py-1 ${
                  isActive ? 'text-text-primary' : 'text-text-muted hover:text-accent-link'
                }`}
              >
                {item.label}
                {isActive && (
                  <span className="absolute bottom-0 left-0 right-0 h-[2px] bg-accent-link rounded-full" />
                )}
              </button>
            );
          })}
        </div>

         {/* Right: CTA Button */}
        <div className="hidden md:block">
          <button 
            onClick={() => handleItemClick('contatti')}
            className="bg-accent-cta text-bg-main hover:opacity-90 transition-all font-semibold px-7 py-2.5 rounded-full text-base shadow-lg shadow-black/20 focus:outline-none cursor-pointer"
          >
            Contattaci
          </button>
        </div>

        {/* Pulsante menu mobile */}
        <div className="md:hidden flex items-center">
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="text-text-muted hover:text-text-primary focus:outline-none p-1"
            aria-label="Alterna menu"
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Panel */}
      {isOpen && (
        <div className="md:hidden absolute top-[73px] left-0 right-0 bg-bg-surface/95 backdrop-blur-md border-b border-white/5 px-6 py-6 space-y-4 flex flex-col shadow-lg animate-fade-in">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => handleItemClick(item.id)}
              className={`text-left text-lg font-medium py-2 border-b border-white/5 focus:outline-none ${
                activeSection === item.id ? 'text-accent-link font-semibold' : 'text-text-muted hover:text-text-primary'
              }`}
            >
              {item.label}
            </button>
          ))}
          <button
            onClick={() => handleItemClick('contatti')}
            className="bg-accent-cta text-bg-main hover:opacity-90 transition-all font-semibold w-full py-3 rounded-full text-base mt-2 shadow-lg cursor-pointer"
          >
            Contattaci
          </button>
        </div>
      )}
    </nav>
  );
}
