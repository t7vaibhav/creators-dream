import React, { useEffect } from "react";
import "@/App.css";
import { Toaster } from "@/components/ui/sonner";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import TrustSignals from "@/components/TrustSignals";
import AudienceSplit from "@/components/AudienceSplit";
import ForCreators from "@/components/ForCreators";
import ForBrands from "@/components/ForBrands";
import HowItWorks from "@/components/HowItWorks";
import CaseStudies from "@/components/CaseStudies";
import CommunityCTA from "@/components/CommunityCTA";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import useScrollReveal from "@/hooks/useScrollReveal";

function App() {
  useScrollReveal();

  useEffect(() => {
    // Add smooth scroll behavior
    document.documentElement.style.scrollBehavior = 'smooth';
  }, []);

  return (
    <div className="App">
      <Toaster position="top-right" />
      <Header />
      <main>
        <Hero />
        <TrustSignals />
        <AudienceSplit />
        <ForCreators />
        <ForBrands />
        <HowItWorks />
        <CaseStudies />
        <CommunityCTA />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

export default App;

