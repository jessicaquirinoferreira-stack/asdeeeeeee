import React, { useState } from 'react';
import { Star, CheckCircle, ShieldCheck, MessageCircle, ArrowRight, CheckCheck, Sparkles, Filter, ThumbsUp } from 'lucide-react';
import { GOOGLE_RATING_DATA, WHATSAPP_TESTIMONIALS_DATA, WhatsAppReview } from '../data/content';
import { getWhatsAppLink, SELLER_DATA } from '../types';

export const GoogleReviewsAndWhatsAppProof: React.FC = () => {
  const [activeFilter, setActiveFilter] = useState<string>('todos');

  const filteredReviews = activeFilter === 'todos'
    ? WHATSAPP_TESTIMONIALS_DATA
    : WHATSAPP_TESTIMONIALS_DATA.filter(review => review.category === activeFilter);

  return (
    <section id="avaliacoes-google" className="py-20 bg-[#051F15] relative overflow-hidden">
      {/* Background ambient lighting */}
      <div className="absolute top-10 left-1/3 w-96 h-96 bg-[#4285F4]/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 right-1/4 w-96 h-96 bg-[#C9A227]/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

        {/* GOOGLE OFFICIAL CERTIFICATE & AUDIT BANNER */}
        <div className="glass-panel p-6 sm:p-8 lg:p-10 rounded-3xl border border-[#C9A227]/40 bg-[#041911]/95 shadow-2xl mb-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            {/* Left: Google Official Logo & Score */}
            <div className="lg:col-span-5 flex flex-col items-center lg:items-start text-center lg:text-left border-b lg:border-b-0 lg:border-r border-white/10 pb-8 lg:pb-0 lg:pr-8">
              
              {/* Google Brand Header */}
              <div className="flex items-center gap-3 mb-4">
                {/* Official Google Multicolored Icon */}
                <div className="w-12 h-12 rounded-2xl bg-white p-2 flex items-center justify-center shadow-md shrink-0">
                  <svg className="w-8 h-8" viewBox="0 0 24 24">
                    <path
                      fill="#4285F4"
                      d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                    />
                    <path
                      fill="#34A853"
                      d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                    />
                    <path
                      fill="#FBBC05"
                      d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"
                    />
                    <path
                      fill="#EA4335"
                      d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"
                    />
                  </svg>
                </div>

                <div>
                  <div className="flex items-center gap-1.5">
                    <span className="text-xl font-bold text-white tracking-tight">Google</span>
                    <span className="text-xs px-2 py-0.5 rounded-full bg-blue-500/20 text-blue-400 font-semibold border border-blue-500/30">
                      Verificado
                    </span>
                  </div>
                  <p className="text-xs text-slate-300">Avaliações Verificadas</p>
                </div>
              </div>

              {/* Big Score Display */}
              <div className="flex items-baseline gap-3 mb-2">
                <span className="text-5xl sm:text-6xl font-black text-white font-serif tracking-tight">
                  {GOOGLE_RATING_DATA.score}
                </span>
                <div>
                  <div className="flex items-center gap-1 text-[#FBBC05] mb-1">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-5 h-5 fill-[#FBBC05] text-[#FBBC05]" />
                    ))}
                  </div>
                  <span className="text-xs text-slate-300">
                    Baseado em <strong className="text-white">{GOOGLE_RATING_DATA.totalReviews}+ avaliações</strong>
                  </span>
                </div>
              </div>

              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/15 border border-emerald-500/30 text-emerald-400 text-xs font-semibold mt-1">
                <ShieldCheck className="w-4 h-4" />
                <span>Certificado Oficial de Excelência 4.9★</span>
              </div>
            </div>

            {/* Middle & Right: Ratings Breakdown & Trust Badges */}
            <div className="lg:col-span-7 flex flex-col justify-between h-full">
              
              <div className="mb-6">
                <h3 className="text-lg sm:text-xl font-serif font-bold text-white mb-2">
                  Atendimento 100% Avaliado com <span className="text-[#EED484]">Nota Máxima</span>
                </h3>
                <p className="text-xs sm:text-sm text-slate-300 font-light">
                  Transparência, rapidez e economia real na fatura. Veja as métricas auditadas de satisfação dos clientes atendidos por <strong className="text-white">{SELLER_DATA.name}</strong>.
                </p>
              </div>

              {/* Star breakdown bar */}
              <div className="space-y-2 mb-6">
                <div className="flex items-center gap-3 text-xs text-slate-300">
                  <span className="w-12 text-right font-semibold text-white">5 estrelas</span>
                  <div className="flex-1 h-3 bg-white/10 rounded-full overflow-hidden">
                    <div className="h-full bg-gradient-to-r from-[#FBBC05] to-[#C9A227] rounded-full w-[95%]" />
                  </div>
                  <span className="w-10 font-bold text-[#EED484]">95%</span>
                </div>

                <div className="flex items-center gap-3 text-xs text-slate-300">
                  <span className="w-12 text-right font-semibold text-white">4 estrelas</span>
                  <div className="flex-1 h-3 bg-white/10 rounded-full overflow-hidden">
                    <div className="h-full bg-[#FBBC05]/60 rounded-full w-[5%]" />
                  </div>
                  <span className="w-10 font-bold text-white/70">5%</span>
                </div>

                <div className="flex items-center gap-3 text-xs text-slate-400">
                  <span className="w-12 text-right">3 estrelas</span>
                  <div className="flex-1 h-3 bg-white/5 rounded-full overflow-hidden">
                    <div className="h-full bg-white/20 rounded-full w-[0%]" />
                  </div>
                  <span className="w-10">0%</span>
                </div>
              </div>

              {/* Trust Pillars */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-4 border-t border-white/10 text-xs">
                <div className="flex items-center gap-2 text-slate-200">
                  <CheckCircle className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>Sem Reclamações</span>
                </div>
                <div className="flex items-center gap-2 text-slate-200">
                  <CheckCircle className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>Economia Comprovada</span>
                </div>
                <div className="flex items-center gap-2 text-slate-200">
                  <CheckCircle className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>Ativação em Minutos</span>
                </div>
              </div>

            </div>

          </div>
        </div>

        {/* SECTION HEADER FOR WHATSAPP REVIEWS */}
        <div className="text-center max-w-3xl mx-auto mb-10">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-emerald-500/20 border border-emerald-500/30 text-emerald-400 text-xs font-semibold uppercase tracking-widest mb-4">
            <MessageCircle className="w-3.5 h-3.5" />
            <span>Prints & Conversas Reais no WhatsApp</span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold text-white tracking-tight mb-4">
            O Que Nossos Clientes <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#EED484] to-[#C9A227]">Falam no WhatsApp</span>
          </h2>

          <p className="text-slate-300 text-base sm:text-lg font-light">
            Depoimentos espontâneos de clientes que já estão usufruindo da economia na conta de luz, internet 5G e proteção veicular.
          </p>
        </div>

        {/* Category Filter Pills */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-10">
          <button
            onClick={() => setActiveFilter('todos')}
            className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all ${
              activeFilter === 'todos'
                ? 'cta-button text-slate-950 shadow-md font-bold'
                : 'glass-panel text-white/80 hover:text-white border border-white/10 hover:bg-white/10'
            }`}
          >
            Todos os Depoimentos
          </button>
          
          <button
            onClick={() => setActiveFilter('energia')}
            className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all ${
              activeFilter === 'energia'
                ? 'cta-button text-slate-950 shadow-md font-bold'
                : 'glass-panel text-white/80 hover:text-white border border-white/10 hover:bg-white/10'
            }`}
          >
            ⚡ Desconto na Conta de Luz
          </button>

          <button
            onClick={() => setActiveFilter('telecom')}
            className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all ${
              activeFilter === 'telecom'
                ? 'cta-button text-slate-950 shadow-md font-bold'
                : 'glass-panel text-white/80 hover:text-white border border-white/10 hover:bg-white/10'
            }`}
          >
            📱 iGreen Telecom 5G
          </button>

          <button
            onClick={() => setActiveFilter('seguros')}
            className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all ${
              activeFilter === 'seguros'
                ? 'cta-button text-slate-950 shadow-md font-bold'
                : 'glass-panel text-white/80 hover:text-white border border-white/10 hover:bg-white/10'
            }`}
          >
            🚗 Seguros BP Auto
          </button>

          <button
            onClick={() => setActiveFilter('licenciado')}
            className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all ${
              activeFilter === 'licenciado'
                ? 'cta-button text-slate-950 shadow-md font-bold'
                : 'glass-panel text-white/80 hover:text-white border border-white/10 hover:bg-white/10'
            }`}
          >
            💼 Licenciados & Mentoria
          </button>
        </div>

        {/* WHATSAPP CHAT PRINT CARDS GRID */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-14">
          {filteredReviews.map((review) => (
            <div
              key={review.id}
              className="rounded-3xl overflow-hidden glass-panel border border-[#C9A227]/30 bg-[#062419]/90 shadow-2xl flex flex-col justify-between transition-all duration-300 hover:border-[#C9A227] hover:-translate-y-1"
            >
              {/* WhatsApp Header Bar */}
              <div className="bg-[#0B3B29] px-4 py-3 border-b border-white/10 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="relative">
                    <img
                      src={review.avatarUrl}
                      alt={review.senderName}
                      className="w-10 h-10 rounded-full object-cover border border-[#25D366]"
                      loading="lazy"
                      decoding="async"
                      width="40"
                      height="40"
                    />
                    <span className="absolute bottom-0 right-0 w-3 h-3 bg-[#25D366] rounded-full border-2 border-[#0B3B29]" />
                  </div>
                  <div>
                    <div className="flex items-center gap-1.5">
                      <h4 className="text-xs font-bold text-white tracking-tight">{review.senderName}</h4>
                      {review.verifiedBadge && (
                        <CheckCircle className="w-3.5 h-3.5 text-[#25D366]" />
                      )}
                    </div>
                    <p className="text-[10px] text-white/70 truncate max-w-[170px]">{review.roleOrLocation}</p>
                  </div>
                </div>

                <div className="flex items-center gap-1 text-[#FBBC05]">
                  {[...Array(review.rating)].map((_, i) => (
                    <Star key={i} className="w-3 h-3 fill-[#FBBC05]" />
                  ))}
                </div>
              </div>

              {/* Chat Body (WhatsApp Print Style) */}
              <div className="p-4 bg-[#03170E]/80 flex-1 flex flex-col justify-between space-y-3">
                
                {/* Category Badge & Savings Tag */}
                <div className="flex items-center justify-between text-[11px] gap-2">
                  <span className="px-2.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-400 font-semibold border border-emerald-500/30">
                    {review.categoryBadge}
                  </span>
                  {review.savingsProof && (
                    <span className="text-[10px] text-[#EED484] font-bold">
                      {review.savingsProof}
                    </span>
                  )}
                </div>

                {/* Client Message Bubble (Received Style) */}
                <div className="relative bg-[#1F2C34] text-slate-100 p-3.5 rounded-2xl rounded-tl-none border border-white/10 shadow-md">
                  <p className="text-xs leading-relaxed text-slate-200">
                    "{review.messageText}"
                  </p>
                  <div className="flex items-center justify-end gap-1 mt-1 text-[10px] text-white/50">
                    <span>{review.time}</span>
                  </div>
                </div>

                {/* Carlos Reply Bubble (Sent Style WhatsApp Green) */}
                {review.replyText && (
                  <div className="relative self-end max-w-[92%] bg-[#005C4B] text-white p-3 rounded-2xl rounded-tr-none border border-emerald-400/20 shadow-md ml-auto">
                    <p className="text-[11px] font-medium text-emerald-100">
                      {review.replyText}
                    </p>
                    <div className="flex items-center justify-end gap-1 mt-1 text-[10px] text-emerald-200/80">
                      <span>{review.time}</span>
                      <CheckCheck className="w-3.5 h-3.5 text-[#53bdeb]" />
                    </div>
                  </div>
                )}
              </div>

              {/* Card Footer */}
              <div className="px-4 py-3 bg-[#062419] border-t border-white/10 flex items-center justify-between text-[11px] text-white/60">
                <span className="flex items-center gap-1">
                  <ShieldCheck className="w-3.5 h-3.5 text-[#25D366]" />
                  Depoimento 100% Real
                </span>
                <a
                  href={getWhatsAppLink(`Olá Carlos! Vi o depoimento de ${review.senderName} sobre ${review.categoryBadge} e quero uma assessoria igual para mim.`)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#EED484] hover:underline font-semibold flex items-center gap-1"
                >
                  <span>Quero igual</span>
                  <ArrowRight className="w-3 h-3" />
                </a>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom CTA Banner */}
        <div className="text-center">
          <div className="glass-panel inline-flex flex-col sm:flex-row items-center gap-4 p-5 sm:p-6 rounded-3xl border border-[#C9A227]/40 bg-[#041c13]/95 shadow-2xl">
            <div className="flex items-center gap-3 text-left">
              <div className="w-12 h-12 rounded-2xl bg-[#25D366]/20 border border-[#25D366]/40 flex items-center justify-center text-[#25D366] shrink-0">
                <MessageCircle className="w-6 h-6" />
              </div>
              <div>
                <h4 className="text-base font-serif font-bold text-white">Quer ter esses mesmos resultados?</h4>
                <p className="text-xs text-slate-300">Envie sua conta no WhatsApp e receba a simulação sem custo em menos de 5 minutos.</p>
              </div>
            </div>

            <a
              href={getWhatsAppLink("Olá Carlos! Vi as avaliações 5 estrelas no Google e os depoimentos no WhatsApp. Gostaria de uma simulação para economizar também.")}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-xl cta-button text-slate-950 font-bold text-xs uppercase tracking-wider shadow-xl hover:scale-105 transition-all shrink-0"
            >
              <MessageCircle className="w-4 h-4 fill-current" />
              <span>Simular Minha Economia no WhatsApp</span>
            </a>
          </div>
        </div>

      </div>
    </section>
  );
};
