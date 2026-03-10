import React from 'react';

const Customization = () => {
    return (
        <section className="py-24 bg-white overflow-hidden" id="customization">
            <div className="max-w-7xl mx-auto px-6">
                <div className="grid lg:grid-cols-2 gap-20 items-center">
                    <div className="order-2 lg:order-1 relative" data-aos="fade-right">
                        <div className="bg-pawOrange/10 rounded-[40px] p-8 md:p-12 relative z-10">
                            <img src="/tela_pets.png" alt="Prontuário App Mobile" className="rounded-3xl shadow-2xl mx-auto transform hover:scale-105 transition-transform duration-500" />
                            
                            {/* Floating Stats */}
                            <div className="absolute top-20 -right-10 bg-white p-6 rounded-2xl shadow-xl border border-gray-50 animate-bounce-slow hidden md:block">
                                <p className="text-gray-400 text-xs font-bold uppercase tracking-wider mb-1">Vacinas em dia</p>
                                <div className="flex items-center gap-2">
                                    <span className="text-3xl font-extrabold text-tealVitality">98%</span>
                                    <svg className="w-5 h-5 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6"></path></svg>
                                </div>
                            </div>
                        </div>
                        <div className="absolute -bottom-20 -left-20 w-96 h-96 bg-tealVitality/10 rounded-full blur-3xl -z-10"></div>
                    </div>
                    
                    <div className="order-1 lg:order-2" data-aos="fade-left">
                        <span className="text-tealVitality font-bold tracking-widest uppercase text-sm mb-4 block">Personalização</span>
                        <h2 className="text-4xl font-extrabold text-midnight mb-6 leading-tight">
                            A saúde do pet na<br className="hidden md:block"/> palma da mão
                        </h2>
                        <p className="text-gray-500 text-lg mb-8 leading-relaxed">
                            Um app exclusivo com a sua marca para os tutores acompanharem a vida do pet. Aumente a retenção e o valor percebido do seu serviço.
                        </p>
                        
                        <div className="space-y-8">
                            <div className="flex gap-6">
                                <div className="shrink-0 w-12 h-12 bg-tealVitality/10 rounded-xl flex items-center justify-center text-tealVitality">
                                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"></path></svg>
                                </div>
                                <div>
                                    <h4 className="font-bold text-lg mb-1">Ficha Veterinária & Linha do Tempo</h4>
                                    <p className="text-gray-500">Acompanhe o histórico clínico completo com uma linha do tempo visual de vacinas e tratamentos.</p>
                                </div>
                            </div>
                            
                            <div className="flex gap-6">
                                <div className="shrink-0 w-12 h-12 bg-pawOrange/10 rounded-xl flex items-center justify-center text-pawOrange">
                                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"></path></svg>
                                </div>
                                <div>
                                    <h4 className="font-bold text-lg mb-1">Alertas de Saúde Automáticos</h4>
                                    <p className="text-gray-500">Nunca perca um prazo. Lembretes automáticos para vacinas, exames e medicações importantes.</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Customization;
