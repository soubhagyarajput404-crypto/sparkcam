import React from 'react';
import Header from './components/Header';
import Hero from './components/sections/Hero';
import About from './components/sections/About';
import AnimatedPosters from './components/sections/AnimatedPosters';
import Videography from './components/sections/Videography';
import Services from './components/sections/Services';
import WhyChooseUs from './components/sections/WhyChooseUs';
import Process from './components/sections/Process';
import Contact from './components/sections/Contact';
import Footer from './components/Footer';

const App: React.FC = () => {
  return (
    <div className="bg-amber-50 text-slate-800 font-sans overflow-x-hidden">
      <Header />
      <main>
        <Hero />
        <About />
        <AnimatedPosters />
        <Videography />
        <Services />
        <WhyChooseUs />
        <Process />
        <Contact />
      </main>
      <Footer />
    </div>
  );
};

export default App;