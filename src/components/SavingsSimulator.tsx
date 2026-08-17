import React, { useState } from 'react';
import { CATEGORIES_DATA } from '../data/content';
import { CustomerCategory, getWhatsAppLink, SELLER_DATA } from '../types';
import confetti from 'canvas-confetti';
import { 
  Calculator, 
  TrendingDown, 
  Sparkles, 
  MessageCircle, 
  Home, 
  Store, 
  Building2, 
  CheckCircle2, 
  ArrowRight,
  ShieldCheck
} from 'lucide-react';

export const SavingsSimulator: React.FC = () => {
  const [category, setCategory] = useState<CustomerCategory>('residencia');
  const [billValue, setBillValue] = useState<number>(450);

  const currentCategoryData = CATEGORIES_DATA[category];
  const discountRate = currentCategoryData.discountRate;

  // Calculations
  const monthlySavings = Math.round(billValue * discountRate);
  const annualSavings = monthlySavings * 12;
  const fiveYearsSavings = annualSavings * 5;
  const newBillEstimate = billValue - monthlySavings;

  const triggerCelebration = () => {
    try {
      confetti({
        particleCount: 80,
        spread: 70,
        origin: { y: 0.7 },
        colors: ['#00C853', '#DFB135', '#FFF0B8', '#76FF03']
      });
    } catch {
      // safe fallback
    }
  };

  const handleCategoryChange = (cat: CustomerCategory) => {
    setCategory(cat);
    setBillValue(CATEGORIES_DATA[cat].averageBillExample);
  };

  const formattedWhatsappMessage = `Olá Carlos! Simulei minha conta no seu site:
- Tipo: ${currentCategoryData.title} (${currentCategoryData.maxDiscountLabel} de desconto)
- Valor atual da conta: R$ ${billValue.toLocaleString('pt-BR')}
- Economia estimada: R$ ${monthlySavings.toLocaleString('pt-BR')}/mês (R$ ${annualSavings.toLocaleString('pt-BR')}/ano)
Quero ativar meu desconto na conta de luz agora!`;

  return (
    <section id="simulador" className="relative py-16 md:py-24 bg-gradient-to-b from-[#0A3D2A] via-[#041c13] to-[#0A3D2A] border-y border-[#C9A227]/20">
      
      {/* Decorative radial glows */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-4xl h-96 bg-[#00C853]/10 blur-3xl pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header with Serif Typography */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass-panel text-xs uppercase tracking-[0.3em] font-semibold text-[#C9A227] mb-4 border border-[#C9A227]/30">
            <Calculator className="w-3.5 h-3.5" />
            <span>Simulador de Economia</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif font-bold text-white tracking-tight leading-tight">
            Descubra quanto você vai <span className="underline decoration-[#C9A227] underline-offset-8">guardar no bolso</span>
          </h2>
          <p className="text-white/70 text-base sm:text-lg font-light mt-4">
            Selecione o seu perfil, ajuste o valor médio da sua fatura e veja a economia real calculada.
          </p>
        </div>

        {/* Simulator Main Card */}
        <div className="max-w-4xl mx-auto glass-panel rounded-3xl border border-[#C9A227]/30 p-6 sm:p-8 md:p-10 shadow-2xl shadow-black/80 relative backdrop-blur-xl">
          
          {/* Top category tabs */}
          <div className="grid grid-cols-3 gap-2 sm:gap-4 mb-8">
            <button
              onClick={() => handleCategoryChange('residencia')}
              className={`flex flex-col sm:flex-row items-center justify-center gap-2 p-3.5 sm:p-4 rounded-2xl border transition-all text-center sm:text-left ${
                category === 'residencia'
                  ? 'glass-panel bg-[#0A3D2A] border-[#C9A227] text-white shadow-lg shadow-black/60'
                  : 'bg-white/5 border-white/10 text-white/60 hover:text-white hover:bg-white/10'
              }`}
            >
              <Home className={`w-5 h-5 ${category === 'residencia' ? 'text-[#00C853]' : 'text-white/40'}`} />
              <div>
                <p className="text-xs sm:text-sm font-bold leading-tight uppercase tracking-wider">Residência</p>
                <span className="text-[10px] sm:text-xs text-[#C9A227] font-semibold">Até 15% OFF</span>
              </div>
            </button>

            <button
              onClick={() => handleCategoryChange('comercio')}
              className={`flex flex-col sm:flex-row items-center justify-center gap-2 p-3.5 sm:p-4 rounded-2xl border transition-all text-center sm:text-left ${
                category === 'comercio'
                  ? 'glass-panel bg-[#0A3D2A] border-[#C9A227] text-white shadow-lg shadow-black/60'
                  : 'bg-white/5 border-white/10 text-white/60 hover:text-white hover:bg-white/10'
              }`}
            >
              <Store className={`w-5 h-5 ${category === 'comercio' ? 'text-[#00C853]' : 'text-white/40'}`} />
              <div>
                <p className="text-xs sm:text-sm font-bold leading-tight uppercase tracking-wider">Comércio</p>
                <span className="text-[10px] sm:text-xs text-[#C9A227] font-semibold">Até 20% OFF</span>
              </div>
            </button>

            <button
              onClick={() => handleCategoryChange('empresa')}
              className={`flex flex-col sm:flex-row items-center justify-center gap-2 p-3.5 sm:p-4 rounded-2xl border transition-all text-center sm:text-left ${
                category === 'empresa'
                  ? 'glass-panel bg-[#0A3D2A] border-[#C9A227] text-white shadow-lg shadow-black/60'
                  : 'bg-white/5 border-white/10 text-white/60 hover:text-white hover:bg-white/10'
              }`}
            >
              <Building2 className={`w-5 h-5 ${category === 'empresa' ? 'text-[#00C853]' : 'text-white/40'}`} />
              <div>
                <p className="text-xs sm:text-sm font-bold leading-tight uppercase tracking-wider">Empresa / Agro</p>
                <span className="text-[10px] sm:text-xs text-[#C9A227] font-semibold">Até 30% OFF</span>
              </div>
            </button>
          </div>

          {/* Slider & Input Section */}
          <div className="mb-10 glass-panel bg-black/20 p-5 sm:p-6 rounded-2xl border border-white/10">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
              <div>
                <label htmlFor="bill-range" className="text-sm sm:text-base font-semibold text-white/90">
                  Quanto você paga em média na conta de luz?
                </label>
                <p className="text-xs text-white/50">Arraste a barra ou digite o valor médio mensal</p>
              </div>

              {/* Number display and edit */}
              <div className="flex items-center gap-2">
                <span className="text-lg font-bold text-[#C9A227]">R$</span>
                <input
                  type="number"
                  min="100"
                  max="100000"
                  step="50"
                  value={billValue}
                  onChange={(e) => setBillValue(Math.max(0, Number(e.target.value)))}
                  className="w-32 sm:w-36 bg-[#041c13] border border-[#C9A227]/40 rounded-xl px-3 py-1.5 text-xl font-serif font-bold text-white text-right focus:outline-none focus:ring-2 focus:ring-[#C9A227]"
                />
              </div>
            </div>

            {/* Slider */}
            <input
              id="bill-range"
              type="range"
              min="150"
              max={category === 'empresa' ? 30000 : category === 'comercio' ? 10000 : 2500}
              step="25"
              value={billValue}
              onChange={(e) => setBillValue(Number(e.target.value))}
              className="w-full h-2.5 bg-black/40 rounded-lg appearance-none cursor-pointer accent-[#00C853]"
            />

            <div className="flex justify-between text-[11px] text-white/40 mt-2 font-medium">
              <span>R$ 150</span>
              <span>{category === 'empresa' ? 'R$ 15.000' : category === 'comercio' ? 'R$ 5.000' : 'R$ 1.250'}</span>
              <span>{category === 'empresa' ? 'R$ 30.000+' : category === 'comercio' ? 'R$ 10.000+' : 'R$ 2.500+'}</span>
            </div>
          </div>

          {/* Results Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
            
            {/* Monthly Card */}
            <div className="glass-panel p-5 rounded-2xl border border-white/10 text-center relative overflow-hidden">
              <span className="text-xs uppercase tracking-[0.2em] font-semibold text-white/60">Economia Mensal</span>
              <div className="text-3xl font-serif font-bold text-[#00C853] mt-2 mb-1">
                R$ {monthlySavings.toLocaleString('pt-BR')}
              </div>
              <p className="text-[11px] text-white/50">
                Nova fatura: <strong className="text-white">R$ {newBillEstimate.toLocaleString('pt-BR')}</strong>
              </p>
            </div>

            {/* Annual Card (Highlighted Gold) */}
            <div className="glass-panel p-5 rounded-2xl border-2 border-[#C9A227] text-center relative overflow-hidden shadow-xl shadow-black/50 bg-[#0A3D2A]/80">
              <div className="absolute top-0 right-0 gold-gradient text-slate-950 text-[10px] font-black uppercase tracking-wider px-2.5 py-0.5 rounded-bl-lg">
                12 Meses
              </div>
              <span className="text-xs uppercase tracking-[0.2em] font-semibold text-[#C9A227]">Economia em 1 Ano</span>
              <div className="text-3xl font-serif font-bold text-[#EED484] mt-2 mb-1">
                R$ {annualSavings.toLocaleString('pt-BR')}
              </div>
              <p className="text-[11px] text-white/70">
                Dinheiro livre para investir ou usar como quiser
              </p>
            </div>

            {/* 5 Years Card */}
            <div className="glass-panel p-5 rounded-2xl border border-white/10 text-center relative overflow-hidden">
              <span className="text-xs uppercase tracking-[0.2em] font-semibold text-white/60">Economia em 5 Anos</span>
              <div className="text-3xl font-serif font-bold text-white mt-2 mb-1">
                R$ {fiveYearsSavings.toLocaleString('pt-BR')}
              </div>
              <p className="text-[11px] text-white/50">
                Sem gastar 1 centavo com placas solares
              </p>
            </div>

          </div>

          {/* CTA Action button with WhatsApp integration */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-4 border-t border-white/10">
            <div className="flex items-center gap-2.5 text-xs text-white/60 text-center sm:text-left">
              <ShieldCheck className="w-5 h-5 text-[#00C853] shrink-0" />
              <span>Simulação 100% gratuita. Atendimento direto com Carlos Lenz.</span>
            </div>

            <a
              id="simulator-whatsapp-submit"
              href={getWhatsAppLink(formattedWhatsappMessage)}
              target="_blank"
              rel="noopener noreferrer"
              onClick={triggerCelebration}
              className="w-full sm:w-auto cta-button py-4 px-8 rounded-2xl flex items-center justify-center gap-3 text-sm sm:text-base font-bold uppercase tracking-tight"
            >
              <MessageCircle className="w-5 h-5 fill-current" />
              <span>Garantir Economia no WhatsApp</span>
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </a>
          </div>

        </div>

      </div>
    </section>
  );
};
