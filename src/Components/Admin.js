import React from 'react';

const Admin = () => {
    return (
        <>
            <section className="py-24 bg-midnight">
                <div className="max-w-7xl mx-auto px-6 text-center">
                    <div className="max-w-3xl mx-auto" data-aos="fade-up">
                        <h2 className="text-4xl font-bold text-white mb-6">Portal do Tutor</h2>
                        <p className="text-gray-400 text-lg mb-12">
                            Dê transparência e autonomia para seus clientes. Através do portal exclusivo, os tutores acompanham agendamentos, histórico de saúde e recebem fotos do banho e tosa.
                        </p>
                        <div className="flex justify-center">
                            <button className="bg-white text-midnight px-8 py-4 rounded-xl font-bold text-lg hover:bg-tealVitality hover:text-white transition-all">
                                Saiba mais sobre o Portal
                            </button>
                        </div>
                    </div>
                </div>
            </section>
            
            <section className="py-24 bg-accentWarm" id="admin">
                <div className="max-w-7xl mx-auto px-6">
                    <div className="bg-white rounded-[40px] shadow-2xl overflow-hidden border border-gray-100">
                        <div className="grid lg:grid-cols-12">
                            <div className="lg:col-span-5 p-12 lg:p-20" data-aos="fade-right">
                                <h2 className="text-4xl font-bold mb-6 text-midnight">Controle Total do seu Negócio</h2>
                                <div className="space-y-8">
                                    <div className="flex gap-5">
                                        <div className="shrink-0 w-12 h-12 bg-gray-100 rounded-xl flex items-center justify-center">
                                            <svg className="w-6 h-6 text-midnight" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M9 17v-2m3 2v-4m3 4v-6m2 10H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"></path></svg>
                                        </div>
                                        <div>
                                            <h4 className="font-bold text-lg mb-1">Relatórios em PDF</h4>
                                            <p className="text-gray-500">Gere faturas e relatórios de desempenho com apenas um clique para seus clientes.</p>
                                        </div>
                                    </div>
                                    <div className="flex gap-5">
                                        <div className="shrink-0 w-12 h-12 bg-gray-100 rounded-xl flex items-center justify-center">
                                            <svg className="w-6 h-6 text-midnight" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"></path></svg>
                                        </div>
                                        <div>
                                            <h4 className="font-bold text-lg mb-1">Gestão de Equipe</h4>
                                            <p className="text-gray-500">Controle permissões de funcionários e acompanhe quem realizou cada serviço.</p>
                                        </div>
                                    </div>
                                    <div className="flex gap-5">
                                        <div className="shrink-0 w-12 h-12 bg-gray-100 rounded-xl flex items-center justify-center">
                                            <svg className="w-6 h-6 text-midnight" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"></path></svg>
                                        </div>
                                        <div>
                                            <h4 className="font-bold text-lg mb-1">Histórico de Pagamentos</h4>
                                            <p className="text-gray-500">Fluxo de caixa simplificado com registro de todas as transações e métodos de pagamento.</p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div className="lg:col-span-7 bg-softIvory p-8 flex items-center justify-center border-l border-gray-100" data-aos="fade-left">
                                <div className="w-full max-w-lg" data-purpose="admin-screen-preview">
                                    <img src="/tela_admin.png" alt="Tela Admin" className="w-full h-auto object-contain rounded-2xl shadow-xl" />
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </>
    );
};

export default Admin;
