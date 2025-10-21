import React from 'react';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import FadeIn from '@/components/animations/FadeIn';

const EnergySavingProducts: React.FC = () => {
  const products = [
    {
      name: "Lampu LED SmartSense",
      description: "Hemat 85% energi dengan sensor otomatis.",
      imagePlaceholder: "Lampu LED",
    },
    {
      name: "Smart Home Controller",
      description: "Kendalikan listrik rumah dari smartphone.",
      imagePlaceholder: "Smart Home Controller",
    },
    {
      name: "Solar Roof Kit",
      description: "Panel surya mini untuk rumah dan kantor.",
      imagePlaceholder: "Solar Roof Kit",
    },
  ];

  return (
    <section className="py-20 bg-white-clean p-4">
      <div className="container mx-auto text-center">
        <FadeIn delay={100}>
          <h2 className="text-4xl font-bold text-gray-800 mb-12">Pilih Teknologi Ramah Lingkungan</h2>
        </FadeIn>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {products.map((product, index) => (
            <FadeIn key={index} delay={200 + index * 100}>
              <Card className="shadow-lg hover:shadow-xl transition-shadow duration-300 border-none rounded-xl overflow-hidden">
                <CardHeader className="p-0">
                  <div className="w-full h-48 bg-green-leaf/10 flex items-center justify-center text-gray-500 text-sm">
                    {/* Replace with actual product mockup image */}
                    [Placeholder: {product.imagePlaceholder} Mockup]
                  </div>
                </CardHeader>
                <CardContent className="p-6 text-center">
                  <CardTitle className="text-2xl font-semibold text-gray-800 mb-3">{product.name}</CardTitle>
                  <p className="text-gray-600">{product.description}</p>
                </CardContent>
                <CardFooter className="p-6 pt-0 flex justify-center">
                  <Button className="bg-blue-sky hover:bg-blue-sky/90 text-white-clean px-6 py-3 rounded-full shadow-md transition-all duration-300 hover:scale-105">
                    Lihat Detail
                  </Button>
                </CardFooter>
              </Card>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
};

export default EnergySavingProducts;