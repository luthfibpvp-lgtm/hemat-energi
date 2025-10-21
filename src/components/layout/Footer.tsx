import React from 'react';
import { Facebook, Instagram, Twitter } from 'lucide-react';
import FadeIn from '@/components/animations/FadeIn';

const Footer: React.FC = () => {
  return (
    <footer className="bg-gray-800 text-gray-300 py-10 p-4">
      <div className="container mx-auto flex flex-col md:flex-row items-center justify-between gap-8">
        <FadeIn delay={100} className="text-center md:text-left">
          <div className="flex items-center justify-center md:justify-start mb-4 md:mb-0">
            {/* Minimalist green-white logo placeholder */}
            <div className="w-8 h-8 bg-green-leaf rounded-full mr-2 flex items-center justify-center text-white-clean font-bold">E</div>
            <span className="text-xl font-bold text-white-clean">EcoTech</span>
          </div>
          <p className="text-sm">&copy; {new Date().getFullYear()} EcoTech. All rights reserved.</p>
        </FadeIn>

        <FadeIn delay={200} className="flex flex-col items-center md:items-end gap-4">
          <div className="flex space-x-6">
            <a href="#" className="text-gray-300 hover:text-green-leaf transition-colors duration-300">
              <Facebook className="h-6 w-6" />
            </a>
            <a href="#" className="text-gray-300 hover:text-green-leaf transition-colors duration-300">
              <Instagram className="h-6 w-6" />
            </a>
            <a href="#" className="text-gray-300 hover:text-green-leaf transition-colors duration-300">
              <Twitter className="h-6 w-6" />
            </a>
          </div>
          <div className="text-sm">
            <p>Email: info@ecotech.com</p>
            <p>Phone: +62 123 4567 890</p>
          </div>
        </FadeIn>
      </div>
    </footer>
  );
};

export default Footer;