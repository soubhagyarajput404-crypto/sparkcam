import React, { useState, useEffect, useRef } from 'react';

const portfolioItems = [
  {
    image: 'https://raw.githubusercontent.com/soubhagyarajput404-crypto/files/main/Yellow%20and%20Black%20Real%20Estate%20Promotion%20Instagram%20Post.png',
    category: 'Social Media Promotion',
    title: 'Real Estate Instagram Ad',
    result: 'Generated 200+ qualified leads',
  },
  {
    image: 'https://raw.githubusercontent.com/soubhagyarajput404-crypto/files/main/White%20and%20Brown%20Modern%20Home%20For%20Sale%20Billboard%20Square.png',
    category: 'Brand Identity',
    title: 'Modern Home Billboard',
    result: 'Increased brand recognition by 30%',
  },
  {
    image: 'https://raw.githubusercontent.com/soubhagyarajput404-crypto/files/main/Purple%2C%20Yellow%20and%20White%20Modern%208.8%20Sale%20Facebook%20Post%20(1080%20x%201350%20px).png',
    category: 'E-commerce Campaign',
    title: 'Seasonal Sale Event',
    result: 'Achieved 4x Return on Ad Spend',
  },
  {
    image: 'https://raw.githubusercontent.com/soubhagyarajput404-crypto/files/main/WhatsApp%20Image%202025-09-20%20at%2017.15.36_b6e1feb9.jpg',
    category: 'Event Promotion',
    title: 'Live Music Night Poster',
    result: 'Sold out tickets in 48 hours',
  },
   {
    image: 'https://raw.githubusercontent.com/soubhagyarajput404-crypto/files/main/WhatsApp%20Image%202025-09-20%20at%2017.16.48_3706a20f.jpg',
    category: 'Food & Beverage Ad',
    title: 'Cafe Grand Opening',
    result: '25% increase in foot traffic',
  },
  {
    image: 'https://raw.githubusercontent.com/soubhagyarajput404-crypto/files/main/WhatsApp%20Image%202025-09-20%20at%2017.16.49_8cd049cb.jpg',
    category: 'Product Promotion',
    title: 'Special Menu Feature',
    result: 'Featured item sales up by 70%',
  },
   {
    image: 'https://raw.githubusercontent.com/soubhagyarajput404-crypto/files/main/WhatsApp%20Image%202025-09-20%20at%2017.15.37_44bf1749.jpg',
    category: 'Event Announcement',
    title: 'Rock Fest Lineup',
    result: 'Reached 1M+ users organically',
  },
  {
    image: 'https://raw.githubusercontent.com/soubhagyarajput404-crypto/files/main/WhatsApp%20Image%202025-09-20%20at%2017.15.38_eebfbad3.jpg',
    category: 'Client Testimonial',
    title: 'Happy Customer Spotlight',
    result: 'Boosted social proof and trust',
  },
];

const PortfolioCard: React.FC<{ item: typeof portfolioItems[0] }> = ({ item }) => (
  <div className="group relative overflow-hidden rounded-lg shadow-lg transform transition-transform duration-300 hover:scale-[1.02] hover:shadow-xl">
    <img src={item.image} alt={item.title} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent"></div>
    <div className="absolute bottom-0 left-0 p-6 text-white">
      <p className="text-sm font-semibold text-orange-300 mb-1">{item.category}</p>
      <h3 className="text-2xl font-bold">{item.title}</h3>
      <div className="mt-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300 transform group-hover:-translate-y-2">
        <p className="bg-orange-500 text-white font-bold py-2 px-3 inline-block rounded-md text-sm">{item.result}</p>
      </div>
    </div>
  </div>
);

const Portfolio: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);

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
    <section id="portfolio" className="py-20 md:py-32 bg-white">
      <div ref={sectionRef} className="container mx-auto px-6">
        <div className={`text-center mb-16 transition-all duration-700 ease-out ${isVisible ? 'opacity-100 translate-y-0 scale-100' : 'opacity-0 translate-y-10 scale-95'}`}>
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-slate-900">Our Work</h2>
          <p className="text-lg text-slate-600 max-w-3xl mx-auto">
            We don't just talk the talk. Here's a glimpse of the sparks we've ignited for our clients.
          </p>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {portfolioItems.map((item, index) => (
             <div 
              key={index} 
              className={`transition-all duration-700 ease-out ${isVisible ? 'opacity-100 translate-y-0 scale-100' : 'opacity-0 translate-y-10 scale-95'}`} 
              style={{ transitionDelay: `${index * 100 + 200}ms` }}
            >
              <PortfolioCard item={item} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Portfolio;