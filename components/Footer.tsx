import React from 'react';
import { InstagramIcon } from './icons/IconComponents';

const Footer: React.FC = () => {
  return (
    <footer className="bg-white border-t border-slate-200">
      <div className="container mx-auto px-6 py-8">
        <div className="flex flex-col md:flex-row justify-between items-center space-y-6 md:space-y-0">
          <div className="flex items-center space-x-3">
             <img src="https://raw.githubusercontent.com/soubhagyarajput404-crypto/files/main/logo.png" alt="Spark Cam Logo" className="h-24 w-auto" />
          </div>
          <p className="text-slate-500 text-sm">&copy; {new Date().getFullYear()} Spark Cam. Founded by Soubhagya Singh Rajput.</p>
          <div className="flex space-x-6">
            <a href="#" className="text-slate-500 hover:text-orange-500 transition-transform duration-300 transform hover:scale-125 hover:-rotate-12">
              <InstagramIcon className="h-6 w-6" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;