import React from 'react';
import MainLayout from '@/components/layout/MainLayout';
import HeroSection from '@/components/sections/HeroSection';
import ElectricitySavingTips from '@/components/sections/ElectricitySavingTips';
import RenewableEnergyBenefits from '@/components/sections/RenewableEnergyBenefits';
import EnergySavingProducts from '@/components/sections/EnergySavingProducts';
import CallToActionSection from '@/components/sections/CallToActionSection';
import Footer from '@/components/layout/Footer';

const Index = () => {
  return (
    <MainLayout>
      <HeroSection />
      <ElectricitySavingTips />
      <RenewableEnergyBenefits />
      <EnergySavingProducts />
      <CallToActionSection />
      <Footer />
    </MainLayout>
  );
};

export default Index;