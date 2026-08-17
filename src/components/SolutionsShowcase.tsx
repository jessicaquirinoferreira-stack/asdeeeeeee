import React, { useState } from 'react';
import { 
  Zap, 
  Smartphone, 
  Shield, 
  Briefcase, 
  Users, 
  CheckCircle2, 
  ArrowRight, 
  MessageCircle, 
  Sparkles, 
  ShieldCheck, 
  Clock, 
  Car, 
  Award, 
  CreditCard,
  Wifi,
  PhoneCall,
  TrendingUp,
  Percent
} from 'lucide-react';
import { getWhatsAppLink, SELLER_DATA } from '../types';
import { TELECOM_PLANS, INSURANCE_FEATURES, LICENSEE_PERKS, IMAGES } from '../data/content';

type TabType = 'energia' | 'telecom' | 'seguros' | 'mercado-livre' | 'licenciado';

export const SolutionsShowcase: React.FC = () => {
  const [activeTab, setActiveTab] = useState<TabType>('energia');

  return (
    <section id="solucoes" className="py-24 bg-[#072B1E] relative overflow-hidden">
      {/* Glow Orbs */}
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-[#C9A227]/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 left-1/4 w-96 h-96 bg-[#00C853]/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#C9A227]/15 border border-[#C9A227]/40 text-[#EED484] text-xs font-semibold uppercase tracking-widest mb-4 backdrop-blur-md">
            <Sparkles className="w-3.5 h-3.5 text-[#C9A227]" />
            <span>Ecossistema Completo iGreen</span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold text-white tracking-tight mb-4">
            Soluções Inteligentes de <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#EED484] to-[#C9A227]">Economia e Renda</span>
          </h2>

          <p className="text-slate-300 text-base sm:text-lg font-light">
            Conheça todos os serviços prestados pelo Licenciado Oficial <strong className="text-white font-medium">Carlos Lenz</strong> com atendimento exclusivo pelo WhatsApp.
          </p>
        </div>

        {/* Product Navigation Pills */}
        <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3 mb-12">
          
          <button
            onClick={() => setActiveTab('energia')}
            className={`flex items-center gap-2 px-5 py-3 rounded-2xl text-xs sm:text-sm font-semibold transition-all duration-300 ${
              activeTab === 'energia'
                ? 'cta-button text-slate-950 shadow-xl scale-105 font-bold'
                : 'glass-panel text-white/80 hover:text-white hover:bg-white/10 border border-white/10'
            }`}
          >
            <Zap className="w-4 h-4" />
            <span>Energia por Assinatura</span>
          </button>

          <button
            onClick={() => setActiveTab('telecom')}
            className={`flex items-center gap-2 px-5 py-3 rounded-2xl text-xs sm:text-sm font-semibold transition-all duration-300 ${
              activeTab === 'telecom'
                ? 'cta-button text-slate-950 shadow-xl scale-105 font-bold'
                : 'glass-panel text-white/80 hover:text-white hover:bg-white/10 border border-white/10'
            }`}
          >
            <Smartphone className="w-4 h-4" />
            <span>iGreen Telecom 5G</span>
          </button>

          <button
            onClick={() => setActiveTab('seguros')}
            className={`flex items-center gap-2 px-5 py-3 rounded-2xl text-xs sm:text-sm font-semibold transition-all duration-300 ${
              activeTab === 'seguros'
                ? 'cta-button text-slate-950 shadow-xl scale-105 font-bold'
                : 'glass-panel text-white/80 hover:text-white hover:bg-white/10 border border-white/10'
            }`}
          >
            <Shield className="w-4 h-4" />
            <span>Seguros BP Sem Burocracia</span>
          </button>

          <button
            onClick={() => setActiveTab('mercado-livre')}
            className={`flex items-center gap-2 px-5 py-3 rounded-2xl text-xs sm:text-sm font-semibold transition-all duration-300 ${
              activeTab === 'mercado-livre'
                ? 'cta-button text-slate-950 shadow-xl scale-105 font-bold'
                : 'glass-panel text-white/80 hover:text-white hover:bg-white/10 border border-white/10'
            }`}
          >
            <Briefcase className="w-4 h-4" />
            <span>Mercado Livre & Placas</span>
          </button>

          <button
            onClick={() => setActiveTab('licenciado')}
            className={`flex items-center gap-2 px-5 py-3 rounded-2xl text-xs sm:text-sm font-semibold transition-all duration-300 ${
              activeTab === 'licenciado'
                ? 'cta-button text-slate-950 shadow-xl scale-105 font-bold'
                : 'glass-panel text-white/80 hover:text-white hover:bg-white/10 border border-white/10'
            }`}
          >
            <Users className="w-4 h-4" />
            <span>Seja um Licenciado</span>
          </button>

        </div>

        {/* TAB 1: ENERGIA POR ASSINATURA (CONEXÃO GREEN) */}
        {activeTab === 'energia' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center animate-fadeIn">
            
            {/* Left Content Card */}
            <div className="lg:col-span-7 glass-panel p-8 sm:p-10 rounded-3xl border border-[#C9A227]/40 bg-[#041c13]/90 shadow-2xl">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 text-xs font-bold uppercase tracking-wider mb-4">
                <Percent className="w-3.5 h-3.5" />
                <span>Até 30% de Desconto Garantido</span>
              </div>

              <h3 className="text-2xl sm:text-3xl font-serif font-bold text-white mb-4">
                Conexão Green: Reduza sua Conta de Luz <span className="text-[#EED484]">Sem Instalar Placas</span>
              </h3>

              <p className="text-slate-300 text-sm sm:text-base leading-relaxed mb-6 font-light">
                Com a <strong>Geração Compartilhada de Energia</strong> amparada pela <strong>Lei Federal 14.300</strong>, a energia solar limpa produzida em fazendas parceiras é injetada na rede da sua concessionária, gerando créditos automáticos de desconto na sua fatura mensal.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 mb-8">
                <div className="flex items-start gap-2.5 p-3 rounded-xl bg-white/5 border border-white/10">
                  <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                  <div className="text-xs">
                    <strong className="text-white block font-semibold">Sem Investimento Inicial</strong>
                    <span className="text-slate-300">Você não gasta 1 centavo para começar.</span>
                  </div>
                </div>

                <div className="flex items-start gap-2.5 p-3 rounded-xl bg-white/5 border border-white/10">
                  <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                  <div className="text-xs">
                    <strong className="text-white block font-semibold">Sem Placas e Sem Obras</strong>
                    <span className="text-slate-300">Zero furos ou modificações no seu imóvel.</span>
                  </div>
                </div>

                <div className="flex items-start gap-2.5 p-3 rounded-xl bg-white/5 border border-white/10">
                  <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                  <div className="text-xs">
                    <strong className="text-white block font-semibold">Sem Fidelidade Forçada</strong>
                    <span className="text-slate-300">Liberdade total para cancelar quando quiser.</span>
                  </div>
                </div>

                <div className="flex items-start gap-2.5 p-3 rounded-xl bg-white/5 border border-white/10">
                  <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                  <div className="text-xs">
                    <strong className="text-white block font-semibold">Processo 100% Digital</strong>
                    <span className="text-slate-300">Ativação rápida pelo WhatsApp em 3 minutos.</span>
                  </div>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row items-center gap-4">
                <a
                  href={getWhatsAppLink("Olá Carlos! Gostaria de garantir o desconto de energia por assinatura na minha conta de luz.")}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl cta-button text-slate-950 font-bold text-xs uppercase tracking-wider shadow-xl hover:scale-105 transition-all"
                >
                  <MessageCircle className="w-5 h-5 fill-current" />
                  <span>Garantir Meu Desconto Agora</span>
                </a>

                <span className="text-xs text-white/60 text-center sm:text-left">
                  ⚡ Análise gratuita e personalizada pelo WhatsApp
                </span>
              </div>
            </div>

            {/* Right Flyer Card */}
            <div className="lg:col-span-5 flex flex-col items-center">
              <div className="relative rounded-3xl overflow-hidden glass-panel border border-[#C9A227]/40 p-2 shadow-2xl bg-[#041c13] max-w-sm w-full">
                <img
                  src={IMAGES.heroCarlos}
                  alt="Conexão Green - Desconto na Conta de Energia"
                  className="w-full h-auto rounded-2xl object-cover"
                  loading="lazy"
                  decoding="async"
                />
                <div className="p-4 text-center">
                  <p className="text-xs font-serif font-bold text-white mb-1">Amparado pela Lei Federal nº 14.300</p>
                  <p className="text-[11px] text-[#EED484]">Mais economia para você, mais sustentabilidade para o planeta.</p>
                </div>
              </div>
            </div>

          </div>
        )}

        {/* TAB 2: IGREEN TELECOM (PLANOS 5G) */}
        {activeTab === 'telecom' && (
          <div className="animate-fadeIn">
            
            {/* Header info for Telecom */}
            <div className="glass-panel p-6 sm:p-8 rounded-3xl border border-[#C9A227]/40 bg-[#041c13]/90 mb-10 text-center max-w-4xl mx-auto">
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 text-xs font-bold uppercase tracking-wider mb-3">
                <Wifi className="w-3.5 h-3.5" />
                <span>5G Ultra Veloz • Internet que Acumula</span>
              </div>

              <h3 className="text-2xl sm:text-3xl font-serif font-bold text-white mb-3">
                Conheça os Planos <span className="text-[#EED484]">iGreen Telecom 5G</span>
              </h3>

              <p className="text-slate-300 text-sm leading-relaxed max-w-2xl mx-auto font-light">
                Ligações <strong>ILIMITADAS</strong> + WhatsApp <strong>ILIMITADO</strong> + Internet <strong>ACUMULADA</strong> (o que não usou acumula pro próximo mês) + iGreen Club <strong>GRÁTIS</strong> com cashback e descontos!
              </p>
            </div>

            {/* Plans Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-4 mb-10">
              {TELECOM_PLANS.map((plan) => (
                <div
                  key={plan.id}
                  className={`glass-panel p-5 rounded-2xl border flex flex-col justify-between transition-all duration-300 hover:scale-102 ${
                    plan.isPopular
                      ? 'border-[#C9A227] bg-[#0A3D2A] shadow-xl shadow-[#C9A227]/20 relative'
                      : 'border-white/10 bg-[#041c13]/80'
                  }`}
                >
                  <div>
                    {plan.badge && (
                      <div className={`text-[10px] uppercase tracking-wider font-bold text-center py-1 px-2.5 rounded-full mb-3 ${
                        plan.isPopular
                          ? 'bg-[#C9A227] text-slate-950'
                          : 'bg-white/10 text-[#EED484]'
                      }`}>
                        {plan.badge}
                      </div>
                    )}

                    <h4 className="text-base font-bold text-white text-center mb-1">{plan.name}</h4>
                    
                    <div className="text-center my-3 pb-3 border-b border-white/10">
                      <span className="text-3xl font-serif font-black text-transparent bg-clip-text bg-gradient-to-r from-[#EED484] to-[#C9A227] block">
                        {plan.totalGb}
                      </span>
                      <span className="text-[11px] text-emerald-400 font-semibold block">
                        {plan.portabilityBonusGb}
                      </span>
                    </div>

                    <div className="text-center mb-4">
                      <span className="text-[11px] text-slate-400">A partir de</span>
                      <div className="flex items-baseline justify-center gap-1">
                        <span className="text-xs text-white/80 font-bold">R$</span>
                        <span className="text-2xl font-bold text-white font-serif">{plan.priceWithPortability}</span>
                        <span className="text-xs text-slate-400">/mês</span>
                      </div>
                      <span className="text-[10px] text-slate-400 block mt-0.5">
                        Sem portabilidade: R$ {plan.priceWithoutPortability}/mês
                      </span>
                    </div>

                    <ul className="space-y-2 text-[11px] text-slate-300 mb-5">
                      {plan.features.map((feat, i) => (
                        <li key={i} className="flex items-start gap-1.5">
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <a
                    href={getWhatsAppLink(`Olá Carlos! Gostaria de contratar o ${plan.name} (${plan.totalGb}) da iGreen Telecom por R$ ${plan.priceWithPortability}/mês.`)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`w-full py-2.5 px-3 rounded-xl text-center font-bold text-xs uppercase tracking-wider transition-all flex items-center justify-center gap-1.5 ${
                      plan.isPopular
                        ? 'cta-button text-slate-950 shadow-md'
                        : 'bg-white/10 hover:bg-white/20 text-white'
                    }`}
                  >
                    <span>Pedir Chip / eSIM</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </a>
                </div>
              ))}
            </div>

            <div className="text-center">
              <a
                href={getWhatsAppLink("Olá Carlos! Gostaria de tirar dúvidas sobre a cobertura e portabilidade da iGreen Telecom.")}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-8 py-3.5 rounded-xl cta-button text-slate-950 font-bold text-xs uppercase tracking-wider shadow-lg hover:scale-105 transition-all"
              >
                <MessageCircle className="w-4 h-4 fill-current" />
                <span>Falar com Carlos sobre os Planos de Celular</span>
              </a>
            </div>

          </div>
        )}

        {/* TAB 3: SEGUROS BP & IGREEN */}
        {activeTab === 'seguros' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center animate-fadeIn">
            
            {/* Left Info Card */}
            <div className="lg:col-span-7 glass-panel p-8 sm:p-10 rounded-3xl border border-[#C9A227]/40 bg-[#041c13]/90 shadow-2xl">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#C9A227]/20 text-[#EED484] border border-[#C9A227]/40 text-xs font-bold uppercase tracking-wider mb-4">
                <ShieldCheck className="w-3.5 h-3.5" />
                <span>BP Seguradora + iGreen Seguros</span>
              </div>

              <h3 className="text-2xl sm:text-3xl font-serif font-bold text-white mb-4">
                Seguro Sem Burocracia: <span className="text-[#EED484]">Proteção Completa para Carros e Motos</span>
              </h3>

              <p className="text-slate-300 text-sm sm:text-base leading-relaxed mb-6 font-light">
                Planos pensados para quem valoriza praticidade, agilidade e liberdade na contratação. Proteja seu veículo com assistência 24h e a solidez de uma seguradora registrada na <strong>SUSEP (Código 01546)</strong> com reputação máxima <strong>RA1000 no ReclameAQUI</strong>.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 mb-8">
                {INSURANCE_FEATURES.map((feature, i) => (
                  <div key={i} className="flex items-start gap-2.5 p-3 rounded-xl bg-white/5 border border-white/10">
                    <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                    <div>
                      <strong className="text-xs font-bold text-white block">{feature.title}</strong>
                      <span className="text-[11px] text-slate-300">{feature.description}</span>
                    </div>
                  </div>
                ))}
              </div>

              <div className="flex flex-col sm:flex-row items-center gap-4">
                <a
                  href={getWhatsAppLink("Olá Carlos! Gostaria de fazer uma cotação rápida de seguro veicular sem burocracia.")}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl cta-button text-slate-950 font-bold text-xs uppercase tracking-wider shadow-xl hover:scale-105 transition-all"
                >
                  <MessageCircle className="w-5 h-5 fill-current" />
                  <span>Fazer Cotação no WhatsApp</span>
                </a>

                <span className="text-xs text-white/60 text-center sm:text-left">
                  🔒 Cotação rápida e sem compromisso
                </span>
              </div>
            </div>

            {/* Right Trust Banner */}
            <div className="lg:col-span-5 flex flex-col items-center">
              <div className="relative rounded-3xl overflow-hidden glass-panel border border-[#C9A227]/40 p-4 shadow-2xl bg-[#041c13] max-w-sm w-full text-center">
                <div className="w-16 h-16 rounded-2xl bg-emerald-500/20 border border-emerald-400/40 flex items-center justify-center text-emerald-400 mx-auto mb-4">
                  <Shield className="w-8 h-8" />
                </div>
                
                <h4 className="text-lg font-serif font-bold text-white mb-2">BP Seguradora</h4>
                <p className="text-xs text-emerald-400 font-semibold mb-4">Registrada na SUSEP • Código 01546</p>
                
                <div className="p-3.5 rounded-2xl bg-white/5 border border-white/10 mb-4 text-xs text-slate-200">
                  <p className="font-bold text-[#EED484] mb-1">Selo RA1000 ReclameAQUI</p>
                  <p className="text-[11px] text-slate-300">Excelência comprovada em agilidade e suporte ao cliente.</p>
                </div>

                <div className="flex items-center justify-center gap-2 text-xs text-slate-400">
                  <span>🚗 Carros</span>
                  <span>•</span>
                  <span>🏍️ Motos</span>
                  <span>•</span>
                  <span>🚚 Utilitários</span>
                </div>
              </div>
            </div>

          </div>
        )}

        {/* TAB 4: MERCADO LIVRE DE ENERGIA & PLACAS */}
        {activeTab === 'mercado-livre' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center animate-fadeIn">
            
            <div className="lg:col-span-7 glass-panel p-8 sm:p-10 rounded-3xl border border-[#C9A227]/40 bg-[#041c13]/90 shadow-2xl">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 text-xs font-bold uppercase tracking-wider mb-4">
                <Briefcase className="w-3.5 h-3.5" />
                <span>Empresas de Alta Demanda & Agro</span>
              </div>

              <h3 className="text-2xl sm:text-3xl font-serif font-bold text-white mb-4">
                Mercado Livre de Energia & <span className="text-[#EED484]">Projetos Fotovoltaicos</span>
              </h3>

              <p className="text-slate-300 text-sm sm:text-base leading-relaxed mb-6 font-light">
                Para indústrias, cooperativas, supermercados e médios/grandes consumidores, a migração para o Mercado Livre de Energia pode gerar <strong>até 40% de redução</strong> nos custos de eletricidade com contratos sob medida e previsibilidade orçamentária.
              </p>

              <div className="space-y-3 mb-8 text-xs sm:text-sm text-slate-300">
                <div className="flex items-start gap-2.5 p-3 rounded-xl bg-white/5 border border-white/10">
                  <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                  <div>
                    <strong className="text-white font-semibold">Migração Sem Complicação:</strong>
                    <span className="text-slate-300 block">Assessoria técnica e regulatória completa conduzida por especialistas.</span>
                  </div>
                </div>

                <div className="flex items-start gap-2.5 p-3 rounded-xl bg-white/5 border border-white/10">
                  <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                  <div>
                    <strong className="text-white font-semibold">Projetos de Placas Solares (Engenharia Dedicada):</strong>
                    <span className="text-slate-300 block">Dimensionamento, homologação e instalação física para clientes que optam por usina própria.</span>
                  </div>
                </div>
              </div>

              <a
                href={getWhatsAppLink("Olá Carlos! Tenho uma empresa/indústria e quero uma consultoria sobre Mercado Livre de Energia e Projetos Solares.")}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl cta-button text-slate-950 font-bold text-xs uppercase tracking-wider shadow-xl hover:scale-105 transition-all"
              >
                <MessageCircle className="w-5 h-5 fill-current" />
                <span>Solicitar Consultoria Corporativa</span>
              </a>
            </div>

            <div className="lg:col-span-5 flex flex-col items-center">
              <div className="glass-panel p-6 rounded-3xl border border-white/10 bg-[#062419] max-w-sm w-full text-center">
                <div className="w-14 h-14 rounded-2xl bg-[#C9A227]/20 border border-[#C9A227] flex items-center justify-center text-[#EED484] mx-auto mb-4">
                  <TrendingUp className="w-7 h-7" />
                </div>
                <h4 className="text-lg font-serif font-bold text-white mb-2">Redução Drástica de Custos Fixos</h4>
                <p className="text-xs text-slate-300 leading-relaxed">
                  Aumente a margem de lucro e a competitividade do seu negócio com energia inteligente e sustentável.
                </p>
              </div>
            </div>

          </div>
        )}

        {/* TAB 5: SEJA UM LICENCIADO IGREEN ENERGY */}
        {activeTab === 'licenciado' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center animate-fadeIn">
            
            <div className="lg:col-span-7 glass-panel p-8 sm:p-10 rounded-3xl border border-[#C9A227]/40 bg-[#041c13]/90 shadow-2xl">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#C9A227]/20 text-[#EED484] border border-[#C9A227]/40 text-xs font-bold uppercase tracking-wider mb-4">
                <Users className="w-3.5 h-3.5" />
                <span>Oportunidade de Negócios & Renda</span>
              </div>

              <h3 className="text-2xl sm:text-3xl font-serif font-bold text-white mb-4">
                Seja um Licenciado iGreen: <span className="text-[#EED484]">Construa Sua Liberdade Financeira</span>
              </h3>

              <p className="text-slate-300 text-sm sm:text-base leading-relaxed mb-6 font-light">
                Transforme sua ambição em um negócio de sucesso no setor que mais cresce no Brasil. Torne-se um <strong>Licenciado iGreen Energy</strong>, receba comissões recorrentes sobre contas de luz e conte com a mentoria direta do <strong className="text-white">Carlos Lenz</strong>.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 mb-8">
                {LICENSEE_PERKS.map((perk, i) => (
                  <div key={i} className="p-3.5 rounded-xl bg-white/5 border border-white/10">
                    <strong className="text-xs font-bold text-white block mb-1">{perk.title}</strong>
                    <span className="text-[11px] text-slate-300">{perk.description}</span>
                  </div>
                ))}
              </div>

              <div className="flex flex-col sm:flex-row items-center gap-4">
                <a
                  href={getWhatsAppLink("Olá Carlos! Quero saber mais sobre como me tornar um Licenciado iGreen Energy e fazer parte da sua equipe.")}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl cta-button text-slate-950 font-bold text-xs uppercase tracking-wider shadow-xl hover:scale-105 transition-all"
                >
                  <MessageCircle className="w-5 h-5 fill-current" />
                  <span>Quero Ser um Licenciado iGreen</span>
                </a>

                <span className="text-xs text-white/60 text-center sm:text-left">
                  🚀 Faça parte de algo grande com mentoria e suporte
                </span>
              </div>
            </div>

            <div className="lg:col-span-5 flex flex-col items-center">
              <div className="glass-panel p-6 rounded-3xl border border-[#C9A227]/40 bg-[#041c13] max-w-sm w-full text-center">
                <div className="w-16 h-16 rounded-full overflow-hidden border-2 border-[#C9A227] mx-auto mb-3">
                  <img
                    src={IMAGES.heroCarlos}
                    alt="Carlos Lenz"
                    className="w-full h-full object-cover"
                    loading="lazy"
                    decoding="async"
                  />
                </div>
                <h4 className="text-base font-serif font-bold text-white">{SELLER_DATA.name}</h4>
                <p className="text-xs text-[#EED484] mb-3">Licenciado Oficial & Mentor iGreen</p>
                <p className="text-xs text-slate-300 leading-relaxed">
                  "Eu te ensino todo o passo a passo para você construir uma carteira sólida de clientes e faturar de forma recorrente todos os meses."
                </p>
              </div>
            </div>

          </div>
        )}

      </div>
    </section>
  );
};
