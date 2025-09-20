import React, { useState, useEffect, useRef } from 'react';

const portfolioItems = [
  {
    image: 'https://raw.githubusercontent.com/soubhagyarajput404-crypto/files/main/Yellow%20and%20Black%20Real%20Estate%20Promotion%20Instagram%20Post.png',
    title: 'Real Estate Instagram Ad',
  },
  {
    image: 'https://raw.githubusercontent.com/soubhagyarajput404-crypto/files/main/White%20and%20Brown%20Modern%20Home%20For%20Sale%20Billboard%20Square.png',
    title: 'Modern Home Billboard',
  },
  {
    image: 'https://raw.githubusercontent.com/soubhagyarajput404-crypto/files/main/Purple%2C%20Yellow%20and%20White%20Modern%208.8%20Sale%20Facebook%20Post%20(1080%20x%201350%20px).png',
    title: 'Seasonal Sale Event',
  },
  {
    image: 'https://raw.githubusercontent.com/soubhagyarajput404-crypto/files/main/WhatsApp%20Image%202025-09-20%20at%2017.15.36_b6e1feb9.jpg',
    title: 'Live Music Night Poster',
  },
];


const About: React.FC = () => {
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
    <section id="about" ref={sectionRef} className="py-16 md:py-24 bg-white overflow-hidden">
      <div className="container mx-auto px-6">
        <div className={`text-center mb-16 transition-all duration-700 ease-out ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <h2 className="text-4xl md:text-5xl font-bold text-slate-900">
            Poster Designs
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
            {portfolioItems.map((item, index) => (
              <div 
                key={index} 
                className={`bg-white rounded-lg shadow-lg overflow-hidden transform transition-all duration-700 ease-out hover:-translate-y-2 hover:scale-[1.02] hover:shadow-2xl hover:shadow-orange-500/20 ${isVisible ? 'opacity-100 translate-y-0 scale-100' : 'opacity-0 translate-y-10 scale-95'}`}
                style={{ transitionDelay: `${index * 100 + 200}ms` }}
              >
                <div className="aspect-w-4-5">
                    <img 
                        src={item.image} 
                        alt={item.title} 
                        className="w-full h-full object-cover" 
                    />
                </div>
              </div>
            ))}
        </div>
      </div>
       <style>{`
        .aspect-w-4-5 {
          position: relative;
          width: 100%;
          padding-bottom: 125%; /* 5 / 4 = 1.25 */
        }
        .aspect-w-4-5 > img {
            position: absolute;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
        }
      `}</style>
    </section>
  );
};

export default About;