"use client";

import React from 'react';
import { Button } from '@/components/ui/button';
import ScrollReveal from '@/components/animations/ScrollReveal';

const HeroSection: React.FC = () => {
  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-blue-sky to-green-leaf text-white p-4">
      {/* Background Visuals */}
      <div className="absolute inset-0 z-0 opacity-30">
        {/* City illustration placeholder */}
        <div className="absolute bottom-0 left-0 w-full h-1/2 bg-gray-800/20 rounded-t-full"></div>
        {/* Sun/Sky effect */}
        <div className="absolute top-1/4 left-1/4 w-48 h-48 bg-yellow-300/30 rounded-full mix-blend-screen animate-sun-pulse"></div>
        {/* House with solar panel placeholder */}
        <div className="absolute bottom-1/4 right-1/4 w-32 h-24 bg-gray-700/20 rounded-lg">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-16 h-10 bg-blue-500/50 rounded-md rotate-12"></div> {/* Solar panel */}
        </div>
        {/* Wind turbine placeholder */}
        <div className="absolute bottom-1/3 left-1/3 w-16 h-32 bg-gray-600/20 rounded-t-full">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-24 h-24 bg-gray-400/20 rounded-full animate-turbine-spin"></div> {/* Blades */}
        </div>
        {/* Subtle leaf sway */}
        <div className="absolute top-1/2 left-1/2 w-10 h-10 bg-green-500/20 rounded-full animate-leaf-sway"></div>
        <div className="absolute top-1/3 right-1/4 w-8 h-8 bg-green-500/20 rounded-full animate-leaf-sway" style={{ animationDelay: '0.5s' }}></div>
      </div>

      <div className="relative z-10 text-center max-w-3xl">
        <ScrollReveal>
          <h1 className="text-5xl md:text-7xl font-bold mb-4 leading-tight">
            Hemat Energi, Selamatkan Bumi <span role="img" aria-label="earth">🌍</span>
          </h1>
        </ScrollReveal>
        <ScrollReveal delay={200}>
          <p className="text-lg md:text-xl mb-8 opacity-90">
            Mulai langkah kecil menuju masa depan yang hijau dengan teknologi hemat energi dan energi terbarukan.
          </p>
        </ScrollReveal>
        <ScrollReveal delay={400}>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Button className="bg-white text-green-leaf hover:bg-gray-100 px-8 py-6 text-lg rounded-full shadow-lg transition-all hover:scale-105">
              Pelajari Sekarang
            </Button>
            <Button variant="outline" className="border-white text-white hover:bg-white hover:text-green-leaf px-8 py-6 text-lg rounded-full shadow-lg transition-all hover:scale-105">
              Belanja Produk Ramah Energi
            </Button>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
};

export default HeroSection;