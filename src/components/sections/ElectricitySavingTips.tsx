"use client";

import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { LightbulbOff, Zap, Thermometer } from 'lucide-react';
import ScrollReveal from '@/components/animations/ScrollReveal';

const ElectricitySavingTips: React.FC = () => {
  const tips = [
    {
      icon: <LightbulbOff className="h-10 w-10 text-green-leaf" />,
      title: "Matikan Perangkat yang Tidak Digunakan",
      description: "Gunakan stop kontak pintar untuk menghemat energi otomatis.",
    },
    {
      icon: <Zap className="h-10 w-10 text-green-leaf" />,
      title: "Gunakan Lampu LED",
      description: "Tahan lama dan hemat hingga 80% energi.",
    },
    {
      icon: <Thermometer className="h-10 w-10 text-green-leaf" />,
      title: "Optimalkan Pendingin Ruangan",
      description: "Atur suhu ideal 24–26°C untuk efisiensi maksimal.",
    },
  ];

  return (
    <section className="py-20 bg-gray-50 px-4">
      <div className="container mx-auto text-center">
        <ScrollReveal>
          <h2 className="text-4xl font-bold mb-12 text-gray-800">Langkah Kecil, Dampak Besar</h2>
        </ScrollReveal>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {tips.map((tip, index) => (
            <ScrollReveal key={tip.title} delay={index * 150}>
              <Card className="flex flex-col items-center p-6 shadow-lg hover:shadow-xl transition-shadow duration-300 h-full">
                <CardHeader className="pb-4">
                  <div className="p-3 bg-green-leaf/10 rounded-full mb-4">
                    {tip.icon}
                  </div>
                  <CardTitle className="text-xl font-semibold text-gray-900">{tip.title}</CardTitle>
                </CardHeader>
                <CardContent className="text-gray-600 flex-grow">
                  <p>{tip.description}</p>
                </CardContent>
              </Card>
            </ScrollReveal>
          ))}
        </div>

        {/* Illustration placeholder */}
        <ScrollReveal delay={600}>
          <div className="mt-16 flex justify-center items-center space-x-8">
            <div className="w-24 h-24 bg-blue-sky/30 rounded-full flex items-center justify-center">
              <LightbulbOff className="h-12 w-12 text-blue-sky" />
            </div>
            <div className="w-32 h-24 bg-green-leaf/30 rounded-lg flex items-center justify-center">
              <span className="text-green-leaf text-lg font-bold">ECO</span>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
};

export default ElectricitySavingTips;