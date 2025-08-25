import React, { useState, useEffect } from 'react';
import { Menu, X, Phone } from 'lucide-react';
import NavBar from './ui/navbar';

const Header: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const menuItems = [
    {
      id: 1,
      title: 'About',
      url: '#about',
      dropdown: false,
    },
    {
      id: 2,
      title: 'How It Works',
      url: '#how',
      dropdown: false,
    },
    {
      id: 3,
      title: 'Why Choose Us',
      url: '#why',
      dropdown: false,
    },
    {
      id: 4,
      title: 'FAQ',
      url: '#faq',
      dropdown: false,
    },
    {
      id: 5,
      title: 'Contact',
      url: '#contact',
      dropdown: false,
    },
  ];

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setIsMobileMenuOpen(false);
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled 
          ? 'bg-[#0A1D37] shadow-lg backdrop-blur-sm' 
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center py-4">
          {/* Logo */}
          <div className="flex items-center cursor-pointer" onClick={() => scrollToSection('hero')}>
            <img 
              src="/assets/images/Untitled design (1).png" 
              alt="Solar 4 Heroes Logo" 
             className="h-10 w-10 mr-1"
            />
            <span className="text-xl font-bold text-white font-montserrat">
              Solar 4 Heroes
            </span>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            <NavBar list={menuItems} />
            <a
              href="tel:856-308-5144"
              className="flex items-center space-x-2 bg-[#D62828] hover:bg-red-700 text-white px-4 py-2 rounded-lg transition-colors font-semibold"
            >
              <Phone className="h-4 w-4" />
              <span>856-308-5144</span>
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden text-white"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden bg-[#0A1D37] border-t border-gray-700">
          <div className="px-4 py-4 space-y-3">
            <button
              onClick={() => scrollToSection('about')}
              className="block w-full text-left text-white hover:text-[#D62828] transition-colors font-medium py-2"
            >
              About
            </button>
            <button
              onClick={() => scrollToSection('how')}
              className="block w-full text-left text-white hover:text-[#D62828] transition-colors font-medium py-2"
            >
              How It Works
            </button>
            <button
              onClick={() => scrollToSection('why')}
              className="block w-full text-left text-white hover:text-[#D62828] transition-colors font-medium py-2"
            >
              Why Choose Us
            </button>
            <button
              onClick={() => scrollToSection('faq')}
              className="block w-full text-left text-white hover:text-[#D62828] transition-colors font-medium py-2"
            >
              FAQ
            </button>
            <button
              onClick={() => scrollToSection('contact')}
              className="block w-full text-left text-white hover:text-[#D62828] transition-colors font-medium py-2"
            >
              Contact
            </button>
            <a
              href="tel:856-308-5144"
              className="flex items-center space-x-2 bg-[#D62828] hover:bg-red-700 text-white px-4 py-3 rounded-lg transition-colors font-semibold justify-center"
            >
              <Phone className="h-4 w-4" />
              <span>856-308-5144</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;