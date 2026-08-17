import React, { useState } from 'react';
import { Play, Pause, Star, CheckCircle, ShieldCheck, Sparkles, MessageCircle, Volume2, ArrowRight } from 'lucide-react';
import { getWhatsAppLink, SELLER_DATA } from '../types';

export const VideoTestimonials: React.FC = () => {
  const [isPlaying, setIsPlaying] = useState(false);

  const handleTogglePlay = () => {
    setIsPlaying(!isPlaying);
  };

  return (
    <section id="depoimentos" className="py-20 bg-gradient-to-b from-[#062419] to-[#0A3D2A] relative overflow-hidden">
      {/* Background glow effects */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-96 h-96 bg-[#C9A227]/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-72 h-72 bg-[#00C853]/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#C9A227]/15 border border-[#C9A227]/40 text-[#EED484] text-xs font-semibold uppercase tracking-widest mb-4 backdrop-blur-md">
            <Sparkles className="w-3.5 h-3.5 text-[#C9A227]" />
            <span>Depoimento Real & Prova Social</span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold text-white tracking-tight mb-4">
            Veja Quem Já Está <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#EED484] to-[#C9A227]">Economizando de Verdade</span>
          </h2>

          <p className="text-slate-300 text-base sm:text-lg font-light leading-relaxed">
            Sem pegadinhas, sem obras e sem burocracia. Assista ao vídeo abaixo e veja na prática a satisfação de quem reduziu a conta de luz com a assessoria do <strong className="text-white font-medium">Carlos Lenz</strong>.
          </p>
        </div>

        {/* Video Player & Social Proof Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          
          {/* Main Video Frame */}
          <div className="lg:col-span-7">
            <div className="relative rounded-3xl overflow-hidden glass-panel border border-[#C9A227]/40 shadow-2xl shadow-black/80 bg-[#041c13]">
              
              {/* Top Video Header Bar */}
              <div className="px-5 py-3.5 bg-black/40 border-b border-white/10 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="w-3 h-3 rounded-full bg-red-500/80 inline-block animate-pulse"></span>
                  <span className="text-xs font-semibold text-white/90 uppercase tracking-wider">Depoimento Verificado • iGreen Energy</span>
                </div>
                <div className="flex items-center gap-1 text-[#EED484]">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-3.5 h-3.5 fill-[#C9A227] text-[#C9A227]" />
                  ))}
                  <span className="text-xs font-bold text-white ml-1">5.0</span>
                </div>
              </div>

              {/* Video Container */}
              <div className="relative w-full aspect-video bg-black flex items-center justify-center group">
                <iframe
                  src="https://streamable.com/e/jm2koa?autoplay=0&loop=0"
                  width="100%"
                  height="100%"
                  frameBorder="0"
                  allowFullScreen
                  title="Depoimento Cliente iGreen Energy"
                  className="w-full h-full object-cover"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                ></iframe>
              </div>

              {/* Video Footer info */}
              <div className="p-5 bg-[#062419]/90 border-t border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-[#C9A227]/20 border border-[#C9A227] flex items-center justify-center text-[#EED484]">
                    <ShieldCheck className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-white">Economia Comprovada na Fatura</p>
                    <p className="text-xs text-white/70">Ativação 100% Digital sem obras</p>
                  </div>
                </div>

                <a
                  href={getWhatsAppLink("Olá Carlos! Assisti ao vídeo do depoimento e quero saber como economizar na minha conta de luz também.")}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl cta-button text-slate-950 text-xs font-bold uppercase tracking-wider shadow-lg hover:scale-105 transition-all"
                >
                  <MessageCircle className="w-4 h-4 fill-current" />
                  <span>Quero Essa Economia</span>
                </a>
              </div>
            </div>
          </div>

          {/* Social Proof & Highlights Side Card */}
          <div className="lg:col-span-5 flex flex-col gap-5">
            
            {/* Guarantee Highlight Card */}
            <div className="glass-panel p-6 rounded-3xl border border-[#C9A227]/30 bg-[#041c13]/80 relative">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 rounded-2xl bg-emerald-500/20 border border-emerald-400/40 flex items-center justify-center text-emerald-400">
                  <CheckCircle className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-lg font-serif font-bold text-white">Desconto Real Garantido</h3>
                  <p className="text-xs text-emerald-400 font-semibold">Sem risco financeiro para você</p>
                </div>
              </div>

              <p className="text-sm text-slate-300 leading-relaxed mb-4">
                "Não paguei nada para começar, não precisou instalar nenhuma placa na minha casa e no primeiro mês o desconto já apareceu detalhado na fatura."
              </p>

              <div className="pt-4 border-t border-white/10 flex items-center justify-between text-xs text-white/70">
                <span>Economia média anual: <strong className="text-[#EED484] font-bold">R$ 1.800 a R$ 24.000+</strong></span>
                <span className="text-emerald-400 font-semibold">100% Regulamentado</span>
              </div>
            </div>

            {/* Why Clients Choose Carlos Lenz */}
            <div className="glass-panel p-6 rounded-3xl border border-white/10 bg-[#06281C]/90">
              <h4 className="text-base font-serif font-bold text-white mb-3 flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-[#C9A227]" />
                Por que escolher a consultoria do Carlos Lenz?
              </h4>
              
              <ul className="space-y-2.5 text-xs text-slate-300">
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  <span><strong>Atendimento Personalizado:</strong> Análise detalhada da sua fatura em poucos minutos no WhatsApp.</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  <span><strong>Agilidade no Processo:</strong> Sem filas e sem papelada, tudo resolvido no celular.</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  <span><strong>Suporte Contínuo:</strong> Acompanhamento mês a mês para garantir seu benefício máximo.</span>
                </li>
              </ul>

              {/* Direct Quick WhatsApp Action */}
              <a
                href={getWhatsAppLink("Olá Carlos! Gostaria de uma simulação gratuita para a minha casa/empresa.")}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-gradient-to-r from-emerald-600 to-emerald-500 hover:from-emerald-500 hover:to-emerald-400 text-white font-bold text-xs uppercase tracking-wider shadow-lg transition-all"
              >
                <span>Falar com Carlos no WhatsApp</span>
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
};
