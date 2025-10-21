import React from 'react';
import { Button } from '@/components/ui/button';
import FadeIn from '@/components/animations/FadeIn';

const HeroSection: React.FC = () => {
  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-white-clean to-blue-sky/20 text-center p-4">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1532601224476-15c79f2f7697?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
          alt="Green city with solar panels and wind turbines"
          className="w-full h-full object-cover opacity-30"
        />
      </div>

      <FadeIn className="relative z-10 max-w-4xl mx-auto">
        <h1 className="text-5xl md:text-6xl font-bold text-green-leaf mb-6 leading-tight">
          Hemat Energi, Selamatkan Bumi <span className="text-blue-sky">🌍</span>
        </h1>
        <p className="text-xl md:text-2xl text-gray-700 mb-10">
          Mulai langkah kecil menuju masa depan yang hijau dengan teknologi hemat energi dan energi terbarukan.
        </p>
        <div className="flex flex-col sm:flex-row justify-center gap-4">
          <Button className="bg-green-leaf hover:bg-green-leaf/90 text-white-clean px-8 py-6 text-lg rounded-full shadow-lg transition-all duration-300 hover:scale-105">
            Pelajari Sekarang
          </Button>
          <Button variant="outline" className="border-green-leaf text-green-leaf hover:bg-green-leaf/10 px-8 py-6 text-lg rounded-full shadow-lg transition-all duration-300 hover:scale-105">
            Belanja Produk Ramah Energi
          </Button>
        </div>
      </FadeIn>
    </section>
  );
};

export default HeroSection;