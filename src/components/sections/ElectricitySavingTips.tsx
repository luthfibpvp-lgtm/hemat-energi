import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Lightbulb, Plug, ThermometerSun } from 'lucide-react';
import FadeIn from '@/components/animations/FadeIn';

const ElectricitySavingTips: React.FC = () => {
  const tips = [
    {
      icon: <Plug className="h-8 w-8 text-green-leaf" />,
      title: "Matikan Perangkat yang Tidak Digunakan",
      description: "Gunakan stop kontak pintar untuk menghemat energi otomatis.",
    },
    {
      icon: <Lightbulb className="h-8 w-8 text-green-leaf" />,
      title: "Gunakan Lampu LED",
      description: "Tahan lama dan hemat hingga 80% energi.",
    },
    {
      icon: <ThermometerSun className="h-8 w-8 text-green-leaf" />,
      title: "Optimalkan Pendingin Ruangan",
      description: "Atur suhu ideal 24–26°C untuk efisiensi maksimal.",
    },
  ];

  return (
    <section className="py-20 bg-white-clean p-4">
      <div className="container mx-auto text-center">
        <FadeIn delay={100}>
          <h2 className="text-4xl font-bold text-gray-800 mb-12">Langkah Kecil, Dampak Besar</h2>
        </FadeIn>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {tips.map((tip, index) => (
            <FadeIn key={index} delay={200 + index * 100}>
              <Card className="shadow-lg hover:shadow-xl transition-shadow duration-300 border-none rounded-xl p-6">
                <CardHeader className="flex flex-col items-center p-0 mb-4">
                  <div className="bg-green-leaf/10 rounded-full p-4 mb-4">
                    {tip.icon}
                  </div>
                  <CardTitle className="text-xl font-semibold text-gray-800">{tip.title}</CardTitle>
                </CardHeader>
                <CardContent className="p-0 text-gray-600">
                  {tip.description}
                </CardContent>
              </Card>
            </FadeIn>
          ))}
        </div>
        {/* Illustration Placeholder */}
        <FadeIn delay={600} className="mt-16">
          <div className="w-full h-48 bg-blue-sky/10 flex items-center justify-center rounded-lg">
            {/* Replace with actual vector illustration of person turning off light, energy-saving house */}
            <span className="text-gray-500 text-sm">
              [Placeholder: Vector illustration of person turning off light, energy-saving house]
            </span>
          </div>
        </FadeIn>
      </div>
    </section>
  );
};

export default ElectricitySavingTips;