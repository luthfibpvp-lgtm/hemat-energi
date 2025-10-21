import React from 'react';
import { Button } from '@/components/ui/button';
import FadeIn from '@/components/animations/FadeIn';

const CallToActionSection: React.FC = () => {
  return (
    <section className="py-20 bg-green-leaf text-white-clean text-center p-4">
      <div className="container mx-auto">
        <FadeIn delay={100}>
          <h2 className="text-4xl md:text-5xl font-bold mb-8 leading-tight">
            Setiap kilowatt yang kamu hemat, menyelamatkan bumi lebih lama.
          </h2>
        </FadeIn>
        <FadeIn delay={200}>
          <Button className="bg-white-clean hover:bg-gray-100 text-green-leaf px-10 py-6 text-xl rounded-full shadow-lg transition-all duration-300 hover:scale-105">
            Gabung Gerakan Hijau
          </Button>
        </FadeIn>
      </div>
    </section>
  );
};

export default CallToActionSection;