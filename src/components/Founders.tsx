import React from 'react';

interface FoundersProps {
  isVisible: boolean;
}

const Founders: React.FC<FoundersProps> = ({ isVisible }) => {
  return (
    <section
      id="founders"
      data-section
      className="py-20 bg-white"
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
              Meet Our Team
            </h2>
            <div className="w-24 h-1 bg-[#D62828] mx-auto mb-8" />
            <p className="text-lg md:text-xl text-[#333333] max-w-3xl mx-auto leading-relaxed font-open-sans">
              Dedicated professionals committed to bringing clean energy to your home
            </p>
          </div>

          {/* Founders Cards */}
          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {/* First Founder - AJ */}
            <div
              className={`bg-[#F5F5F5] p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 text-center ${
                isVisible 
                  ? 'translate-y-0 opacity-100' 
                  : 'translate-y-10 opacity-0'
              }`}
            >
              {/* Profile Image */}
              <div className="w-32 h-32 mx-auto mb-6 rounded-full overflow-hidden border-4 border-[#D62828]">
                <img
                  src="/assets/images/AJ headshot S4H.png"
                  alt="AJ Curcio"
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Name and Title */}
              <h3 className="text-2xl font-bold text-[#0A1D37] mb-2 font-montserrat">
                AJ Curcio
              </h3>
              <p className="text-[#D62828] font-semibold mb-4 font-open-sans">
                Partner | Chief Operating Officer
              </p>
              <p className="text-[#333333] font-open-sans leading-relaxed">
                aj@solar4heroes.com
              </p>
            </div>

            {/* Second Founder - Placeholder */}
            <div
              className={`bg-[#F5F5F5] p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 text-center ${
                isVisible 
                  ? 'translate-y-0 opacity-100' 
                  : 'translate-y-10 opacity-0'
              }`}
              style={{ transitionDelay: '200ms' }}
            >
              {/* Profile Image */}
              <div className="w-32 h-32 mx-auto mb-6 rounded-full overflow-hidden border-4 border-[#D62828]">
                <div className="w-full h-full bg-gradient-to-br from-[#0A1D37] to-[#1a2a4a] flex items-center justify-center">
                  <span className="text-white text-sm font-semibold">Photo Coming Soon</span>
                </div>
              </div>

              {/* Name and Title */}
              <h3 className="text-2xl font-bold text-[#0A1D37] mb-2 font-montserrat">
                Founder Name
              </h3>
              <p className="text-[#D62828] font-semibold mb-4 font-open-sans">
                Co-Founder & Title
              </p>
              <p className="text-[#333333] font-open-sans leading-relaxed">
                Bio and background information will be added here. This space will showcase their experience and passion for solar energy.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Founders;