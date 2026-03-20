import React from "react";

const Hero = () => {
  return (
    <header className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden">
      <div className="absolute top-0 right-0 -z-10 opacity-10">
        <svg
          className="w-[800px] h-[800px] text-pawOrange"
          fill="currentColor"
          viewBox="0 0 100 100"
        >
          <path d="M28.4 22.6c-4.4 0-8.2 2.8-9.5 6.9-1.3-4.1-5.1-6.9-9.5-6.9-5.5 0-10 4.5-10 10 0 4.9 8.2 13.9 19.5 24.9 11.3-11 19.5-20 19.5-24.9 0-5.5-4.5-10-10-10z"></path>
          <circle cx="70" cy="30" r="15"></circle>
          <circle cx="85" cy="55" r="10"></circle>
        </svg>
      </div>

      <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-12 items-center">
        <div data-aos="fade-right">
          <h1 className="text-5xl lg:text-7xl font-bold leading-tight mb-6">
            Gerencie com <span className="text-tealVitality">inteligência</span>.
            <br />
            Cuide com <span className="text-pawOrange">amor</span>.
          </h1>
          <p className="font-thin text-xl text-gray-600 mb-10 max-w-lg leading-relaxed" data-aos="fade-up" data-aos-delay="200">
            A solução definitiva para pet shops que buscam excelência
            operacional e o melhor atendimento para seus clientes de quatro
            patas.
          </p>
          <div className="flex flex-col sm:flex-row gap-4" data-aos="fade-up" data-aos-delay="400">
            <a href="https://wa.me/5516997502577?text=Olá, gostia de saber mais sobre o PawSuite.">
                        <button className="bg-tealVitality text-white px-8 py-4 rounded-xl font-bold text-lg transition-all shadow-xl shadow-tealVitality/30 transform hover:-translate-y-1 flex items-center justify-center gap-2">
              Começar Agora
              <svg
                className="w-5 h-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M17 8l4 4m0 0l-4 4m4-4H3"
                ></path>
              </svg>
            </button></a>

            <button className="px-8 py-4 rounded-xl font-bold text-lg text-gray-600 hover:bg-softIvory transition-all border border-gray-200 flex items-center justify-center gap-2">
              <svg
                className="w-5 h-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z"
                ></path>
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                ></path>
              </svg>
              Ver Vídeo
            </button>
          </div>
        </div>

        <div className="relative">
          <div className="relative z-10 bg-white p-2 rounded-3xl shadow-2xl 0 border border-gray-100">
            <img
              src="/tela_principal.png"
              alt="Dashboard Preview"
              className="rounded-2xl"
            />
          </div>

          {/* Decorative Elements */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-gradient-to-tr from-pawOrange/20 to-tealVitality/20 blur-3xl rounded-full -z-10"></div>
        </div>
      </div>
    </header>
  );
};

export default Hero;
