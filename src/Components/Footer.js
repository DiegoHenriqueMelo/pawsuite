import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => {
    return (
        <footer className="bg-white pt-20 pb-10 border-t border-gray-100">
            <div className="max-w-7xl mx-auto px-6">
                <div className="grid md:grid-cols-4 gap-12 mb-16">
                    <div className="col-span-1 md:col-span-1" data-purpose="footer-logo">
                        <div className="flex items-center gap-2 mb-6">
                            <img src="/logo.png" alt="PawSuite Logo" className="h-8 w-auto object-contain" />
                            <span className="text-xl font-extrabold text-midnight font-display">PawSuite</span>
                        </div>
                        <p className="text-gray-500 leading-relaxed">
                            A tecnologia que seu pet shop merece para crescer com qualidade.
                        </p>
                    </div>
                    <div>
                        <h5 className="font-bold text-midnight mb-6">Plataforma</h5>
                        <ul className="space-y-4 text-gray-500">
                            <li><a className="hover:text-tealVitality" href="#">Agenda Inteligente</a></li>
                            <li><a className="hover:text-tealVitality" href="#">Dashboard Financeiro</a></li>
                            <li><a className="hover:text-tealVitality" href="#">App Mobile</a></li>
                            <li><a className="hover:text-tealVitality" href="#">Relatórios</a></li>
                        </ul>
                    </div>
                    <div>
                        <h5 className="font-bold text-midnight mb-6">Suporte</h5>
                        <ul className="space-y-4 text-gray-500">
                            <li><a className="hover:text-tealVitality" href="#">Central de Ajuda</a></li>
                            <li><a className="hover:text-tealVitality" href="#">Tutoriais</a></li>
                            <li><Link className="hover:text-tealVitality" to="">Privacidade</Link></li>
                            <li><Link className="hover:text-tealVitality" to="">Termos de Uso</Link></li>
                        </ul>
                    </div>
                </div>
                <div className="border-t border-gray-100 pt-8 flex flex-col md:flex-row justify-between items-center gap-6">
                    <p className="text-gray-400 text-sm">© 2026 PawSuite Technologies. Todos os direitos reservados.</p>
                    <div className="flex gap-6">
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
