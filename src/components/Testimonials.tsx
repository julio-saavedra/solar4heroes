import React, { useState, useEffect } from 'react';
import { Quote, ChevronLeft, ChevronRight, Star } from 'lucide-react';

interface TestimonialsProps {
  isVisible: boolean;
}

const Testimonials: React.FC<TestimonialsProps> = ({ isVisible }) => {
  const [currentSlide, setCurrentSlide] = useState(0);
  
  const testimonials = [
    {
      name: "Genesis Ortiz",
      content: "AJ & solar 4 heroes were amazing start to finish. We were in contract with another company and solar 4 heroes got us a much better deal! they took great care of my parents and i and we are super happy to have come across them. 10/10 highly recommended !!!",
      rating: 5,
      savings: "$1,200/year"
    },
    {
      name: "Julia Bradley",
      content: "Solar 4 heroes was the only company that genuinely wanted to help us out. Felt like all the other companies were slick salespeople. Solar 4 heroes had the best price, explanation, and service. One of the best experiences I've ever had with a company ever.",
      rating: 5,
      savings: "$1,800/year"
    },
    {
      name: "Jade Robidoux",
      content: "\"Solar 4 Heroes, solar made easy\", is the perfect name for this company. CJ and AJ were efficient, patient and concise. I looked into Solar, for my retired, 68 year old dad, after hearing how many advantages there are in switching to Solar. From substantially lowering monthly electric bills to contributing towards environmentally friendly causes. We are very happy with our choice in switching to Solar from our previous electric company. If you're looking for a company that will make this process easy and comprehensive, I'd recommend checking them out! Thank you, CJ and AJ!",
      rating: 5,
      savings: "$2,400/year"
    }
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [testimonials.length]);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % testimonials.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  return (
    <section
      id="testimonials"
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
              What Our Heroes Say
            </h2>
            <div className="w-24 h-1 bg-[#D62828] mx-auto mb-8" />
            <p className="text-lg md:text-xl text-[#333333] max-w-3xl mx-auto leading-relaxed font-open-sans">
              Real stories from real homeowners who made the switch to solar
            </p>
          </div>

          {/* Testimonial Slider */}
          <div className="relative max-w-4xl mx-auto">
            <div className="bg-gradient-to-br from-[#0A1D37] to-[#1a2a4a] rounded-2xl p-8 md:p-12 text-white shadow-2xl">
              <div className="flex justify-center mb-6">
                <Quote className="h-12 w-12 text-[#D62828]" />
              </div>
              
              <div className="text-center">
                <p className="text-xl md:text-2xl mb-8 leading-relaxed font-open-sans italic">
                  "{testimonials[currentSlide].content}"
                </p>
                
                <div className="flex justify-center mb-4">
                  {[...Array(testimonials[currentSlide].rating)].map((_, index) => (
                    <Star key={index} className="h-6 w-6 text-[#D62828] fill-current" />
                  ))}
                </div>
                
                <div className="mb-4">
                  <h4 className="text-xl font-bold font-montserrat">
                    {testimonials[currentSlide].name}
                  </h4>
                </div>
                
                <div className="inline-block bg-[#0A1D37] px-4 py-2 rounded-full text-white">
                  <span className="text-sm font-semibold">
                    Saves {testimonials[currentSlide].savings}
                  </span>
                </div>
              </div>
            </div>
            
            {/* Navigation Buttons */}
            <button
              onClick={prevSlide}
              className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-white hover:bg-gray-100 p-3 rounded-full shadow-lg transition-all duration-300"
            >
              <ChevronLeft className="h-6 w-6 text-[#0A1D37]" />
            </button>
            
            <button
              onClick={nextSlide}
              className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-white hover:bg-gray-100 p-3 rounded-full shadow-lg transition-all duration-300"
            >
              <ChevronRight className="h-6 w-6 text-[#0A1D37]" />
            </button>
            
            {/* Slide Indicators */}
            <div className="flex justify-center mt-8 space-x-2">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentSlide(index)}
                  className={`w-3 h-3 rounded-full transition-all duration-300 ${
                    currentSlide === index ? 'bg-[#D62828]' : 'bg-gray-300'
                  }`}
                />
              ))}
            </div>
          </div>

          {/* All Testimonials Grid (Desktop) */}
          <div className="hidden lg:grid lg:grid-cols-3 gap-8 mt-16">
            {testimonials.map((testimonial, index) => (
              <div
                key={index}
                className={`bg-[#F5F5F5] p-6 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 ${
                  isVisible 
                    ? 'translate-y-0 opacity-100' 
                    : 'translate-y-10 opacity-0'
                }`}
                style={{ transitionDelay: `${index * 200}ms` }}
              >
                <div className="flex justify-center mb-4">
                  {[...Array(testimonial.rating)].map((_, starIndex) => (
                    <Star key={starIndex} className="h-5 w-5 text-[#D62828] fill-current" />
                  ))}
                </div>
                <p className="text-[#333333] mb-4 font-open-sans italic">
                  "{testimonial.content}"
                </p>
                <div className="text-center">
                  <h4 className="font-bold text-[#0A1D37] font-montserrat">
                    {testimonial.name}
                  </h4>
                  <div className="mt-2 inline-block bg-[#0A1D37] text-white px-3 py-1 rounded-full text-xs">
                    Saves {testimonial.savings}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;