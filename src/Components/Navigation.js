import React from "react";

const Navigation = () => {
  return (
    <nav className="fixed w-full z-50 bg-white/90 backdrop-blur-md border-b border-gray-100 transition-all duration-300">
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        <a href="#" className="flex items-center gap-2" data-purpose="logo">
          <img
            src="/logo.png"
            alt="PawSuite Logo"
            className="h-10 w-auto object-contain"
          />
          <span className="text-2xl font-extrabold text-midnight tracking-tight font-display">
            PawSuite<span className="text-pawOrange">.</span>
          </span>
        </a>
        <div className="hidden md:flex items-center gap-8">
          <a
            className="text-gray-500 hover:text-midnight font-medium text-sm transition-colors"
            href="#features"
          >
            Recursos
          </a>
          <a
            className="text-gray-500 hover:text-midnight font-medium text-sm transition-colors"
            href="#admin"
          >
            Gestão
          </a>
          <a
            className="text-gray-500 hover:text-midnight font-medium text-sm transition-colors"
            href="#pricing"
          >
            Planos
          </a>
          <a href="https://demo.pawsuite.com.br">
            {" "}
            <button className="bg-midnight text-white px-6 py-2.5 rounded-full font-bold text-sm hover:bg-gray-800 transition-all shadow-xl shadow-midnight/10 hover:shadow-midnight/20 transform hover:-translate-y-0.5">Demo</button>
          </a>
        </div>
      </div>
    </nav>
  );
};

export default Navigation;
