"use client";

import React from 'react';
import { Button } from '@/components/ui/button';
import ScrollReveal from '@/components/animations/ScrollReveal';

const CallToActionSection: React.FC = () => {
  return (
    <section className="py-20 bg-gradient-to-r from-green-leaf to-blue-sky text-white text-center px-4">
      <div className="container mx-auto">
        <ScrollReveal>
          <h2 className="text-4xl font-bold mb-8">Setiap kilowatt yang kamu hemat, menyelamatkan bumi lebih lama.</h2>
        </ScrollReveal>
        <ScrollReveal delay={200}>
          <Button className="bg-white text-green-leaf hover:bg-gray-100 px-10 py-7 text-xl rounded-full shadow-lg transition-all hover:scale-105">
            Gabung Gerakan Hijau
          </Button>
        </ScrollReveal>
      </div>
    </section>
  );
};

export default CallToActionSection;