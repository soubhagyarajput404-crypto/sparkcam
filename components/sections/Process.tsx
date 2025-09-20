import React, { useState, useEffect, useRef } from 'react';

const processSteps = [
  {
    step: '01',
    title: 'Discovery & Strategy',
    description: 'We dive deep into your brand, audience, and goals to build a bespoke strategy for success.',
  },
  {
    step: '02',
    title: 'Creative Development',
    description: 'Our team crafts compelling content, from stunning visuals to viral-worthy video concepts.',
  },
  {
    step: '03',
    title: 'Campaign Execution',
    description: 'We launch your campaigns across targeted platforms, engaging your audience and building momentum.',
  },
  {
    step: '04',
    title: 'Analysis & Reporting',
    description: 'We track performance with data-driven insights and provide transparent reports on your ROI.',
  },
];

const Process: React.FC = () => {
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
    <section id="process" ref={sectionRef} className="py-16 md:py-24 bg-amber-100">
      <div className="container mx-auto px-6">
        <div className={`text-center mb-16 transition-all duration-700 ease-out ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-slate-900">Our Process</h2>
          <p className="text-lg text-slate-600 max-w-3xl mx-auto">
            A streamlined, collaborative journey from vision to victory.
          </p>
        </div>
        <div className="relative">
          <div 
            className="absolute left-1/2 top-0 bottom-0 w-px bg-orange-300 origin-top transition-transform duration-1000 ease-out hidden md:block" 
            style={{ transform: isVisible ? 'scaleY(1)' : 'scaleY(0)' }}
            aria-hidden="true"
          ></div>
          {processSteps.map((item, index) => (
            <div 
              key={index}
              className={`md:grid md:grid-cols-2 md:gap-8 items-center mb-12 transition-all duration-700 ease-out ${isVisible ? 'opacity-100' : 'opacity-0'}`}
              style={{ transitionDelay: `${index * 200 + 300}ms` }}
            >
              <div className={`flex items-center space-x-4 p-4 rounded-lg transition-colors  ${index % 2 === 0 ? 'md:order-1 md:translate-x-4' : 'md:order-2 md:text-right md:flex-row-reverse md:-translate-x-4'}`}>
                <div className={`text-5xl font-extrabold text-orange-500 transition-transform duration-500 ${isVisible ? 'scale-100' : 'scale-0'}`} style={{transitionDelay: `${index * 200 + 500}ms`}}>{item.step}</div>
                <div>
                  <h3 className="text-2xl font-bold text-slate-900">{item.title}</h3>
                </div>
              </div>
              <div className={`mt-4 md:mt-0 ${index % 2 === 0 ? 'md:order-2' : 'md:order-1'}`}>
                <p className="text-slate-600">{item.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Process;