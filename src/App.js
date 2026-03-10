import React, { useEffect } from 'react';
import Navigation from "./Components/Navigation";
import Hero from "./Components/Hero";
import Features from "./Components/Features";
import Customization from "./Components/Customization";
import Admin from "./Components/Admin";
import Pricing from "./Components/Pricing";
import Footer from "./Components/Footer";
import AOS from 'aos';
import 'aos/dist/aos.css';

function App() {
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

export default App;
