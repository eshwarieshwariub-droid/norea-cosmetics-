import Navbar from './components/Navbar';
import Hero from './components/Hero';
import IngredientLibrary from './components/IngredientLibrary';
import ResultsSection from './components/ResultsSection';
import SkinToneSection from './components/SkinToneSection';
import Footer from './components/Footer';
import IngredientBackground from './components/IngredientBackground';

export default function App() {
  return (
    <div className="min-h-screen flex flex-col text-[#241814] selection:bg-[#C69C2E]/25 selection:text-[#241814] overflow-x-hidden relative">
      {/* Continuous Animated Video Background */}
      <IngredientBackground />

      <div className="relative z-10 flex flex-col flex-1">
        <Navbar />

        <main className="flex-1">
          <Hero />
          <IngredientLibrary />
          <ResultsSection />
          <SkinToneSection />
        </main>

        <Footer />
      </div>
    </div>
  );
}