import React from 'react';
import { Check, TrendingUp, Shield, Users, Zap } from 'lucide-react';

interface WhyChooseUsProps {
  isVisible: boolean;
}

const WhyChooseUs: React.FC<WhyChooseUsProps> = ({ isVisible }) => {
  const benefits = [
    "$0-down financing, start saving immediately",
    "Access to all tax credits, rebates, and incentives", 
    "We shop around for the best deal for you",
    "Dedicated Energy Specialist — one point of contact",
    "Every project donates to local charities"
  ];

  return (
    <section
      id="why"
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
              Why Choose Solar 4 Heroes?
            </h2>
            <div className="w-24 h-1 bg-[#0A1D37] mx-auto mb-4" />
          </div>

          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Content */}
            <div
              className={`${
                isVisible 
                  ? 'translate-x-0 opacity-100' 
                  : '-translate-x-10 opacity-0'
              } transition-all duration-1000 delay-300`}
            >
              <div className="space-y-6">
                {benefits.map((benefit, index) => (
                  <div
                    key={index}
                    className={`flex items-start space-x-4 ${
                      isVisible 
                        ? 'translate-y-0 opacity-100' 
                        : 'translate-y-5 opacity-0'
                    }`}
                    style={{ transitionDelay: `${(index + 1) * 200}ms` }}
                  >
                    <div className="bg-[#0A1D37] p-2 rounded-full flex-shrink-0">
                      <Check className="h-5 w-5 text-white" />
                    </div>
                    <p className="text-lg text-[#333333] font-open-sans leading-relaxed">
                      {benefit}
                    </p>
                  </div>
                ))}
              </div>

              {/* Stats */}
              <div className="grid grid-cols-2 gap-6 mt-12">
                <div className="text-center p-6 bg-white rounded-xl shadow-lg">
                  <div className="bg-[#D62828] p-3 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-3">
                    <TrendingUp className="h-8 w-8 text-white" />
                  </div>
                  <div className="text-3xl font-bold text-[#0A1D37] font-montserrat mb-1">90%</div>
                  <div className="text-sm text-[#333333]">Average Savings</div>
                </div>
                <div className="text-center p-6 bg-white rounded-xl shadow-lg">
                  <div className="bg-[#0A1D37] p-3 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-3">
                    <Shield className="h-8 w-8 text-white" />
                  </div>
                  <div className="text-3xl font-bold text-[#0A1D37] font-montserrat mb-1">25</div>
                  <div className="text-sm text-[#333333]">Year Warranty</div>
                </div>
              </div>
            </div>

            {/* Image */}
            <div
              className={`${
                isVisible 
                  ? 'translate-x-0 opacity-100' 
                  : 'translate-x-10 opacity-0'
              } transition-all duration-1000 delay-500`}
            >
              <div className="relative">
                <img
                  src="https://images.pexels.com/photos/159397/solar-panel-array-power-sun-electricity-159397.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop"
                  alt="Solar installation team - replace with Solar 4 Heroes image"
                  className="rounded-2xl shadow-2xl w-full h-[400px] object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-tr from-[#0A1D37]/20 to-transparent rounded-2xl" />
                
                {/* Floating Cards */}
                <div className="absolute -bottom-6 -left-6 bg-white p-4 rounded-xl shadow-xl">
                  <div className="flex items-center space-x-3">
                    <Users className="h-8 w-8 text-[#0A1D37]" />
                    <div>
                      <div className="text-2xl font-bold text-[#0A1D37] font-montserrat">1000+</div>
                      <div className="text-sm text-[#333333]">Happy Customers</div>
                    </div>
                  </div>
                </div>
                
                <div className="absolute -top-6 -right-6 bg-white p-4 rounded-xl shadow-xl">
                  <div className="flex items-center space-x-3">
                    <Zap className="h-8 w-8 text-[#D62828]" />
                    <div>
                      <div className="text-2xl font-bold text-[#0A1D37] font-montserrat">5MW+</div>
                      <div className="text-sm text-[#333333]">Solar Installed</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;