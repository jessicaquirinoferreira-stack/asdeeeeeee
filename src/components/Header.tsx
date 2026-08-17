import React, { useState, useEffect } from 'react';
import { Logo } from './Logo';
import { getWhatsAppLink, SELLER_DATA } from '../types';
import { MessageCircle, Menu, X, PhoneCall, Sparkles, ChevronRight } from 'lucide-react';

interface HeaderProps {
  onOpenSimulador?: () => void;
}

export const Header: React.FC<HeaderProps> = ({ onOpenSimulador }) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: 'Início', href: '#inicio' },
    { label: 'Soluções iGreen', href: '#solucoes' },
    { label: 'Simulador', href: '#simulador' },
    { label: 'Cobertura', href: '#cobertura' },
    { label: 'Depoimentos', href: '#depoimentos' },
    { label: 'Avaliações Google', href: '#avaliacoes-google' },
    { label: 'Benefícios', href: '#beneficios' },
    { label: 'Sobre o Carlos', href: '#sobre-mim' },
    { label: 'Dúvidas', href: '#faq' },
  ];

  return (
    <>
      {/* Top micro-bar for trust */}
      <div className="bg-[#041c13] border-b border-[#C9A227]/20 text-xs py-1.5 px-4 text-center text-white/80 flex items-center justify-center gap-2">
        <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-widest bg-[#00C853]/20 text-[#00E676] border border-[#00C853]/30">
          <span className="w-1.5 h-1.5 rounded-full bg-[#00E676] mr-1.5 animate-pulse"></span>
          Atendimento Direto com Carlos Lenz
        </span>
        <span className="hidden sm:inline text-white/30">|</span>
        <span className="hidden sm:inline text-white/70 font-medium">
          Economize até 30% na conta de luz sem obras ou taxas
        </span>
        <a 
          href={getWhatsAppLink("Olá Carlos! Quero falar direto com você.")} 
          target="_blank" 
          rel="noopener noreferrer"
          className="ml-2 font-bold text-[#C9A227] hover:text-[#EED484] transition-colors underline flex items-center gap-0.5"
        >
          <span>WhatsApp: {SELLER_DATA.phoneDisplay}</span>
        </a>
      </div>

      {/* Main Sticky Header */}
      <header
        id="header-nav"
        className={`sticky top-0 z-40 transition-all duration-300 ${
          scrolled
            ? 'glass-panel bg-[#0A3D2A]/95 shadow-2xl shadow-black/50 border-t-0 border-x-0 py-3'
            : 'glass-panel bg-[#0A3D2A]/85 border-t-0 border-x-0 py-4'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          {/* Brand Logo */}
          <a href="#inicio" className="focus:outline-none focus:ring-2 focus:ring-[#C9A227]/50 rounded-lg p-0.5">
            <Logo size="md" />
          </a>

          {/* Desktop Nav with Sophisticated Dark styling */}
          <nav className="hidden lg:flex items-center gap-8 text-xs font-semibold uppercase tracking-widest text-white/70">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="hover:text-white transition-colors relative py-1 group"
              >
                {link.label}
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-[#C9A227] to-[#00C853] transition-all duration-300 group-hover:w-full"></span>
              </a>
            ))}
          </nav>

          {/* CTA Header Action */}
          <div className="hidden sm:flex items-center gap-3">
            <a
              id="header-whatsapp-btn"
              href={getWhatsAppLink("Olá Carlos! Vi seu site e quero simular a economia na minha conta de luz.")}
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-2.5 bg-white/10 hover:bg-white/20 border border-[#C9A227]/30 hover:border-[#C9A227]/60 rounded-full text-xs font-bold uppercase tracking-widest flex items-center gap-2 text-white transition-all duration-300 shadow-md hover:shadow-lg hover:shadow-black/40"
            >
              <MessageCircle className="w-4 h-4 text-[#00E676] fill-current" />
              <span>Falar no WhatsApp</span>
            </a>
          </div>

          {/* Mobile Menu Toggle Button */}
          <div className="flex sm:hidden items-center gap-2">
            <a
              href={getWhatsAppLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 rounded-full cta-button text-slate-950 font-bold"
              aria-label="Chamar no WhatsApp"
            >
              <MessageCircle className="w-5 h-5 fill-current" />
            </a>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-xl glass-panel text-white/80 border border-[#C9A227]/30 hover:bg-white/10 focus:outline-none"
              aria-label="Abrir Menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <div className="sm:hidden bg-[#041c13]/98 backdrop-blur-xl border-b border-[#C9A227]/30 px-4 pt-3 pb-6 shadow-2xl transition-all">
            <div className="flex flex-col gap-3">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center justify-between px-3 py-2.5 rounded-lg text-white/80 hover:bg-white/5 hover:text-[#C9A227] text-xs font-semibold uppercase tracking-widest border border-transparent hover:border-[#C9A227]/20"
                >
                  <span>{link.label}</span>
                  <ChevronRight className="w-4 h-4 text-[#C9A227]/60" />
                </a>
              ))}
              
              <div className="pt-3 border-t border-[#C9A227]/20">
                <a
                  href={getWhatsAppLink("Olá Carlos! Vi seu site e quero simular a economia na minha conta de luz.")}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 w-full py-3.5 px-4 rounded-xl cta-button text-slate-950 font-bold text-xs uppercase tracking-wider"
                >
                  <MessageCircle className="w-5 h-5 fill-current" />
                  <span>Falar com Carlos no WhatsApp</span>
                </a>
                
                <p className="text-center text-xs text-white/50 mt-2.5">
                  Atendimento direto: <span className="text-[#C9A227] font-semibold">{SELLER_DATA.phoneDisplay}</span>
                </p>
              </div>
            </div>
          </div>
        )}
      </header>
    </>
  );
};
