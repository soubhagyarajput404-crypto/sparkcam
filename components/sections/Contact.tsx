import React, { useState, useEffect, useRef } from 'react';
import { InstagramIcon, WhatsAppIcon, PhoneIcon } from '../icons/IconComponents';

const Contact: React.FC = () => {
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
    <section id="contact" ref={sectionRef} className="py-16 md:py-24">
      <div className="container mx-auto px-6">
        <div className={`text-center mb-16 transition-all duration-700 ease-out ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-slate-900">Ready to Ignite Your Brand?</h2>
          <p className="text-lg text-slate-600 max-w-3xl mx-auto">
            Let's start a conversation. Reach out and discover how we can create a spark together.
          </p>
        </div>
        <div className={`max-w-2xl mx-auto bg-white border border-slate-200 rounded-lg p-8 md:p-12 shadow-xl transition-all duration-700 ease-out ${isVisible ? 'opacity-100 translate-y-0 scale-100' : 'opacity-0 translate-y-10 scale-95'}`} style={{ transitionDelay: '200ms' }}>
          <div className="text-center">
            <h3 className="text-3xl font-bold text-orange-500 mb-8">Get in Touch</h3>
            <div className="space-y-6 text-lg">
              <p>
                <a href="mailto:soubhagyarajput404@gmail.com" className="text-slate-700 hover:text-orange-500 transition-colors inline-flex items-center gap-2">
                  <strong>Email:</strong> soubhagyarajput404@gmail.com
                </a>
              </p>
              <p>
                <a href="tel:+917828146524" className="text-slate-700 hover:text-orange-500 transition-colors inline-flex items-center gap-2">
                  <strong>Phone:</strong> +91 78281 46524
                </a>
              </p>
               <p>
                <a href="tel:+919752329930" className="text-slate-700 hover:text-orange-500 transition-colors inline-flex items-center gap-2">
                  <strong>Phone:</strong> +91 97523 29930
                </a>
              </p>
              <p>
                <a href="https://wa.me/917828146524" target="_blank" rel="noopener noreferrer" className="text-slate-700 hover:text-orange-500 transition-colors inline-flex items-center gap-2 group">
                  <WhatsAppIcon className="h-6 w-6 transition-transform duration-300 transform group-hover:scale-125" /> <strong>WhatsApp:</strong> Chat with us
                </a>
              </p>
            </div>
            <div className="mt-12">
                <h4 className="text-xl font-bold text-orange-500 mb-4">Follow Us</h4>
                <div className="flex justify-center space-x-6">
                    <a href="#" className="text-slate-500 hover:text-orange-500 transition-transform duration-300 transform hover:scale-125 hover:-rotate-12"><InstagramIcon className="h-8 w-8" /></a>
                </div>
            </div>
            <div className="mt-12 border-t border-slate-200 pt-8">
              <a href="tel:+917828146524" className="inline-flex items-center gap-3 bg-orange-500 hover:bg-orange-600 text-white font-semibold py-3 px-8 rounded-full text-lg transition-transform duration-300 hover:scale-105 shadow-lg shadow-orange-500/30">
                <PhoneIcon className="h-6 w-6" />
                Call Us Now
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;