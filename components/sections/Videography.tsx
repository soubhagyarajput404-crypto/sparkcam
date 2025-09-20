import React, { useState, useEffect, useRef } from 'react';

const videos = [
  'https://raw.githubusercontent.com/soubhagyarajput404-crypto/files/main/LITTLE%20BEAR%20NNAJAJAJAJAJ.mp4',
  'https://raw.githubusercontent.com/soubhagyarajput404-crypto/files/main/MVI_1499_1.mp4',
];

const Videography: React.FC = () => {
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
    <section id="videography" ref={sectionRef} className="py-16 md:py-24 bg-white">
      <div className="container mx-auto px-6">
        <div className={`text-center mb-16 transition-all duration-700 ease-out ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-slate-900">Videography</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {videos.map((videoSrc, index) => (
            <div
              key={index}
              className={`bg-black rounded-lg shadow-lg overflow-hidden transform transition-all duration-700 ease-out hover:-translate-y-2 hover:scale-[1.02] hover:shadow-2xl hover:shadow-orange-500/20 ${isVisible ? 'opacity-100 translate-y-0 scale-100' : 'opacity-0 translate-y-10 scale-95'}`}
              style={{ transitionDelay: `${index * 100 + 200}ms` }}
            >
              <div className="aspect-w-16 aspect-h-9">
                 <video
                  className="w-full h-full object-cover"
                  src={videoSrc}
                  autoPlay
                  loop
                  muted
                  playsInline
                  controls={false}
                >
                  Your browser does not support the video tag.
                </video>
              </div>
            </div>
          ))}
        </div>
      </div>
       <style>{`
        .aspect-w-16 {
          position: relative;
          width: 100%;
          padding-bottom: 56.25%; /* 16:9 aspect ratio */
        }
        .aspect-w-16 > video {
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

export default Videography;