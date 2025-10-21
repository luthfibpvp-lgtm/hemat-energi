"use client";

import React from 'react';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import ScrollReveal from '@/components/animations/ScrollReveal';

const FeaturedProducts: React.FC = () => {
  const products = [
    {
      name: "Lampu LED SmartSense",
      description: "Hemat 85% energi dengan sensor otomatis.",
      image: "/placeholder.svg", // Using placeholder image
    },
    {
      name: "Smart Home Controller",
      description: "Kendalikan listrik rumah dari smartphone.",
      image: "/placeholder.svg",
    },
    {
      name: "Solar Roof Kit",
      description: "Panel surya mini untuk rumah dan kantor.",
      image: "/placeholder.svg",
    },
  ];

  return (
    <section className="py-20 bg-white px-4">
      <div className="container mx-auto text-center">
        <ScrollReveal>
          <h2 className="text-4xl font-bold mb-12 text-gray-800">Pilih Teknologi Ramah Lingkungan</h2>
        </ScrollReveal>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {products.map((product, index) => (
            <ScrollReveal key={product.name} delay={index * 150}>
              <Card className="flex flex-col items-center p-6 shadow-lg hover:shadow-xl transition-shadow duration-300 h-full">
                <CardHeader className="pb-4">
                  <img src={product.image} alt={product.name} className="w-32 h-32 object-contain mb-4" />
                  <CardTitle className="text-xl font-semibold text-gray-900">{product.name}</CardTitle>
                </CardHeader>
                <CardContent className="text-gray-600 flex-grow">
                  <p>{product.description}</p>
                </CardContent>
                <CardFooter>
                  <Button className="bg-green-leaf text-white hover:bg-green-700 transition-colors">
                    Lihat Detail
                  </Button>
                </CardFooter>
              </Card>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturedProducts;