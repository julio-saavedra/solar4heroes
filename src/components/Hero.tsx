import React from 'react';
import { ArrowRight } from 'lucide-react';

interface HeroProps {
  isVisible: boolean;
}

const Hero: React.FC<HeroProps> = ({ isVisible }) => {
  const handleCTAClick = () => {
    window.open('https://docs.google.com/forms/d/e/1FAIpQLScAep5a5wnZejnccPy_HomFBuDad_hp6qoDInJTNbwvbfALtQ/viewform', '_blank');
  };

  return (
    <section
      id="hero"
      data-section
      className="relative h-screen flex items-center justify-center bg-gradient-to-br from-[#0A1D37] via-[#1a2a4a] to-[#0A1D37] overflow-hidden py-4"
    >
      {/* Background Image Overlay */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-20"
        style={{
          backgroundImage: 'url(https://images.pexels.com/photos/9875441/pexels-photo-9875441.jpeg?auto=compress&cs=tinysrgb&w=1920&h=1280&fit=crop)'
        }}
      />
      
      {/* Animated Background Elements */}
      <div className="absolute inset-0">
        <div className="absolute top-20 left-10 w-20 h-20 bg-[#D62828] rounded-full opacity-10 animate-pulse" />
        <div className="absolute top-1/2 left-1/4 w-12 h-12 bg-[#D62828] rounded-full opacity-10 animate-pulse" style={{ animationDelay: '2s' }} />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div
          className={`transform transition-all duration-1000 ${
            isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
          }`}
        >
          {/* Main Headline */}
          <h1 className="text-3xl md:text-5xl lg:text-6xl font-bold text-white mb-4 font-montserrat uppercase tracking-tight">
            <span className="block">Solar Made</span>
            <span className="block text-[#D62828]">Simple.</span>
            <span className="block">Savings Made</span>
            <span className="block text-[#0A1D37]">Real.</span>
          </h1>

          {/* Subtext */}
          <p className="text-lg md:text-xl text-gray-300 mb-6 max-w-3xl mx-auto leading-relaxed font-open-sans">
            $0-down solar for homeowners. Every project helps your community.
          </p>

          {/* CTA Button */}
          <button
            onClick={handleCTAClick}
            className="group bg-[#D62828] hover:bg-red-700 text-white font-bold py-3 px-6 md:px-10 rounded-lg text-base md:text-lg transition-all duration-300 transform hover:scale-105 shadow-2xl font-montserrat uppercase tracking-wide"
          >
            <span className="flex items-center space-x-3">
              <span>Start the Process</span>
              <ArrowRight className="h-6 w-6 group-hover:translate-x-1 transition-transform" />
            </span>
          </button>

          {/* Trust Indicators */}
          <div className="mt-8 pt-6 border-t border-gray-600">
            <p className="text-gray-400 mb-3 font-open-sans text-sm">Trusted by thousands of homeowners</p>
            
            {/* Two-row layout for better mobile experience */}
            <div className="space-y-4">
              {/* Top row: $0 Down Payment and 100% Satisfaction */}
              <div className="flex justify-center items-center space-x-6 md:space-x-12">
                <div className="text-center">
                  <div className="text-xl md:text-2xl font-bold text-[#D62828] font-montserrat">$0</div>
                  <div className="text-xs text-gray-400">Down Payment</div>
                </div>
                <div className="text-center">
                  <div className="text-xl md:text-2xl font-bold text-[#0A1D37] font-montserrat">100%</div>
                  <div className="text-xs text-gray-400">Satisfaction</div>
                </div>
              </div>
              
              {/* Bottom row: 24/7 Support centered */}
              <div className="flex justify-center">
                <div className="text-center">
                  <div className="text-xl md:text-2xl font-bold text-white font-montserrat">24/7</div>
                  <div className="text-xs text-gray-400">Support</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;