import React, { useEffect } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Navigation from "./Components/Navigation";
import Hero from "./Components/Hero";
import Features from "./Components/Features";
import Customization from "./Components/Customization";
import Admin from "./Components/Admin";
import Pricing from "./Components/Pricing";
import Footer from "./Components/Footer";
import PrivacyPolicy from "./pages/PrivacyPolicy";
import TermsOfUse from "./pages/TermsOfUse";
import AOS from 'aos';
import 'aos/dist/aos.css';

function MainPage() {
  useEffect(() => {
    AOS.init({
      duration: 1000,
      once: true,
      easing: 'ease-in-out',
    });
  }, []);

  return (
    <div className="font-sans antialiased text-gray-900 bg-white">
      <Navigation />
      <main>
        <Hero />
        <Features />
        <Customization />
        <Admin />
        <Pricing />
      </main>
      <Footer />
    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<MainPage />} />
        <Route path="/privacidade" element={<PrivacyPolicy />} />
        <Route path="/termos-de-uso" element={<TermsOfUse />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
