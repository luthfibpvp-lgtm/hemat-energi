"use client";

import React from 'react';
import { Sun, Wind, Leaf } from 'lucide-react';
import ScrollReveal from '@/components/animations/ScrollReveal';

const RenewableEnergyBenefits: React.FC = () => {
  return (
    <section className="py-20 bg-blue-sky/10 px-4">
      <div className="container mx-auto text-center">
        <ScrollReveal>
          <h2 className="text-4xl font-bold mb-12 text-gray-800">Mengapa Energi Terbarukan Penting?</h2>
        </ScrollReveal>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 items-center">
          <ScrollReveal delay={100}>
            <div className="flex flex-col items-center p-6">
              <div className="relative w-24 h-24 mb-6">
                <Sun className="absolute inset-0 h-full w-full text-yellow-500 animate-sun-pulse" />
                <div className="absolute -top-2 -right-2 w-8 h-8 bg-blue-sky rounded-full animate-cloud-move"></div>
              </div>
              <h3 className="text-2xl font-semibold mb-3 text-gray-900">Panel Surya</h3>
              <p className="text-gray-700">Ubah sinar matahari jadi listrik tanpa emisi.</p>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={250}>
            <div className="flex flex-col items-center p-6">
              <div className="relative w-24 h-24 mb-6">
                <Wind className="absolute inset-0 h-full w-full text-blue-500 animate-turbine-spin" />
                <div className="absolute top-1/4 left-1/4 w-12 h-12 bg-gray-300 rounded-full animate-cloud-move" style={{ animationDelay: '1s' }}></div>
              </div>
              <h3 className="text-2xl font-semibold mb-3 text-gray-900">Angin</h3>
              <p className="text-gray-700">Tenaga gratis dari alam untuk kebutuhan masa depan.</p>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={400}>
            <div className="flex flex-col items-center p-6">
              <div className="relative w-24 h-24 mb-6">
                <Leaf className="absolute inset-0 h-full w-full text-green-leaf animate-leaf-sway" />
                <div className="absolute bottom-0 right-0 w-10 h-10 bg-blue-sky/50 rounded-full animate-cloud-move" style={{ animationDelay: '2s' }}></div>
              </div>
              <h3 className="text-2xl font-semibold mb-3 text-gray-900">Efek Positif</h3>
              <p className="text-gray-700">Udara lebih bersih, tagihan listrik menurun, lingkungan lebih sehat.</p>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
};

export default RenewableEnergyBenefits;