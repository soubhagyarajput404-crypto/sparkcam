import React from 'react';
import { SocialMediaIcon, ContentIcon, AdsIcon, AnalyticsIcon, WhatsAppIcon } from '../icons/IconComponents';

const Hero: React.FC = () => {
  return (
    <section id="home" className="relative h-screen flex items-center justify-center text-center overflow-hidden bg-gradient-to-br from-amber-100 to-orange-200">
      <div className="absolute inset-0 z-0">
          <div className="absolute top-0 left-0 w-72 h-72 bg-yellow-300 rounded-full mix-blend-multiply filter blur-3xl opacity-50 animate-blob"></div>
          <div className="absolute top-0 right-0 w-72 h-72 bg-red-300 rounded-full mix-blend-multiply filter blur-3xl opacity-50 animate-blob animation-delay-2000"></div>
      </div>

       {/* Floating Icons */}
      <div className="absolute inset-0 z-10 overflow-hidden hidden md:block">
        <ContentIcon className="absolute h-16 w-16 text-orange-300/80 top-[20%] right-[15%] animate-float animation-delay-2000" />
        <AnalyticsIcon className="absolute h-14 w-14 text-orange-300/80 bottom-[20%] right-[10%] animate-float animation-delay-1000" />
      </div>

      <div className="relative z-20 container mx-auto px-6">
        <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight leading-tight mb-4 animate-fade-in-up text-slate-900">
          Spark Cam
        </h1>
        <p className="text-2xl md:text-3xl font-light text-orange-700 animate-fade-in-up animation-delay-200">
          Igniting Brands in the Digital Universe.
        </p>
        <a 
          href="https://wa.me/917828146524" 
          target="_blank" 
          rel="noopener noreferrer"
          className="mt-8 inline-flex items-center gap-3 bg-orange-500 hover:bg-orange-600 text-white font-semibold py-3 px-8 rounded-full text-lg transition-transform duration-300 hover:scale-105 shadow-lg shadow-orange-500/30 animate-fade-in-up animation-delay-400 animate-pulse"
        >
          <WhatsAppIcon className="h-6 w-6" />
          Chat on WhatsApp
        </a>
      </div>
       <style>{`
        .animate-blob {
          animation: blob 7s infinite;
        }
        .animation-delay-2000 {
          animation-delay: 2s;
        }
        .animation-delay-4000 {
          animation-delay: 4s;
        }
        @keyframes blob {
          0% { transform: translate(0px, 0px) scale(1); }
          33% { transform: translate(30px, -50px) scale(1.1); }
          66% { transform: translate(-20px, 20px) scale(0.9); }
          100% { transform: translate(0px, 0px) scale(1); }
        }

        .animate-float {
            animation: float 10s infinite ease-in-out;
        }
        @keyframes float {
            0% { transform: translateY(0px) rotate(0deg); }
            50% { transform: translateY(-20px) rotate(10deg); }
            100% { transform: translateY(0px) rotate(0deg); }
        }

        @keyframes fadeInUp {
            from {
                opacity: 0;
                transform: translateY(20px);
            }
            to {
                opacity: 1;
                transform: translateY(0);
            }
        }
        .animate-fade-in-up {
            animation: fadeInUp 0.8s ease-out backwards;
        }
        .animation-delay-200 {
            animation-delay: 0.2s;
        }
        .animation-delay-400 {
            animation-delay: 0.4s;
        }
         .animation-delay-1000 {
            animation-delay: 1s;
        }
      `}</style>
    </section>
  );
};

export default Hero;