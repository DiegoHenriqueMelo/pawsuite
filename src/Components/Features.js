import React from 'react';

const Features = () => {
    return (
        <section className="py-24 bg-softIvory relative overflow-hidden" id="features">
            <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-gray-200 to-transparent"></div>
            
            <div className="max-w-7xl mx-auto px-6">
                <div className="text-center mb-20 max-w-3xl mx-auto" data-aos="fade-up">
                    <span className="text-pawOrange font-bold tracking-widest uppercase text-sm mb-4 block">Funcionalidades</span>
                    <h2 className="text-4xl font-extrabold text-midnight mb-6">Administre com confiança</h2>
                    <p className="text-gray-500 text-lg leading-relaxed">
                        Ferramentas poderosas desenhadas especificamente para o fluxo de trabalho de clínicas veterinárias e pet shops.
                    </p>
                </div>
                
                <div className="grid md:grid-cols-3 gap-8">
                    {/* Feature Card 1 */}
                    <div className="group bg-white p-10 rounded-[40px] shadow-sm hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 border border-gray-100 relative overflow-hidden" data-aos="fade-up" data-aos-delay="0">
                        <div className="absolute top-0 right-0 w-32 h-32 bg-tealVitality/5 rounded-bl-[100px] -mr-10 -mt-10 transition-transform group-hover:scale-150 duration-500"></div>
                        
                        <div className="w-16 h-16 bg-tealVitality/10 rounded-2xl flex items-center justify-center text-tealVitality mb-8 group-hover:bg-tealVitality group-hover:text-white transition-colors duration-300">
                            <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z"></path>
                            </svg>
                        </div>
                        <h3 className="text-2xl font-bold text-midnight mb-4">Gestão de Clientes</h3>
                        <p className="text-gray-500 mb-6 leading-relaxed">
                            CRM completo para fidelizar tutores. Histórico de Pagamento, preferências e comunicação automatizada via WhatsApp.
                        </p>
                        <a href="#" className="text-tealVitality font-bold flex items-center gap-2 group-hover:gap-3 transition-all">
                            Saiba mais 
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 8l4 4m0 0l-4 4m4-4H3"></path></svg>
                        </a>
                    </div>

                    {/* Feature Card 2 */}
                    <div className="group bg-white p-10 rounded-[40px] shadow-sm hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 border border-gray-100 relative overflow-hidden" data-aos="fade-up" data-aos-delay="200">
                        <div className="absolute top-0 right-0 w-32 h-32 bg-pawOrange/5 rounded-bl-[100px] -mr-10 -mt-10 transition-transform group-hover:scale-150 duration-500"></div>

                        <div className="w-16 h-16 bg-pawOrange/10 rounded-2xl flex items-center justify-center text-pawOrange mb-8 group-hover:bg-pawOrange group-hover:text-white transition-colors duration-300">
                            <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"></path>
                            </svg>
                        </div>
                        <h3 className="text-2xl font-bold text-midnight mb-4">Prontuário Digital</h3>
                        <p className="text-gray-500 mb-6 leading-relaxed">
                            Registro clínico detalhado, histórico de vacinas e atendimentos veterinários e alertas de retorno integrados.
                        </p>
                        <a href="#" className="text-pawOrange font-bold flex items-center gap-2 group-hover:gap-3 transition-all">
                            Saiba mais 
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 8l4 4m0 0l-4 4m4-4H3"></path></svg>
                        </a>
                    </div>
                    
                    {/* Feature Card 3 */}
                    <div className="group bg-white p-10 rounded-[40px] shadow-sm hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 border border-gray-100 relative overflow-hidden" data-aos="fade-up" data-aos-delay="400">
                        <div className="absolute top-0 right-0 w-32 h-32 bg-blue-50 rounded-bl-[100px] -mr-10 -mt-10 transition-transform group-hover:scale-150 duration-500"></div>

                        <div className="w-16 h-16 bg-blue-100 rounded-2xl flex items-center justify-center text-blue-600 mb-8 group-hover:bg-blue-600 group-hover:text-white transition-colors duration-300">
                            <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14.121 15.536c-1.171 1.952-3.07 1.952-4.242 0-1.172-1.953-1.172-5.119 0-7.072 1.171-1.952 3.07-1.952 4.242 0M8 10.5h4m-4 3h4m9-1.5a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                            </svg>
                        </div>
                        <h3 className="text-2xl font-bold text-midnight mb-4">Banho & Tosa</h3>
                        <p className="text-gray-500 mb-6 leading-relaxed">
                            Organize a agenda do grooming com controle de tempos, taxi-dog e pacotes de serviços.
                        </p>
                        <a href="#" className="text-blue-600 font-bold flex items-center gap-2 group-hover:gap-3 transition-all">
                            Saiba mais 
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 8l4 4m0 0l-4 4m4-4H3"></path></svg>
                        </a>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Features;
