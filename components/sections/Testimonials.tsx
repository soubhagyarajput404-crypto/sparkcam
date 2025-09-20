import React, { useState, useEffect, useRef } from 'react';

const testimonials = [
  {
    quote: "Working with Spark Cam was a game-changer. Our social media engagement skyrocketed, and we saw a tangible increase in sales. Truly a master of digital marketing!",
    name: 'Jane Doe',
    company: 'CEO, FutureWear Co.',
  },
  {
    quote: "The ad campaigns were brilliant! We achieved a 5x ROAS, far exceeding our expectations. The creativity and strategic thinking are top-notch.",
    name: 'John Smith',
    company: 'Founder, GourmetGo',
  },
  {
    quote: "I was amazed by the organic reach of our new Reels series. It captured our brand's essence perfectly and connected with our audience on a whole new level.",
    name: 'Emily White',
    company: 'Marketing Director, EcoVibe',
  },
];

const Testimonials: React.FC = () => {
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
    <section id="testimonials" ref={sectionRef} className="py-20 md:py-32 bg-white">
      <div className="container mx-auto px-6">
        <div className={`text-center mb-16 transition-all duration-700 ease-out ${isVisible ? 'opacity-100 translate-y-0 scale-100' : 'opacity-0 translate-y-10 scale-95'}`}>
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-slate-900">What Our Clients Say</h2>
          <p className="text-lg text-slate-600 max-w-3xl mx-auto">
            Real results from real businesses. Here's what they have to say about our collaboration.
          </p>
        </div>
        <div className="grid md:grid-cols-1 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div 
              key={index}
              className={`bg-amber-50/50 p-8 rounded-lg border border-amber-200 shadow-md transform transition-all duration-700 ease-out hover:-translate-y-2 hover:scale-[1.02] ${isVisible ? 'opacity-100 translate-y-0 scale-100' : 'opacity-0 translate-y-10 scale-95'}`}
              style={{ transitionDelay: `${index * 100 + 200}ms` }}
            >
              <p className="text-slate-700 italic mb-6">"{testimonial.quote}"</p>
              <div className="text-right">
                <p className="font-bold text-lg text-orange-500">{testimonial.name}</p>
                <p className="text-slate-500">{testimonial.company}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;