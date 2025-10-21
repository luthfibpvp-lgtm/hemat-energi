"use client";

import MainLayout from "@/components/layout/MainLayout";
import HeroSection from "@/components/sections/HeroSection";
import ElectricitySavingTips from "@/components/sections/ElectricitySavingTips";
import RenewableEnergyBenefits from "@/components/sections/RenewableEnergyBenefits";
import FeaturedProducts from "@/components/sections/FeaturedProducts";
import CallToActionSection from "@/components/sections/CallToActionSection";

const Index = () => {
  return (
    <MainLayout>
      <HeroSection />
      <ElectricitySavingTips />
      <RenewableEnergyBenefits />
      <FeaturedProducts />
      <CallToActionSection />
    </MainLayout>
  );
};

export default Index;