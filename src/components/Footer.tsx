import React from 'react';
import { Phone, Mail, Facebook, Instagram } from 'lucide-react';

const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#0A1D37] text-white py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          {/* Logo & Tagline */}
          <div className="text-center md:text-left">
            <div 
              className="flex items-center space-x-2 justify-center md:justify-start mb-4 cursor-pointer"
              onClick={scrollToTop}
            >
              <span className="text-2xl font-bold font-montserrat">Solar 4 Heroes</span>
            </div>
            <p className="text-[#FBBF24] font-bold text-lg mb-2 font-montserrat uppercase tracking-wide">
              Solar Made Simple. Community Made Strong.
            </p>
            <p className="text-gray-300 font-open-sans leading-relaxed">
              Helping homeowners go solar with $0 down while giving back to local communities.
            </p>
          </div>

          {/* Contact Info */}
          <div className="text-center md:text-left">
            <h4 className="text-xl font-bold mb-4 font-montserrat">Get in Touch</h4>
            <div className="space-y-3">
              <div className="flex items-center justify-center md:justify-start space-x-3">
                <Phone className="h-5 w-5 text-[#D62828]" />
                <a
                  href="tel:856-308-5144"
                  className="hover:text-[#FBBF24] transition-colors font-open-sans"
                >
                  856-308-5144
                </a>
              </div>
              <div className="flex items-start justify-center md:justify-start space-x-3">
                <Mail className="h-5 w-5 text-[#D62828] mt-1" />
                <div className="space-y-1">
                  <a
                    href="mailto:admin@solar4heroes.com"
                    className="block hover:text-[#D62828] transition-colors font-open-sans"
                  >
                    admin@solar4heroes.com
                  </a>
                  <a
                    href="mailto:cj@solar4heroes.com"
                    className="block hover:text-[#D62828] transition-colors font-open-sans"
                  >
                    cj@solar4heroes.com
                  </a>
                  <a
                    href="mailto:aj@solar4heroes.com"
                    className="block hover:text-[#D62828] transition-colors font-open-sans"
                  >
                    aj@solar4heroes.com
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Social & Quick Links */}
          <div className="text-center md:text-left">
            <h4 className="text-xl font-bold mb-4 font-montserrat">Follow Us</h4>
            <div className="flex justify-center md:justify-start space-x-4 mb-6">
              <a
                href="#"
                className="bg-[#D62828] hover:bg-red-700 p-3 rounded-full transition-colors"
                aria-label="Facebook"
              >
                <Facebook className="h-5 w-5 text-white" />
              </a>
              <a
                href="#"
                className="bg-[#0A1D37] hover:bg-blue-800 p-3 rounded-full transition-colors"
                aria-label="Instagram"
              >
                <Instagram className="h-5 w-5 text-white" />
              </a>
            </div>
            
            <div className="text-sm text-gray-400 space-y-2 font-open-sans">
              <p>Licensed & Insured</p>
              <p>Serving PA, NJ & Surrounding Areas</p>
              <p>Free Consultations Available</p>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-600 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-gray-400 text-sm font-open-sans text-center md:text-left mb-4 md:mb-0">
              © 2025 Solar 4 Heroes. All rights reserved.
            </p>
            <div className="flex space-x-6 text-sm text-gray-400 font-open-sans">
              <a href="#" className="hover:text-[#D62828] transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-[#D62828] transition-colors">Terms of Service</a>
              <a href="#" className="hover:text-[#D62828] transition-colors">Licensing</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;