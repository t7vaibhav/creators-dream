import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Creators', href: '#creators' },
    { name: 'Brands', href: '#brands' },
    { name: 'How It Works', href: '#how-it-works' },
    { name: 'Case Studies', href: '#case-studies' },
  ];

  return (
    <header 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled 
          ? 'bg-[#0a0a0a]/95 backdrop-blur-xl shadow-xl-3d' 
          : 'bg-transparent'
      }`}
      style={{ transform: 'translateZ(0)' }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <div className="flex-shrink-0">
            <a href="#home" className="flex items-center interactive-3d">
              <img 
                src="https://customer-assets.emergentagent.com/job_influencer-hub-140/artifacts/ll4iu0xj_creatordream_nlvcgd.png" 
                alt="Creators Dream Logo" 
                className="h-12 w-auto transition-transform duration-300 hover:scale-105"
              />
            </a>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="relative text-[#F5F5F5] hover:text-[#FFE500] font-medium transition-all duration-300 text-sm group"
              >
                {link.name}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-[#FFE500] transition-all duration-300 group-hover:w-full"></span>
              </a>
            ))}
          </nav>

          {/* CTA Button */}
          <div className="hidden md:flex items-center">
            <a
              href="#join"
              className="relative bg-[#FFE500] text-[#0a0a0a] px-6 py-3 rounded-full font-bold text-sm transition-all duration-300 overflow-hidden group btn-hover-lift"
            >
              <span className="relative z-10">Join Now</span>
              <span className="absolute inset-0 bg-gradient-to-r from-[#FFE500] to-[#FFD700] opacity-0 group-hover:opacity-100 transition-opacity duration-300"></span>
            </a>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="text-[#FFE500] hover:text-[#FFD700] transition-all duration-300 hover:scale-110 active:scale-95"
            >
              {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden glass-card border-t border-[#FFE500]/20 animate-slideInDown">
          <div className="px-4 pt-2 pb-6 space-y-4">
            {navLinks.map((link, index) => (
              <a
                key={link.name}
                href={link.href}
                className="block text-[#F5F5F5] hover:text-[#FFE500] font-medium transition-all duration-300 py-2 hover:translate-x-2"
                onClick={() => setIsMobileMenuOpen(false)}
                style={{ animationDelay: `${index * 50}ms` }}
              >
                {link.name}
              </a>
            ))}
            <a
              href="#join"
              className="block bg-[#FFE500] text-[#0a0a0a] px-6 py-3 rounded-full font-bold text-center hover:bg-[#FFD700] transition-all duration-300 mt-4 btn-hover-lift"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              Join Now
            </a>
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;
