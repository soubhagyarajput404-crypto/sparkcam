import React, { useState, useEffect, useRef } from 'react';

const animatedPosters = [
  'https://raw.githubusercontent.com/soubhagyarajput404-crypto/files/main/Beige%20and%20Black%20Modern%20Home%20Sale%20YouTube%20Video%20(Mobile%20Video).mp4',
  'https://raw.githubusercontent.com/soubhagyarajput404-crypto/files/main/Black%20and%20Gold%20Elegant%20Indian%20Jewelry%20Sale%20Poster%20(1080%20x%201350%20px)%20(Mobile%20Video).mp4',
  'https://raw.githubusercontent.com/soubhagyarajput404-crypto/files/main/Black%20and%20Yellow%20Modern%20Kitchen%20Appliance%20Sale%20Instagram%20Post%20(Mobile%20Video).mp4',
  'https://raw.githubusercontent.com/soubhagyarajput404-crypto/files/main/Blue%20White%20Modern%20Interior%20Design%20Home%20Magazine%20Cover%20%20(Mobile%20Video).mp4'
];

const AnimatedPosters: React.FC = () => {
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
    <section id="animated-works" ref={sectionRef} className="py-16 md:py-24">
      <div className="container mx-auto px-6">
        <div className={`text-center mb-16 transition-all duration-700 ease-out ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-slate-900">Animated Posters</h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {animatedPosters.map((videoSrc, index) => (
            <div
              key={index}
              className={`bg-white rounded-lg shadow-lg overflow-hidden transform transition-all duration-700 ease-out hover:-translate-y-2 hover:scale-[1.02] hover:shadow-2xl hover:shadow-orange-500/20 ${isVisible ? 'opacity-100 translate-y-0 scale-100' : 'opacity-0 translate-y-10 scale-95'}`}
              style={{ transitionDelay: `${index * 100 + 200}ms` }}
            >
              <div className="aspect-w-9 aspect-h-16">
                 <video
                  className="w-full h-full object-cover"
                  src={videoSrc}
                  autoPlay
                  loop
                  muted
                  playsInline
                >
                  Your browser does not support the video tag.
                </video>
              </div>
            </div>
          ))}
        </div>
      </div>
       <style>{`
        .aspect-w-9 {
          position: relative;
        }
        .aspect-h-16 {
          padding-bottom: 177.77%;
        }
        .aspect-w-9 > video, .aspect-h-16 > video {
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

export default AnimatedPosters;