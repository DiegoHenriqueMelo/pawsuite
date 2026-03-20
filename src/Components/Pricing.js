import React from "react";

const Pricing = () => {
  return (
    <section className="py-24 bg-white" id="pricing">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16 max-w-3xl mx-auto" data-aos="fade-up">
          <span className="text-tealVitality font-bold tracking-widest uppercase text-sm mb-4 block">
            Planos e Preços
          </span>
          <h2 className="text-4xl font-extrabold text-midnight mb-6">
            Escolha o plano ideal para o seu negócio
          </h2>
          <p className="text-gray-500 text-lg leading-relaxed">
            Sem taxas escondidas. Cancele a qualquer momento.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 items-start">
          {/* Plan 1: Basic */}
          <div
            className="bg-softIvory p-8 rounded-[32px] border border-gray-100 hover:shadow-xl transition-all duration-300 flex flex-col group"
            data-aos="fade-up"
            data-aos-delay="0"
          >
            <h3 className="text-xl font-bold text-midnight mb-2">Básico</h3>
            <p className="text-gray-500 text-sm mb-6">
              Para quem está começando.
            </p>
            <div className="mb-6">
              <span className="text-4xl font-extrabold text-midnight">
                R$ 150
              </span>
              <span className="text-gray-500">/mês</span>
            </div>
            <ul className="space-y-4 mb-8 flex-1">
              <li className="flex items-start gap-3 text-gray-600">
                <svg
                  className="w-5 h-5 text-tealVitality shrink-0 mt-0.5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M5 13l4 4L19 7"
                  ></path>
                </svg>
                <span>Gestão de Clientes e Pets</span>
              </li>
              <li className="flex items-start gap-3 text-gray-600">
                <svg
                  className="w-5 h-5 text-tealVitality shrink-0 mt-0.5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M5 13l4 4L19 7"
                  ></path>
                </svg>
                <span>Agendamento Simples e Recorrente</span>
              </li>
              <li className="flex items-start gap-3 text-gray-600">
                <svg
                  className="w-5 h-5 text-tealVitality shrink-0 mt-0.5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M5 13l4 4L19 7"
                  ></path>
                </svg>
                <span>Gestão de Estoque</span>
              </li>
              <li className="flex items-start gap-3 text-gray-600">
                <svg
                  className="w-5 h-5 text-tealVitality shrink-0 mt-0.5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M5 13l4 4L19 7"
                  ></path>
                </svg>
                <span>Fluxo de Caixa</span>
              </li>
              <li className="flex items-start gap-3 text-gray-600">
                <svg
                  className="w-5 h-5 text-tealVitality shrink-0 mt-0.5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M5 13l4 4L19 7"
                  ></path>
                </svg>
                <span>Treinamento de Equipe</span>
              </li>
            </ul>
            <button className="w-full py-4 rounded-xl font-bold border-2 border-midnight text-midnight hover:bg-midnight hover:text-white transition-all">
              Começar Grátis
            </button>
          </div>

          {/* Plan 2: Pro (Highlighted) */}
          <div
            className="bg-midnight p-8 rounded-[32px] shadow-2xl relative transform md:-translate-y-4 flex flex-col border border-midnight"
            data-aos="fade-up"
            data-aos-delay="200"
          >
            <div className="absolute top-0 right-0 bg-pawOrange text-white text-xs font-bold px-4 py-2 rounded-bl-2xl rounded-tr-2xl uppercase tracking-wider">
              Mais Popular
            </div>
            <h3 className="text-xl font-bold text-white mb-2">Profissional</h3>
            <p className="text-gray-300 text-sm mb-6">
              Tudo para crescer seu pet shop.
            </p>
            <div className="mb-6">
              <span className="text-5xl font-extrabold text-white">R$ 199</span>
              <span className="text-gray-400">/mês</span>
            </div>
            <ul className="space-y-4 mb-8 flex-1">
              <li className="flex items-start gap-3 text-gray-300">
                <svg
                  className="w-5 h-5 text-pawOrange shrink-0 mt-0.5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M5 13l4 4L19 7"
                  ></path>
                </svg>
                <span>Tudo do plano Básico</span>
              </li>
              <li className="flex items-start gap-3 text-gray-300">
                <svg
                  className="w-5 h-5 text-pawOrange shrink-0 mt-0.5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M5 13l4 4L19 7"
                  ></path>
                </svg>
                <span>Portal do Tutor Exclusivo</span>
              </li>

              <li className="flex items-start gap-3 text-gray-300">
                <svg
                  className="w-5 h-5 text-pawOrange shrink-0 mt-0.5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M5 13l4 4L19 7"
                  ></path>
                </svg>
                <span>Fluxo de Caixa Premium</span>
              </li>

              <li className="flex items-start gap-3 text-gray-300">
                <svg
                  className="w-5 h-5 text-pawOrange shrink-0 mt-0.5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M5 13l4 4L19 7"
                  ></path>
                </svg>
                <span>Gestão de Estoque</span>
              </li>
              <li className="flex items-start gap-3 text-gray-300">
                <svg
                  className="w-5 h-5 text-pawOrange shrink-0 mt-0.5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M5 13l4 4L19 7"
                  ></path>
                </svg>
                <span>Controle Clínico Veterinário</span>
              </li>
              <li className="flex items-start gap-3 text-gray-300">
                <svg
                  className="w-5 h-5 text-pawOrange shrink-0 mt-0.5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M5 13l4 4L19 7"
                  ></path>
                </svg>
                <span>Suporte Prioritário 24/7</span>
              </li>
              <li className="flex items-start gap-3 text-gray-300">
                <svg
                  className="w-5 h-5 text-pawOrange shrink-0 mt-0.5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M5 13l4 4L19 7"
                  ></path>
                </svg>
                <span>Treinamento de Equipe</span>
              </li>
            </ul>
            <button className="w-full py-4 rounded-xl font-bold bg-pawOrange text-white hover:bg-orange-600 transition-all shadow-lg shadow-pawOrange/25 hover:shadow-pawOrange/40 transform hover:-translate-y-1">
              Assinar Agora
            </button>
          </div>

          {/* Plan 3: Enterprise */}
          <div
            className="bg-softIvory p-8 rounded-[32px] border border-gray-100 hover:shadow-xl transition-all duration-300 flex flex-col group"
            data-aos="fade-up"
            data-aos-delay="400"
          >
            <h3 className="text-xl font-bold text-midnight mb-2">
              Customizado
            </h3>
            <p className="text-gray-500 text-sm mb-6">Trabalhe do seu jeito.</p>
            <div className="mb-6 flex items-baseline gap-1">
              <span className="text-3xl font-extrabold text-midnight">
                Sob Consulta
              </span>
            </div>
            <ul className="space-y-4 mb-8 flex-1">
              <li className="flex items-start gap-3 text-gray-600">
                <svg
                  className="w-5 h-5 text-tealVitality shrink-0 mt-0.5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M5 13l4 4L19 7"
                  ></path>
                </svg>
                <span>Defina as funcionalidades</span>
              </li>
            </ul>
            <button className="w-full py-4 rounded-xl font-bold border-2 border-midnight text-midnight hover:bg-midnight hover:text-white transition-all">
              Falar com Consultor
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Pricing;
