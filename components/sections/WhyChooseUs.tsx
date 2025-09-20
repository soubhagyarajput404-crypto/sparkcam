import React, { useState, useEffect, useRef } from 'react';
import { CreativityIcon, ROIIcon, StorytellingIcon, PlatformIcon } from '../icons/IconComponents';

const differentiators = [
  {
    icon: CreativityIcon,
    title: 'Unmatched Creativity',
    description: 'We craft campaigns that break the mold and capture attention in a crowded digital world.',
  },
  {
    icon: ROIIcon,
    title: 'Data-Driven & ROI-Focused',
    description: 'Our strategies are built on data and AI-powered insights, ensuring every dollar you spend delivers tangible results.',
  },
  {
    icon: StorytellingIcon,
    title: 'Masterful Storytelling',
    description: 'We connect your brand with your audience through compelling narratives that resonate.',
  },
  {
    icon: PlatformIcon,
    title: 'Platform Experts',
    description: 'Deep, up-to-the-minute knowledge of modern platforms and their ever-changing algorithms.',
  },
];

const WhyChooseUs: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => {
      if (sectionRef.current) {
        observer.unobserve(sectionRef.current);
      }
    };
  }, []);

  return (
    <section id="why-choose-us" ref={sectionRef} className="py-16 md:py-24 bg-amber-100">
      <div className="container mx-auto px-6">
        <div className={`text-center mb-16 transition-all duration-700 ease-out ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-slate-900">Why Choose Us?</h2>
          <p className="text-lg text-slate-600 max-w-3xl mx-auto">
            In a sea of digital noise, we are the signal. We combine art and science to make your brand unforgettable.
          </p>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {differentiators.map((item, index) => (
            <div 
              key={index} 
              className={`text-center p-6 transition-opacity duration-700 ease-out ${isVisible ? 'opacity-100' : 'opacity-0'}`} 
              style={{ transitionDelay: `${index * 100 + 200}ms` }}
            >
              <div className="flex justify-center mb-4">
                <div className={`bg-white p-4 rounded-full shadow-md transition-transform duration-300 hover:scale-110 ${isVisible ? 'animate-bounce-in' : ''}`} style={{ animationDelay: `${index * 100 + 300}ms` }}>
                  <item.icon className="h-8 w-8 text-orange-500" />
                </div>
              </div>
              <h3 className="text-xl font-bold mb-2 text-slate-900">{item.title}</h3>
              <p className="text-slate-600">{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;