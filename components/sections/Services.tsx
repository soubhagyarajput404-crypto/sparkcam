import React, { useState, useEffect, useRef } from 'react';
import { SocialMediaIcon, AdsIcon, ContentIcon, SeoIcon, JingleIcon, CameraIcon, AnalyticsIcon, GmbIcon } from '../icons/IconComponents';

const services = [
  {
    icon: SocialMediaIcon,
    title: 'Social Media Management',
    description: 'Full management for Instagram, Facebook, & YouTube. Content strategy, scheduling, and community engagement.',
  },
  {
    icon: AdsIcon,
    title: 'Ad Strategy & Management',
    description: 'Creation and optimization of targeted ad campaigns on Meta platforms for maximum reach and ROI.',
  },
  {
    icon: ContentIcon,
    title: 'Creative Content & Copywriting',
    description: 'Engaging post designs and compelling copy. Specializing in Reels creation for ads and brand awareness.',
  },
  {
    icon: SeoIcon,
    title: 'SEO & Web Development',
    description: 'Search Engine Optimization and development of clean, user-friendly, and conversion-focused websites.',
  },
  {
    icon: CameraIcon,
    title: 'Photography & Videography',
    description: 'High-quality product and showroom photography and videography to showcase your offerings.',
  },
  {
    icon: JingleIcon,
    title: 'Audio Production & Jingles',
    description: 'Memorable songwriting and audio production for ad reels, videos, and unique brand soundscapes.',
  },
  {
    icon: GmbIcon,
    title: 'Google My Business & Local SEO',
    description: 'Optimizing your GMB profile and local search presence to attract nearby customers.',
  },
  {
    icon: AnalyticsIcon,
    title: 'Market Research & Analytics',
    description: 'AI-powered analytics and in-depth market research to provide actionable insights for growth.',
  },
];

const ServiceCard: React.FC<{ icon: React.FC<{className?: string}>; title: string; description: string }> = ({ icon: Icon, title, description }) => (
  <div className="group bg-white h-full p-8 rounded-lg border border-slate-200 hover:border-orange-300 transition-all duration-300 transform hover:-translate-y-2 hover:scale-[1.02] shadow-md hover:shadow-2xl hover:shadow-orange-500/30">
    <Icon className="h-12 w-12 text-orange-500 mb-6 transition-transform duration-300 transform group-hover:scale-110 group-hover:rotate-12" />
    <h3 className="text-2xl font-bold mb-3 text-slate-900">{title}</h3>
    <p className="text-slate-600">{description}</p>
  </div>
);

const Services: React.FC = () => {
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
    <section id="services" className="py-16 md:py-24">
      <div ref={sectionRef} className="container mx-auto px-6 text-center">
        <div className={`transition-all duration-700 ease-out ${isVisible ? 'opacity-100 translate-y-0 scale-100' : 'opacity-0 translate-y-10 scale-95'}`}>
            <h2 className="text-4xl md:text-5xl font-bold mb-4 text-slate-900">Our Services</h2>
            <p className="text-lg text-slate-600 mb-16 max-w-3xl mx-auto">
              We offer a full suite of digital marketing services to ignite your brand's online presence.
            </p>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 text-left">
          {services.map((service, index) => (
            <div 
              key={index} 
              className={`transition-all duration-700 ease-out ${isVisible ? 'opacity-100 translate-y-0 scale-100' : 'opacity-0 translate-y-10 scale-95'}`} 
              style={{ transitionDelay: `${index * 100 + 200}ms` }}
            >
              <ServiceCard {...service} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;