import React, { useEffect, useState } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import HowItWorks from './components/HowItWorks';
import WhyChooseUs from './components/WhyChooseUs';
import Founders from './components/Founders';
import Testimonials from './components/Testimonials';
import FAQ from './components/FAQ';
import Contact from './components/Contact';
import Footer from './components/Footer';

function App() {
  const [isVisible, setIsVisible] = useState<{ [key: string]: boolean }>({});

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsVisible(prev => ({
              ...prev,
              [entry.target.id]: true
            }));
          }
        });
      },
      { threshold: 0.1 }
    );

    const sections = document.querySelectorAll('[data-section]');
    sections.forEach((section) => observer.observe(section));

    return () => {
      sections.forEach((section) => observer.unobserve(section));
    };
  }, []);

  return (
    <div className="min-h-screen bg-white">
      <Header />
      <Hero isVisible={isVisible.hero} />
      <About isVisible={isVisible.about} />
      <HowItWorks isVisible={isVisible.how} />
      <WhyChooseUs isVisible={isVisible.why} />
      <Founders isVisible={isVisible.founders} />
      <Testimonials isVisible={isVisible.testimonials} />
      <FAQ isVisible={isVisible.faq} />
      <Contact isVisible={isVisible.contact} />
      <Footer />
    </div>
  );
}

export default App;