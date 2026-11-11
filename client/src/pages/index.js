import React, { useState } from 'react';
import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import SkinSelector from '@/components/SkinSelector';
import SkinToneSection from '@/components/SkinToneSection';
import RoutineBuilder from '@/components/RoutineBuilder';
import BestSellers from '@/components/BestSellers';
import IngredientLibrary from '@/components/IngredientLibrary';
import ResultsSection from '@/components/ResultsSection';
import ReviewsSection from '@/components/ReviewsSection';
import Footer from '@/components/Footer';

export default function Home() {
  const [selectedFilter, setSelectedFilter] = useState('Oily');

  return (
    <div className="bg-[#FAF8F5] text-[#2E2E2E] min-h-screen font-sans selection:bg-[#D97C8D] selection:text-white">
      <Navbar />
      <Hero />
      <SkinSelector onSelect={setSelectedFilter} />
      <SkinToneSection />
      <RoutineBuilder />
      <BestSellers filter={selectedFilter} />
      <IngredientLibrary />
      <ResultsSection />
      <ReviewsSection />
      <Footer />
    </div>
  );
}