import React, { useState } from 'react';
import { FAQ_DATA } from '../data/content';
import { getWhatsAppLink } from '../types';
import { ChevronDown, HelpCircle, MessageCircle, Sparkles } from 'lucide-react';

export const Faq: React.FC = () => {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  const toggleFaq = (idx: number) => {
    setOpenIdx(openIdx === idx ? null : idx);
  };

  return (
    <section id="faq" className="relative py-16 md:py-24 bg-[#0A3D2A] border-t border-[#C9A227]/20">
      
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass-panel text-xs uppercase tracking-[0.3em] font-semibold text-[#C9A227] mb-4 border border-[#C9A227]/30">
            <HelpCircle className="w-3.5 h-3.5 text-[#C9A227]" />
            <span>Esclarecimentos</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif font-bold text-white tracking-tight leading-tight">
            Perguntas <span className="underline decoration-[#C9A227] underline-offset-8">Frequentes</span>
          </h2>
          <p className="text-white/70 text-sm sm:text-base mt-4 font-light">
            Entenda detalhadamente como funciona a injeção de créditos sem investimentos e sem obras.
          </p>
        </div>

        {/* FAQ Accordion */}
        <div className="space-y-3.5 mb-12">
          {FAQ_DATA.map((faq, idx) => {
            const isOpen = openIdx === idx;
            return (
              <div
                key={idx}
                className={`rounded-2xl transition-all duration-300 overflow-hidden ${
                  isOpen
                    ? 'glass-panel border border-[#C9A227] shadow-xl bg-[#041c13]'
                    : 'glass-panel border border-[#C9A227]/20 hover:border-[#C9A227]/50'
                }`}
              >
                <button
                  onClick={() => toggleFaq(idx)}
                  className="w-full p-5 text-left flex items-center justify-between gap-4 focus:outline-none cursor-pointer"
                  aria-expanded={isOpen}
                >
                  <span className="text-sm sm:text-base font-serif font-bold text-white leading-snug">
                    {faq.question}
                  </span>
                  <div
                    className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 transition-transform duration-300 ${
                      isOpen ? 'cta-button text-slate-950 rotate-180' : 'glass-panel text-white/60'
                    }`}
                  >
                    <ChevronDown className="w-4 h-4" />
                  </div>
                </button>

                {isOpen && (
                  <div className="px-5 pb-5 pt-1 text-xs sm:text-sm text-white/75 leading-relaxed border-t border-[#C9A227]/20 font-light">
                    {faq.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Extra doubt callout */}
        <div className="p-6 rounded-2xl glass-panel border border-[#C9A227]/40 text-center flex flex-col sm:flex-row items-center justify-between gap-4 bg-[#0A3D2A]/90">
          <div className="text-center sm:text-left">
            <h4 className="text-base font-serif font-bold text-white">Ficou com alguma dúvida específica?</h4>
            <p className="text-xs text-white/70 font-light">O Carlos responde você diretamente no WhatsApp sem nenhum compromisso.</p>
          </div>

          <a
            href={getWhatsAppLink("Olá Carlos! Tenho uma dúvida sobre a iGreen e gostaria de falar com você.")}
            target="_blank"
            rel="noopener noreferrer"
            className="cta-button px-5 py-3 rounded-xl text-slate-950 font-bold text-xs uppercase tracking-wider shadow-md shrink-0 flex items-center gap-2"
          >
            <MessageCircle className="w-4 h-4 fill-current" />
            <span>Falar com o Carlos</span>
          </a>
        </div>

      </div>
    </section>
  );
};
