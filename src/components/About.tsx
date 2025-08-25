import React from 'react';
import { Search, Home, DollarSign, Heart } from 'lucide-react';

interface AboutProps {
  isVisible: boolean;
}

const About: React.FC<AboutProps> = ({ isVisible }) => {
  const contentBlocks = [
    {
      icon: Search,
      emoji: "🔍",
      title: "Independent. Transparent. On Your Side.",
      description: "We're an independent solar brokerage — which means we're not tied to one installer or lender. Instead, we shop your project across a trusted network of installers, financing partners, and certified contractors — so you get options that actually fit your home and your budget."
    },
    {
      icon: Home,
      emoji: "🏠",
      title: "More Than Just Panels",
      description: "Need a new roof? Tree work? Electrical upgrades? We've got you covered. Every contractor we recommend is vetted for quality, pricing, and service — so you don't have to chase 5 different companies."
    },
    {
      icon: DollarSign,
      emoji: "💸",
      title: "$0 Down. No Headaches.",
      description: "You get premium products and service — without paying a dollar upfront. We make clean energy simple, affordable, and homeowner-first."
    },
    {
      icon: Heart,
      emoji: "❤️",
      title: "Our Promise",
      description: "No hard sells. No pressure. Just honest advice, full transparency, and a team that treats your home like it's our own."
    }
  ];

  return (
    <section
      id="about"
      data-section
      className="py-20 bg-[#F5F5F5]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div
          className={`transform transition-all duration-1000 ${
            isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
          }`}
        >
          {/* Section Header */}
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-[#0A1D37] mb-6 font-montserrat uppercase tracking-wide">
              Who We Are
            </h2>
            <div className="w-24 h-1 bg-[#D62828] mx-auto mb-4" />
            
            {/* Main intro */}
            <div className="max-w-4xl mx-auto mb-8">
              <h3 className="text-2xl md:text-3xl font-bold text-[#0A1D37] mb-4 font-montserrat">
                Solar 4 Heroes — Built for Homeowners
              </h3>
              <p className="text-lg md:text-xl text-[#333333] leading-relaxed font-open-sans mb-4">
                We're not just a solar company. We're your advocate.
              </p>
              <p className="text-lg md:text-xl text-[#333333] leading-relaxed font-open-sans">
                Our job is simple: find you the best solar solution at the best price — no stress, no gimmicks.
              </p>
            </div>
          </div>

          {/* Content Blocks */}
          <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto">
            {contentBlocks.map((block, index) => (
              <div
                key={index}
                className={`bg-white p-8 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 text-center ${
                  isVisible 
                    ? 'translate-y-0 opacity-100' 
                    : 'translate-y-10 opacity-0'
                }`}
                style={{ transitionDelay: `${index * 200}ms` }}
              >
                <div className="flex items-center justify-center mb-4">
                  <div className="bg-gradient-to-br from-[#0A1D37] to-[#1a2a4a] p-3 rounded-full">
                    <block.icon className="h-6 w-6 text-white" />
                  </div>
                </div>
                <h3 className="text-xl font-bold text-[#0A1D37] mb-4 font-montserrat">
                  {block.title}
                </h3>
                <p className="text-[#333333] font-open-sans leading-relaxed text-left">
                  {block.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;