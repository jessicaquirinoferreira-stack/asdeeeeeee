import React from 'react';
import { Logo } from './Logo';
import { getWhatsAppLink, SELLER_DATA } from '../types';
import { MessageCircle, Instagram, Phone, ShieldCheck, Heart, Sparkles, Award } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-[#041c13] text-white/70 border-t border-[#C9A227]/20 pt-16 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-[#C9A227]/15">
          
          {/* Col 1: Logo & Mission */}
          <div className="lg:col-span-2 space-y-4">
            <Logo size="md" />
            <p className="text-xs sm:text-sm text-white/70 leading-relaxed max-w-md mt-3 font-light">
              Consultoria independente e atendimento humanizado para você economizar até 30% na sua conta de luz sem investir em obras, reformas ou compra de placas solares.
            </p>
            <div className="flex items-center gap-2 text-xs text-[#EED484]">
              <Award className="w-4 h-4 text-[#C9A227]" />
              <span className="font-serif font-semibold">{SELLER_DATA.name} • {SELLER_DATA.title}</span>
            </div>
          </div>

          {/* Col 2: Navigation Links */}
          <div className="space-y-3">
            <h4 className="text-xs font-serif font-bold text-white uppercase tracking-[0.2em]">Navegação</h4>
            <ul className="space-y-2 text-xs sm:text-sm font-light">
              <li>
                <a href="#inicio" className="hover:text-[#C9A227] transition-colors">Início</a>
              </li>
              <li>
                <a href="#como-funciona" className="hover:text-[#C9A227] transition-colors">Como Funciona</a>
              </li>
              <li>
                <a href="#simulador" className="hover:text-[#C9A227] transition-colors">Simulador de Economia</a>
              </li>
              <li>
                <a href="#beneficios" className="hover:text-[#C9A227] transition-colors">Benefícios</a>
              </li>
              <li>
                <a href="#sobre-mim" className="hover:text-[#C9A227] transition-colors">Sobre o Carlos</a>
              </li>
              <li>
                <a href="#faq" className="hover:text-[#C9A227] transition-colors">Dúvidas Frequentes</a>
              </li>
            </ul>
          </div>

          {/* Col 3: Direct Contact */}
          <div className="space-y-3">
            <h4 className="text-xs font-serif font-bold text-white uppercase tracking-[0.2em]">Contato Direto</h4>
            
            <a
              href={getWhatsAppLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 text-xs sm:text-sm text-white/90 hover:text-[#C9A227] transition-colors group p-2 rounded-xl glass-panel border border-[#C9A227]/20"
            >
              <div className="w-8 h-8 rounded-lg cta-button flex items-center justify-center text-slate-950">
                <MessageCircle className="w-4 h-4 fill-current" />
              </div>
              <div>
                <span className="block text-[10px] text-white/50 uppercase tracking-wider">WhatsApp Oficial</span>
                <span className="font-bold text-white">{SELLER_DATA.phoneDisplay}</span>
              </div>
            </a>

            <a
              href={SELLER_DATA.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 text-xs sm:text-sm text-white/90 hover:text-[#C9A227] transition-colors group p-2 rounded-xl glass-panel border border-[#C9A227]/20 mt-2"
            >
              <div className="w-8 h-8 rounded-lg glass-panel flex items-center justify-center text-[#EED484] border border-[#C9A227]/40">
                <Instagram className="w-4 h-4" />
              </div>
              <div>
                <span className="block text-[10px] text-white/50 uppercase tracking-wider">Instagram Oficial</span>
                <span className="font-bold text-white">{SELLER_DATA.instagramHandle}</span>
              </div>
            </a>

            <div className="pt-2">
              <span className="inline-flex items-center gap-1.5 text-[11px] px-3 py-1 rounded-full glass-panel border border-[#C9A227]/30 text-[#EED484]">
                <span className="w-1.5 h-1.5 rounded-full bg-[#00C853] animate-pulse"></span>
                Atendimento em todo o Brasil
              </span>
            </div>
          </div>

        </div>

        {/* Legal Disclaimer & Copyright */}
        <div className="pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-[11px] text-white/50 font-light">
          <p className="text-center md:text-left">
            © {new Date().getFullYear()} Carlos Igreen. Todos os direitos reservados.
            <br />
            <span className="text-white/40">
              Carlos Antônio Lenz é Licenciado Oficial independente da iGreen Energy. Operação amparada pela Lei Federal nº 14.300/2022 e normas da ANEEL.
            </span>
          </p>

          <div className="flex items-center gap-3">
            <span className="text-[#EED484] font-serif font-semibold">Carlos Lenz | Licenciado Oficial iGreen Energy</span>
          </div>
        </div>

      </div>
    </footer>
  );
};
