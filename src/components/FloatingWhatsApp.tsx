import React, { useState, useEffect } from 'react';
import { getWhatsAppLink, SELLER_DATA } from '../types';
import { MessageCircle, X, Sparkles } from 'lucide-react';
import { IMAGES } from '../data/content';

export const FloatingWhatsApp: React.FC = () => {
  const [showTooltip, setShowTooltip] = useState(false);
  const [closedManually, setClosedManually] = useState(false);

  useEffect(() => {
    // Show prompt bubble after 3 seconds
    const timer = setTimeout(() => {
      if (!closedManually) {
        setShowTooltip(true);
      }
    }, 3000);
    return () => clearTimeout(timer);
  }, [closedManually]);

  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col items-end pointer-events-auto">
      
      {/* Interactive Tooltip Card */}
      {showTooltip && (
        <div className="mb-3 w-72 sm:w-80 rounded-2xl glass-panel bg-[#041c13]/95 border border-[#C9A227]/50 p-4 shadow-2xl shadow-black/90 relative backdrop-blur-xl">
          <button
            onClick={(e) => {
              e.stopPropagation();
              setShowTooltip(false);
              setClosedManually(true);
            }}
            className="absolute top-2.5 right-2.5 p-1 text-white/50 hover:text-white rounded-full hover:bg-white/10 transition-colors"
            aria-label="Fechar mensagem"
          >
            <X className="w-3.5 h-3.5" />
          </button>

          <div className="flex items-start gap-3">
            <div className="relative shrink-0">
              <div className="w-10 h-10 rounded-full overflow-hidden border border-[#C9A227] bg-[#0A3D2A]">
                <img
                  src={IMAGES.heroAndAbout}
                  alt="Carlos Lenz"
                  className="w-full h-full object-cover"
                  loading="lazy"
                  decoding="async"
                />
              </div>
              <span className="absolute bottom-0 right-0 w-2.5 h-2.5 rounded-full bg-[#00C853] border-2 border-[#041c13]"></span>
            </div>

            <div>
              <p className="text-xs font-serif font-bold text-white leading-tight">{SELLER_DATA.name}</p>
              <p className="text-[10px] text-[#EED484] uppercase tracking-wider font-semibold mb-1">Licenciado Oficial iGreen</p>
              <p className="text-xs text-white/80 leading-snug font-light">
                Olá! Quer saber quanto você pode economizar na sua conta de luz este mês? Me mande uma mensagem!
              </p>
              <a
                href={getWhatsAppLink("Olá Carlos! Vi a mensagem no seu site e quero simular meu desconto.")}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2.5 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg cta-button text-slate-950 text-[11px] font-bold uppercase tracking-wider shadow-md"
              >
                <span>Falar com o Carlos agora</span>
              </a>
            </div>
          </div>
        </div>
      )}

      {/* Floating Button with Pulse Effect */}
      <a
        id="floating-whatsapp-btn"
        href={getWhatsAppLink()}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Falar com Carlos no WhatsApp"
        className="relative group p-4 rounded-full cta-button text-slate-950 shadow-2xl hover:scale-110 active:scale-95 transition-all duration-300 flex items-center justify-center cursor-pointer"
      >
        {/* Pulsing ring */}
        <span className="absolute -inset-1 rounded-full bg-[#C9A227] opacity-40 blur-sm group-hover:opacity-70 animate-ping pointer-events-none"></span>
        
        {/* Online dot badge */}
        <span className="absolute top-0 right-0 flex h-3.5 w-3.5">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-75"></span>
          <span className="relative inline-flex rounded-full h-3.5 w-3.5 bg-[#00C853] border-2 border-[#041c13]"></span>
        </span>

        <MessageCircle className="w-7 h-7 fill-current relative z-10 text-slate-950" />
      </a>

    </div>
  );
};
