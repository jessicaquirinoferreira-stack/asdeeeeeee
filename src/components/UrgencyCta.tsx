import React from 'react';
import { IMAGES } from '../data/content';
import { getWhatsAppLink, SELLER_DATA } from '../types';
import { 
  AlertTriangle, 
  MessageCircle, 
  Clock, 
  ShieldCheck, 
  ArrowRight, 
  Zap, 
  CheckCircle2 
} from 'lucide-react';

export const UrgencyCta: React.FC = () => {
  return (
    <section id="contato" className="relative py-16 md:py-24 bg-gradient-to-b from-[#0A3D2A] via-[#041c13] to-[#0A3D2A] border-t border-[#C9A227]/20 overflow-hidden">
      
      {/* Dynamic Background Glows */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-5xl h-96 bg-[#00C853]/10 blur-3xl pointer-events-none -z-10" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-[#C9A227]/10 blur-3xl pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="glass-panel rounded-3xl border-2 border-[#C9A227] p-6 sm:p-10 md:p-14 shadow-2xl shadow-black/80 relative overflow-hidden backdrop-blur-xl bg-[#0A3D2A]/90">
          
          {/* Subtle gold badge in corner */}
          <div className="absolute top-0 right-0 gold-gradient text-slate-950 font-black text-xs uppercase px-4 py-1.5 rounded-bl-2xl tracking-wider shadow-md">
            Cotas Regionais
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            
            {/* Left Column: Attention / Urgency Art Image */}
            <div className="lg:col-span-5 relative flex justify-center">
              <div className="relative rounded-2xl overflow-hidden glass-panel p-2 border border-[#C9A227]/40 shadow-2xl w-full max-w-md group bg-[#041c13]">
                <img
                  src={IMAGES.urgencyAttention}
                  alt="Atenção! Desconto na Conta de Luz com Carlos Lenz"
                  className="w-full h-auto object-cover rounded-xl transition-transform duration-500 group-hover:scale-105"
                  loading="lazy"
                />
              </div>
            </div>

            {/* Right Column: High Urgency Copy & Button */}
            <div className="lg:col-span-7 flex flex-col items-start text-left">
              
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass-panel text-xs uppercase tracking-[0.3em] font-semibold text-[#EED484] mb-4 border border-[#C9A227]/40">
                <AlertTriangle className="w-4 h-4 text-[#C9A227]" />
                <span>Oportunidade Limitada</span>
              </div>

              <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif font-bold text-white tracking-tight leading-[1.15] mb-4">
                Não pague a próxima conta <span className="underline decoration-[#C9A227] underline-offset-8">com o valor cheio</span>!
              </h2>

              <p className="text-white/75 text-base sm:text-lg leading-relaxed mb-6 font-light">
                A injeção de créditos de energia solar nas distribuidoras depende da capacidade de geração das usinas da sua região. <strong className="text-white font-semibold">Garanta a sua adesão 100% gratuita</strong> antes que as cotas do mês se encerrem.
              </p>

              {/* Urgency Microcopy checklist */}
              <div className="space-y-2.5 mb-8 w-full">
                <div className="flex items-center gap-2.5 text-xs sm:text-sm text-white/80 font-light">
                  <CheckCircle2 className="w-4 h-4 text-[#00C853] shrink-0" />
                  <span>Sem custo de adesão, sem mensalidade e sem fidelidade.</span>
                </div>
                <div className="flex items-center gap-2.5 text-xs sm:text-sm text-white/80 font-light">
                  <CheckCircle2 className="w-4 h-4 text-[#00C853] shrink-0" />
                  <span>Carlos calcula sua economia em minutos pelo WhatsApp.</span>
                </div>
                <div className="flex items-center gap-2.5 text-xs sm:text-sm text-white/80 font-light">
                  <CheckCircle2 className="w-4 h-4 text-[#00C853] shrink-0" />
                  <span>Basta enviar uma foto da sua fatura recente.</span>
                </div>
              </div>

              {/* Giant Call to Action Button */}
              <div className="w-full flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
                <a
                  id="final-cta-whatsapp"
                  href={getWhatsAppLink("Olá Carlos! Vi o aviso de atenção no site e quero garantir meu desconto na conta de luz agora!")}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full cta-button py-5 px-8 rounded-2xl flex items-center justify-center gap-3 text-base sm:text-lg font-bold uppercase tracking-wider shadow-2xl text-center"
                >
                  <MessageCircle className="w-6 h-6 fill-current shrink-0" />
                  <span>Chamar Carlos no WhatsApp Agora</span>
                  <ArrowRight className="w-5 h-5 shrink-0" />
                </a>
              </div>

              {/* Trust Badge Below Button */}
              <div className="flex items-center gap-2 mt-4 text-xs text-white/60 font-light">
                <ShieldCheck className="w-4 h-4 text-[#C9A227]" />
                <span>Atendimento confidencial e seguro direto com Carlos Lenz • {SELLER_DATA.phoneDisplay}</span>
              </div>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
