import React, { useState } from 'react';
import { BENEFITS_DATA, IMAGES } from '../data/content';
import { getWhatsAppLink } from '../types';
import { 
  Wrench, 
  Smartphone, 
  BadgePercent, 
  ShieldCheck, 
  Leaf, 
  Sparkles, 
  MessageCircle, 
  CheckCircle,
  ExternalLink,
  Zap,
  Maximize2,
  X
} from 'lucide-react';

const iconMap: Record<string, React.ReactNode> = {
  Wrench: <Wrench className="w-6 h-6 text-[#00E676]" />,
  Smartphone: <Smartphone className="w-6 h-6 text-[#00E676]" />,
  BadgePercent: <BadgePercent className="w-6 h-6 text-[#DFB135]" />,
  ShieldCheck: <ShieldCheck className="w-6 h-6 text-[#00E676]" />,
  Leaf: <Leaf className="w-6 h-6 text-[#00E676]" />,
  Sparkles: <Sparkles className="w-6 h-6 text-[#DFB135]" />
};

export const Benefits: React.FC = () => {
  const [modalImageOpen, setModalImageOpen] = useState(false);

  return (
    <section id="beneficios" className="relative py-16 md:py-24 bg-[#0A3D2A]">
      
      {/* Decorative Glow */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-[#00C853]/10 rounded-full blur-3xl pointer-events-none -z-10" />
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-[#C9A227]/10 rounded-full blur-3xl pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass-panel text-xs uppercase tracking-[0.3em] font-semibold text-[#C9A227] mb-4 border border-[#C9A227]/30">
            <Zap className="w-3.5 h-3.5 text-[#C9A227]" />
            <span>Vantagens Exclusivas</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif font-bold text-white tracking-tight leading-tight">
            Por que escolher a <span className="underline decoration-[#C9A227] underline-offset-8">iGreen Energy</span> com o Carlos?
          </h2>
          <p className="text-white/70 text-base sm:text-lg font-light mt-4">
            A forma mais inteligente, segura e econômica de consumir energia limpa no Brasil sem gastar um centavo em infraestrutura.
          </p>
        </div>

        {/* Highlight Image & Cards Grid Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center mb-14">
          
          {/* Left Column: 6 Benefit Cards in Glass Panels */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {BENEFITS_DATA.map((benefit) => (
              <div
                key={benefit.id}
                className="group p-5 rounded-2xl glass-panel border border-[#C9A227]/20 hover:border-[#C9A227]/50 transition-all duration-300 hover:shadow-xl hover:shadow-black/50 hover:-translate-y-0.5 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-3.5">
                    <div className="w-12 h-12 rounded-xl bg-white/5 border border-[#C9A227]/30 flex items-center justify-center group-hover:scale-105 transition-transform">
                      {iconMap[benefit.iconName] || <CheckCircle className="w-6 h-6 text-[#00C853]" />}
                    </div>
                    {benefit.highlight && (
                      <span className="text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-[#00C853]/15 text-[#00E676] border border-[#00C853]/30">
                        {benefit.highlight}
                      </span>
                    )}
                  </div>
                  <h3 className="text-base font-serif font-bold text-white mb-1.5 group-hover:text-[#EED484] transition-colors">
                    {benefit.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-white/70 leading-relaxed font-light">
                    {benefit.description}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Right Column: Mandatory Artwork Image */}
          <div className="lg:col-span-5 relative">
            <div className="relative rounded-3xl overflow-hidden glass-panel p-2 border border-[#C9A227]/30 shadow-2xl shadow-black/80 group">
              <div className="relative rounded-2xl overflow-hidden bg-[#041c13] aspect-[4/5] flex items-center justify-center">
                <img
                  src={IMAGES.benefitsHighlight}
                  alt="Economize na sua energia sem pagar nada! Até 30% com iGreen Energy e Carlos Lenz"
                  className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
                  loading="lazy"
                />
                
                {/* Expand Overlay Button */}
                <button
                  onClick={() => setModalImageOpen(true)}
                  className="absolute bottom-4 right-4 p-2.5 rounded-xl glass-panel bg-black/60 backdrop-blur-md text-white border border-[#C9A227]/40 hover:bg-black/80 transition-colors shadow-lg flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider"
                  aria-label="Ampliar imagem"
                >
                  <Maximize2 className="w-4 h-4 text-[#C9A227]" />
                  <span>Ampliar</span>
                </button>
              </div>
            </div>

            {/* Quick Caption under image */}
            <p className="text-center text-xs text-white/50 mt-3">
              Economia real garantida todos os meses diretamente na sua conta de energia.
            </p>
          </div>

        </div>

        {/* Action Callout Bar */}
        <div className="p-6 sm:p-8 rounded-2xl glass-panel bg-[#0A3D2A]/90 border border-[#C9A227]/30 flex flex-col sm:flex-row items-center justify-between gap-6 shadow-xl shadow-black/60">
          <div className="text-center sm:text-left">
            <h4 className="text-lg sm:text-xl font-serif font-bold text-white">
              Quer saber quanto a sua casa ou comércio pode economizar?
            </h4>
            <p className="text-xs sm:text-sm text-white/70 mt-1 font-light">
              Envie uma foto da sua fatura no WhatsApp. O Carlos faz o cálculo gratuito em poucos minutos!
            </p>
          </div>

          <a
            id="benefits-whatsapp-btn"
            href={getWhatsAppLink("Olá Carlos! Vi os benefícios no site e quero enviar minha conta de luz para você analisar o desconto.")}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto shrink-0 cta-button py-3.5 px-6 rounded-xl flex items-center justify-center gap-2.5 text-xs sm:text-sm font-bold uppercase tracking-wider shadow-lg"
          >
            <MessageCircle className="w-4 h-4 fill-current" />
            <span>Enviar Conta de Luz no WhatsApp</span>
          </a>
        </div>

      </div>

      {/* Lightbox modal for mandatory benefits image */}
      {modalImageOpen && (
        <div 
          className="fixed inset-0 z-50 bg-black/95 backdrop-blur-md flex items-center justify-center p-4"
          onClick={() => setModalImageOpen(false)}
        >
          <div className="relative max-w-3xl max-h-[90vh] glass-panel bg-[#041c13] p-3 rounded-2xl border border-[#C9A227]/40 shadow-2xl">
            <button
              onClick={() => setModalImageOpen(false)}
              className="absolute -top-3 -right-3 p-2 cta-button rounded-full shadow-lg hover:scale-110 transition-transform"
              aria-label="Fechar modal"
            >
              <X className="w-5 h-5" />
            </button>
            <img
              src={IMAGES.benefitsHighlight}
              alt="Destaque de Economia iGreen Energy"
              className="max-h-[80vh] w-auto object-contain rounded-xl"
            />
          </div>
        </div>
      )}

    </section>
  );
};
