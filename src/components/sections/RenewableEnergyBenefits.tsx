import React from 'react';
import { Sun, Wind, Leaf } from 'lucide-react';
import FadeIn from '@/components/animations/FadeIn';

const RenewableEnergyBenefits: React.FC = () => {
  const benefits = [
    {
      icon: <Sun className="h-12 w-12 text-green-leaf" />,
      title: "Panel Surya",
      description: "Ubah sinar matahari jadi listrik tanpa emisi.",
    },
    {
      icon: <Wind className="h-12 w-12 text-green-leaf" />,
      title: "Angin",
      description: "Tenaga gratis dari alam untuk kebutuhan masa depan.",
    },
  ];

  const positiveEffects = [
    "Udara lebih bersih",
    "Tagihan listrik menurun",
    "Lingkungan lebih sehat",
  ];

  return (
    <section className="py-20 bg-blue-sky/10 p-4">
      <div className="container mx-auto text-center">
        <FadeIn delay={100}>
          <h2 className="text-4xl font-bold text-gray-800 mb-12">Mengapa Energi Terbarukan Penting?</h2>
        </FadeIn>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-16">
          {benefits.map((benefit, index) => (
            <FadeIn key={index} delay={200 + index * 100}>
              <div className="flex flex-col items-center p-6 bg-white-clean rounded-xl shadow-lg hover:shadow-xl transition-shadow duration-300">
                <div className="bg-green-leaf/10 rounded-full p-5 mb-6">
                  {benefit.icon}
                </div>
                <h3 className="text-2xl font-semibold text-gray-800 mb-3">{benefit.title}</h3>
                <p className="text-gray-600 text-lg">{benefit.description}</p>
              </div>
            </FadeIn>
          ))}
        </div>

        <FadeIn delay={400}>
          <h3 className="text-3xl font-bold text-gray-800 mb-8">Efek Positif:</h3>
          <div className="flex flex-wrap justify-center gap-6">
            {positiveEffects.map((effect, index) => (
              <div
                key={index}
                className="flex items-center bg-green-leaf/10 text-green-leaf px-6 py-3 rounded-full text-lg font-medium shadow-md"
              >
                <Leaf className="h-5 w-5 mr-2" /> {effect}
              </div>
            ))}
          </div>
        </FadeIn>

        {/* Visual Placeholder */}
        <FadeIn delay={600} className="mt-16">
          <div className="w-full h-48 bg-green-leaf/10 flex items-center justify-center rounded-lg">
            {/* Replace with actual animation of moving clouds, shining sun, rotating wind turbines */}
            <span className="text-gray-500 text-sm">
              [Placeholder: Animation of moving clouds, shining sun, rotating wind turbines]
            </span>
          </div>
        </FadeIn>
      </div>
    </section>
  );
};

export default RenewableEnergyBenefits;