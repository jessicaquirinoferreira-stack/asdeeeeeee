import React from 'react';
import { STEPS_DATA, CATEGORIES_DATA } from '../data/content';
import { getWhatsAppLink } from '../types';
import { 
  FileText, 
  Calculator, 
  Smartphone, 
  Zap, 
  ArrowRight, 
  MessageCircle, 
  Home, 
  Store, 
  Building2, 
  CheckCircle2
} from 'lucide-react';

const stepIcons = [
  <FileText key="1" className="w-6 h-6 text-[#00E676]" />,
  <Calculator key="2" className="w-6 h-6 text-[#DFB135]" />,
  <Smartphone key="3" className="w-6 h-6 text-[#00E676]" />,
  <Zap key="4" className="w-6 h-6 text-[#DFB135]" />
];

export const HowItWorks: React.FC = () => {
  return (
    <section id="como-funciona" className="relative py-16 md:py-24 bg-gradient-to-b from-[#0A3D2A] via-[#041c13] to-[#0A3D2A] border-t border-[#C9A227]/20">
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass-panel text-xs uppercase tracking-[0.3em] font-semibold text-[#C9A227] mb-4 border border-[#C9A227]/30">
            <Zap className="w-3.5 h-3.5 text-[#C9A227]" />
            <span>Passo a Passo Simples</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif font-bold text-white tracking-tight leading-tight">
            Como funciona para você <span className="underline decoration-[#C9A227] underline-offset-8">começar a economizar</span>?
          </h2>
          <p className="text-white/70 text-base sm:text-lg font-light mt-4">
            Em 4 etapas rápidas pelo WhatsApp, sua conta de luz passa a receber os créditos de energia solar todos os meses.
          </p>
        </div>

        {/* 4-Step Timeline Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-16 relative">
          {STEPS_DATA.map((step, idx) => (
            <div
              key={step.number}
              className="relative p-6 rounded-2xl glass-panel border border-[#C9A227]/20 hover:border-[#C9A227]/50 transition-all duration-300 hover:shadow-xl hover:shadow-black/60 flex flex-col justify-between group"
            >
              {/* Step number badge */}
              <div className="flex items-center justify-between mb-4">
                <span className="text-3xl font-serif font-bold text-[#C9A227]/30 group-hover:text-[#C9A227]/60 transition-colors">
                  {step.number}
                </span>
                <div className="w-12 h-12 rounded-xl bg-white/5 border border-[#C9A227]/30 flex items-center justify-center shadow-md">
                  {stepIcons[idx]}
                </div>
              </div>

              <div>
                <span className="text-[10px] font-bold uppercase tracking-widest text-[#C9A227] block mb-1.5">
                  {step.badge}
                </span>
                <h3 className="text-base font-serif font-bold text-white mb-2 group-hover:text-[#EED484] transition-colors">
                  {step.title}
                </h3>
                <p className="text-xs sm:text-sm text-white/70 leading-relaxed font-light">
                  {step.description}
                </p>
              </div>

              {/* Connecting line on desktop */}
              {idx < STEPS_DATA.length - 1 && (
                <div className="hidden lg:block absolute -right-3 top-1/2 -translate-y-1/2 z-10 w-6 h-6 rounded-full glass-panel bg-[#041c13] border border-[#C9A227]/40 flex items-center justify-center text-[#C9A227]">
                  <ArrowRight className="w-3 h-3" />
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Economy by customer category banner */}
        <div className="glass-panel rounded-3xl border border-[#C9A227]/30 p-6 sm:p-10 shadow-2xl backdrop-blur-xl bg-[#0A3D2A]/90">
          
          <div className="text-center max-w-2xl mx-auto mb-8">
            <h3 className="text-2xl sm:text-3xl font-serif font-bold text-white">
              Economia por <span className="text-[#C9A227]">Perfil de Cliente</span>
            </h3>
            <p className="text-white/70 text-sm mt-2 font-light">
              Não importa o tamanho da sua necessidade, a iGreen Energy tem a solução sob medida para você.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            
            {/* Residencia */}
            <div className="p-6 rounded-2xl glass-panel border border-white/10 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center">
                    <Home className="w-5 h-5 text-[#00C853]" />
                  </div>
                  <span className="px-3 py-1 rounded-full bg-[#00C853]/20 text-[#00E676] font-bold text-xs uppercase tracking-wider border border-[#00C853]/40">
                    Até 15% OFF
                  </span>
                </div>
                <h4 className="text-lg font-serif font-bold text-white mb-2">Residências</h4>
                <p className="text-xs text-white/70 leading-relaxed mb-4 font-light">
                  Para casas, apartamentos e sobrados. Garanta economia todo mês para a sua família sem instalar nada no telhado.
                </p>
                <ul className="space-y-2 text-xs text-white/80 mb-6">
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#00C853]" />
                    <span>Apartamentos próprios ou alugados</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#00E676]" />
                    <span>Casas de rua ou condomínio</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#00E676]" />
                    <span>Chácaras e sítios familiares</span>
                  </li>
                </ul>
              </div>

              <a
                href={getWhatsAppLink("Olá Carlos! Quero simular o desconto de até 15% na conta de luz da minha residência.")}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-3 rounded-xl bg-white/5 hover:bg-white/10 text-white border border-white/20 hover:border-[#C9A227] font-semibold text-xs uppercase tracking-wider flex items-center justify-center gap-2 transition-all"
              >
                <MessageCircle className="w-4 h-4 text-[#00C853]" />
                <span>Simular Residência</span>
              </a>
            </div>

            {/* Comercio */}
            <div className="p-6 rounded-2xl glass-panel border-2 border-[#C9A227] flex flex-col justify-between relative shadow-xl shadow-black/50 bg-[#0A3D2A]/70">
              <div className="absolute -top-3 right-4 px-3 py-0.5 rounded-full gold-gradient text-slate-950 font-black text-[10px] uppercase tracking-wider shadow-md">
                Mais Procurado
              </div>
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="w-10 h-10 rounded-xl bg-[#C9A227]/20 border border-[#C9A227]/50 flex items-center justify-center">
                    <Store className="w-5 h-5 text-[#C9A227]" />
                  </div>
                  <span className="px-3 py-1 rounded-full bg-[#C9A227]/20 text-[#EED484] font-bold text-xs uppercase tracking-wider border border-[#C9A227]/40">
                    Até 20% OFF
                  </span>
                </div>
                <h4 className="text-lg font-serif font-bold text-white mb-2">Comércio & Serviços</h4>
                <p className="text-xs text-white/70 leading-relaxed mb-4 font-light">
                  Reduza o custo fixo de energia do seu estabelecimento e aumente a margem de lucro do seu negócio.
                </p>
                <ul className="space-y-2 text-xs text-white/80 mb-6">
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#C9A227]" />
                    <span>Padarias, mercados e açougues</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#C9A227]" />
                    <span>Restaurantes, bares e cafés</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#C9A227]" />
                    <span>Academias, clínicas e salões</span>
                  </li>
                </ul>
              </div>

              <a
                href={getWhatsAppLink("Olá Carlos! Quero simular o desconto de até 20% na conta de luz do meu comércio/empresa.")}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-3 rounded-xl cta-button font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 shadow-lg"
              >
                <MessageCircle className="w-4 h-4 fill-current" />
                <span>Simular Comércio</span>
              </a>
            </div>

            {/* Empresa / Agro */}
            <div className="p-6 rounded-2xl glass-panel border border-white/10 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center">
                    <Building2 className="w-5 h-5 text-[#00C853]" />
                  </div>
                  <span className="px-3 py-1 rounded-full bg-[#00C853]/20 text-[#00E676] font-bold text-xs uppercase tracking-wider border border-[#00C853]/40">
                    Até 30% OFF
                  </span>
                </div>
                <h4 className="text-lg font-serif font-bold text-white mb-2">Empresas & Indústrias</h4>
                <p className="text-xs text-white/70 leading-relaxed mb-4 font-light">
                  Grandes consumidores de energia, galpões industriais e produtores rurais obtêm a máxima taxa de economia.
                </p>
                <ul className="space-y-2 text-xs text-white/80 mb-6">
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#00E676]" />
                    <span>Indústrias, fábricas e galpões</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#00E676]" />
                    <span>Produtores rurais e cooperativas</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#00E676]" />
                    <span>Centros de distribuição</span>
                  </li>
                </ul>
              </div>

              <a
                href={getWhatsAppLink("Olá Carlos! Tenho uma empresa/indústria com alta conta de luz e quero a consultoria para economizar até 30%.")}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-3 rounded-xl bg-white/5 hover:bg-white/10 text-white border border-white/20 hover:border-[#C9A227] font-semibold text-xs uppercase tracking-wider flex items-center justify-center gap-2 transition-all"
              >
                <MessageCircle className="w-4 h-4 text-[#00C853]" />
                <span>Simular Empresa / Agro</span>
              </a>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
