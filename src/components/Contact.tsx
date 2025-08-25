import React from 'react';
import { Phone, Mail, ArrowRight } from 'lucide-react';

interface ContactProps {
  isVisible: boolean;
}

const Contact: React.FC<ContactProps> = ({ isVisible }) => {
  const handleCTAClick = () => {
    window.open('https://docs.google.com/forms/d/e/1FAIpQLScAep5a5wnZejnccPy_HomFBuDad_hp6qoDInJTNbwvbfALtQ/viewform', '_blank');
  };

  return (
    <section
      id="contact"
      data-section
      className="py-20 bg-gradient-to-br from-[#0A1D37] via-[#1a2a4a] to-[#0A1D37] relative overflow-hidden"
    >
      {/* Background Elements */}
      <div className="absolute inset-0">
        <div className="absolute top-10 right-10 w-32 h-32 bg-[#D62828] rounded-full opacity-5 animate-pulse" />
        <div className="absolute bottom-20 left-10 w-24 h-24 bg-[#0A1D37] rounded-full opacity-10 animate-pulse" style={{ animationDelay: '1s' }} />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div
          className={`transform transition-all duration-1000 ${
            isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
          }`}
        >
          {/* Section Header */}
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6 font-montserrat uppercase tracking-wide">
              Ready to Start Your Solar Journey?
            </h2>
            <div className="w-24 h-1 bg-[#D62828] mx-auto mb-4" />
            <p className="text-xl md:text-2xl text-gray-300 max-w-3xl mx-auto leading-relaxed font-open-sans">
              Find out how much you can save today with a free consultation
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* CTA Section */}
            <div
              className={`text-center lg:text-left ${
                isVisible 
                  ? 'translate-x-0 opacity-100' 
                  : '-translate-x-10 opacity-0'
              } transition-all duration-1000 delay-300`}
            >
              <div className="bg-white/10 backdrop-blur-sm p-8 rounded-2xl border border-white/20">
                <h3 className="text-2xl md:text-3xl font-bold text-white mb-6 font-montserrat">
                  Get Your Free Solar Quote
                </h3>
                <p className="text-gray-300 mb-8 font-open-sans">
                  No obligation. No pressure. Just honest advice and real savings estimates 
                  tailored to your home and energy needs.
                </p>
                
                <button
                  onClick={handleCTAClick}
                  className="group w-full sm:w-auto bg-[#D62828] hover:bg-red-700 text-white font-bold py-4 px-8 rounded-lg text-lg transition-all duration-300 transform hover:scale-105 shadow-2xl font-montserrat uppercase tracking-wide"
                >
                  <span className="flex items-center justify-center space-x-3">
                    <span>Start the Process</span>
                    <ArrowRight className="h-6 w-6 group-hover:translate-x-1 transition-transform" />
                  </span>
                </button>

                <p className="text-sm text-gray-400 mt-4 font-open-sans">
                  ✓ Free consultation • ✓ Custom proposal • ✓ $0 down options
                </p>
              </div>
            </div>

            {/* Contact Information */}
            <div
              className={`${
                isVisible 
                  ? 'translate-x-0 opacity-100' 
                  : 'translate-x-10 opacity-0'
              } transition-all duration-1000 delay-500`}
            >
              <div className="space-y-8">
                <h3 className="text-2xl font-bold text-white mb-6 font-montserrat">
                  Get in Touch Today
                </h3>
                
                {/* Phone */}
                <div className="flex items-center space-x-4">
                  <div className="bg-[#D62828] p-4 rounded-full">
                    <Phone className="h-8 w-8 text-white" />
                  </div>
                  <div>
                    <p className="text-gray-400 text-sm font-open-sans">Call us directly</p>
                    <a
                      href="tel:856-308-5144"
                      className="text-xl font-bold text-white hover:text-[#D62828] transition-colors font-montserrat"
                    >
                      856-308-5144
                    </a>
                  </div>
                </div>

                {/* Emails */}
                <div className="flex items-start space-x-4">
                  <div className="bg-[#0A1D37] p-4 rounded-full">
                    <Mail className="h-8 w-8 text-white" />
                  </div>
                  <div>
                    <p className="text-gray-400 text-sm mb-2 font-open-sans">Email us</p>
                    <div className="space-y-1">
                      <a
                        href="mailto:admin@solar4heroes.com"
                        className="block text-white hover:text-[#D62828] transition-colors font-open-sans"
                      >
                        admin@solar4heroes.com
                      </a>
                      <a
                        href="mailto:cj@solar4heroes.com"
                        className="block text-white hover:text-[#D62828] transition-colors font-open-sans"
                      >
                        cj@solar4heroes.com
                      </a>
                      <a
                        href="mailto:aj@solar4heroes.com"
                        className="block text-white hover:text-[#D62828] transition-colors font-open-sans"
                      >
                        aj@solar4heroes.com
                      </a>
                    </div>
                  </div>
                </div>

                {/* Response Time */}
                <div className="bg-white/10 backdrop-blur-sm p-6 rounded-xl border border-white/20">
                  <h4 className="text-lg font-bold text-white mb-2 font-montserrat">
                    Fast Response Guarantee
                  </h4>
                  <p className="text-gray-300 text-sm font-open-sans">
                    We typically respond within 2 hours during business hours. 
                    Weekend and evening responses within 24 hours.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;