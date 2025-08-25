import React from 'react';
import { MessageCircle, FileText, CreditCard, CheckCircle, Wrench, Power, Headphones } from 'lucide-react';

interface HowItWorksProps {
  isVisible: boolean;
}

const HowItWorks: React.FC<HowItWorksProps> = ({ isVisible }) => {
  const steps = [
    {
      icon: MessageCircle,
      title: "Free Consultation",
      description: "We assess your energy needs and roof condition"
    },
    {
      icon: FileText,
      title: "Custom Proposal",
      description: "Receive a detailed proposal with savings projections"
    },
    {
      icon: CreditCard,
      title: "$0-Down Financing",
      description: "Flexible financing options with no upfront costs"
    },
    {
      icon: CheckCircle,
      title: "Permits & Approvals",
      description: "We handle all paperwork and regulatory requirements"
    },
    {
      icon: Wrench,
      title: "Fast Installation",
      description: "Professional installation by certified technicians"
    },
    {
      icon: Power,
      title: "System Activation",
      description: "Your system goes live and starts generating savings"
    },
    {
      icon: Headphones,
      title: "Ongoing Support",
      description: "24/7 monitoring and customer support for life"
    }
  ];

  return (
    <section
      id="how"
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
              How It Works
            </h2>
            <div className="w-24 h-1 bg-[#D62828] mx-auto mb-8" />
            <p className="text-lg md:text-xl text-[#333333] max-w-3xl mx-auto leading-relaxed font-open-sans">
              Our streamlined process makes going solar simple and stress-free
            </p>
          </div>

          {/* Timeline */}
          <div className="relative">
            {/* Desktop Timeline */}
            <div className="hidden lg:block">
              <div className="flex justify-between items-center mb-8">
                {steps.map((_, index) => (
                  <div key={index} className="flex-1 relative">
                    {index < steps.length - 1 && (
                      <div className="absolute top-1/2 left-1/2 w-full h-1 bg-[#D62828] transform -translate-y-1/2" />
                    )}
                    <div className="relative z-10 w-4 h-4 bg-[#D62828] rounded-full mx-auto" />
                  </div>
                ))}
              </div>
              
              <div className="grid grid-cols-7 gap-4">
                {steps.map((step, index) => (
                  <div
                    key={index}
                    className={`text-center ${
                      isVisible 
                        ? 'translate-y-0 opacity-100' 
                        : 'translate-y-10 opacity-0'
                    }`}
                    style={{ transitionDelay: `${index * 150}ms` }}
                  >
                    <div className="bg-[#0A1D37] p-4 rounded-full w-20 h-20 flex items-center justify-center mx-auto mb-4">
                      <step.icon className="h-8 w-8 text-[#D62828]" />
                    </div>
                    <h3 className="text-lg font-bold text-[#0A1D37] mb-2 font-montserrat">
                      {step.title}
                    </h3>
                    <p className="text-sm text-[#333333] font-open-sans">
                      {step.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Mobile Timeline */}
            <div className="lg:hidden">
              {steps.map((step, index) => (
                <div
                  key={index}
                  className={`flex items-start mb-8 ${
                    isVisible 
                      ? 'translate-y-0 opacity-100' 
                      : 'translate-y-10 opacity-0'
                  }`}
                  style={{ transitionDelay: `${index * 150}ms` }}
                >
                  <div className="flex flex-col items-center mr-4">
                    <div className="bg-[#0A1D37] p-3 rounded-full flex items-center justify-center">
                      <step.icon className="h-6 w-6 text-[#D62828]" />
                    </div>
                    {index < steps.length - 1 && (
                      <div className="w-1 h-16 bg-[#D62828] mt-2" />
                    )}
                  </div>
                  <div className="flex-1 pt-2">
                    <h3 className="text-xl font-bold text-[#0A1D37] mb-2 font-montserrat">
                      {index + 1}. {step.title}
                    </h3>
                    <p className="text-[#333333] font-open-sans">
                      {step.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;