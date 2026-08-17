import React from 'react';
import { IMAGES } from '../data/content';
import { getWhatsAppLink, SELLER_DATA } from '../types';
import { 
  MessageCircle, 
  Calculator, 
  ShieldCheck, 
  Zap, 
  Sparkles, 
  CheckCircle2, 
  TrendingDown, 
  Award,
  ArrowRight
} from 'lucide-react';

export const Hero: React.FC = () => {
  return (
    <section id="inicio" className="relative pt-6 pb-16 md:pt-12 md:pb-24 overflow-hidden bg-sophisticated-dark">
      {/* Ambient background glows */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-96 bg-gradient-to-b from-[#00C853]/15 via-[#0A3D2A]/30 to-transparent blur-3xl pointer-events-none -z-10" />
      <div className="absolute top-1/4 right-0 w-96 h-96 bg-[#C9A227]/10 rounded-full blur-3xl pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          
          {/* Left Column: Headlines & High-Impact CTAs */}
          <div className="lg:col-span-7 flex flex-col items-start text-left">
            
            {/* Licensee Gold/Emerald Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass-panel mb-6 border border-[#C9A227]/40 shadow-lg shadow-black/40">
              <Award className="w-4 h-4 text-[#C9A227]" />
              <span className="text-xs uppercase tracking-[0.3em] font-semibold text-[#C9A227]">
                Licenciado Oficial iGreen • <span className="text-[#00E676]">{SELLER_DATA.name}</span>
              </span>
              <span className="flex h-2 w-2 relative ml-1">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#00C853] opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-[#00C853]"></span>
              </span>
            </div>

            {/* Main Headline with Serif Typography from Design */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-serif font-bold leading-[1.05] tracking-tight text-white mb-6">
              Economize até <span className="text-white underline decoration-[#C9A227] underline-offset-8">30%</span> na sua conta de luz.
            </h1>

            {/* Subheadline with Carlos Personal Authority */}
            <p className="text-lg sm:text-xl text-white/70 font-light leading-relaxed mb-8 max-w-2xl">
              Sem investimento, sem obras e 100% digital. Eu, <strong className="text-white font-medium">{SELLER_DATA.fullName}</strong>, te ajudo a reduzir sua fatura de forma legal, sustentável e sem burocracia.
            </p>

            {/* 3 Metrics Cards from Design */}
            <div className="grid grid-cols-3 gap-3 sm:gap-4 w-full max-w-lg mb-8">
              <div className="glass-panel p-4 rounded-xl text-center border border-[#C9A227]/20">
                <p className="text-3xl font-serif font-bold text-[#00C853]">15%</p>
                <p className="text-[10px] uppercase tracking-widest text-white/50 mt-1">Residencial</p>
              </div>
              <div className="glass-panel p-4 rounded-xl text-center border border-[#C9A227]/20">
                <p className="text-3xl font-serif font-bold text-[#00C853]">20%</p>
                <p className="text-[10px] uppercase tracking-widest text-white/50 mt-1">Comercial</p>
              </div>
              <div className="glass-panel p-4 rounded-xl text-center border border-[#C9A227]/20">
                <p className="text-3xl font-serif font-bold text-[#00C853]">30%</p>
                <p className="text-[10px] uppercase tracking-widest text-white/50 mt-1">Industrial / Agro</p>
              </div>
            </div>

            {/* Key Trust Checkmarks */}
            <div className="space-y-3 w-full mb-8">
              <div className="flex items-center gap-3">
                <div className="w-6 h-6 flex items-center justify-center rounded-full bg-[#00C853]/20 shrink-0">
                  <CheckCircle2 className="w-4 h-4 text-[#00C853]" />
                </div>
                <span className="text-sm font-medium text-white/90">Adesão 100% Gratuita e Digital</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-6 h-6 flex items-center justify-center rounded-full bg-[#00C853]/20 shrink-0">
                  <CheckCircle2 className="w-4 h-4 text-[#00C853]" />
                </div>
                <span className="text-sm font-medium text-white/90">Sem obras, placas ou alterações no relógio</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-6 h-6 flex items-center justify-center rounded-full bg-[#00C853]/20 shrink-0">
                  <CheckCircle2 className="w-4 h-4 text-[#00C853]" />
                </div>
                <span className="text-sm font-medium text-white/90">Energia de fontes 100% limpas (Lei Federal 14.300)</span>
              </div>
            </div>

            {/* Action Buttons: WhatsApp Primary & Simulator Secondary */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 w-full sm:w-auto">
              <a
                id="hero-cta-whatsapp"
                href={getWhatsAppLink("Olá Carlos! Vi seu site e quero economizar agora na minha conta de luz.")}
                target="_blank"
                rel="noopener noreferrer"
                className="cta-button py-4 px-8 rounded-2xl flex items-center justify-center gap-3 text-base sm:text-lg font-bold uppercase tracking-tight"
              >
                <MessageCircle className="w-5 h-5 fill-current" />
                <span>Quero Economizar Agora</span>
                <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
              </a>

              <a
                id="hero-cta-simulador"
                href="#simulador"
                className="inline-flex items-center justify-center gap-2.5 px-6 py-4 rounded-2xl bg-white/5 hover:bg-white/10 text-[#C9A227] hover:text-[#EED484] border border-[#C9A227]/40 font-semibold text-sm uppercase tracking-wider transition-all duration-300 hover:border-[#C9A227]"
              >
                <Calculator className="w-4 h-4" />
                <span>Simular Minha Economia</span>
              </a>
            </div>

            {/* Micro proof line */}
            <div className="flex items-center gap-3 mt-6 text-xs text-white/50">
              <div className="flex -space-x-1.5 overflow-hidden">
                <div className="inline-block h-6 w-6 rounded-full ring-2 ring-[#0A3D2A] bg-emerald-700 text-white text-[10px] font-bold flex items-center justify-center">CL</div>
                <div className="inline-block h-6 w-6 rounded-full ring-2 ring-[#0A3D2A] bg-[#C9A227] text-black text-[10px] font-bold flex items-center justify-center">IG</div>
                <div className="inline-block h-6 w-6 rounded-full ring-2 ring-[#0A3D2A] bg-emerald-500 text-black text-[10px] font-bold flex items-center justify-center">⚡</div>
              </div>
              <span>
                Mais de <strong className="text-white/80 font-medium">centenas de faturas analisadas</strong> com economia aprovada.
              </span>
            </div>

          </div>

          {/* Right Column: Carlos Lenz Featured Photo with Sophisticated Vignette & Badges */}
          <div className="lg:col-span-5 relative flex justify-center">
            
            {/* Glowing Backdrop */}
            <div className="absolute -inset-2 bg-gradient-to-tr from-[#00C853]/25 via-[#C9A227]/20 to-[#0A3D2A]/40 rounded-3xl blur-2xl opacity-75"></div>

            <div className="relative w-full max-w-md rounded-3xl overflow-hidden glass-panel p-2 border border-[#C9A227]/30 shadow-2xl shadow-black/80">
              
              {/* Image Container */}
              <div className="relative rounded-2xl overflow-hidden aspect-[4/5] bg-[#041c13]">
                <img
                  src={IMAGES.heroAndAbout}
                  alt="Carlos Lenz - Licenciado Oficial iGreen Energy te ajuda a economizar na conta de luz"
                  className="w-full h-full object-cover object-center filter brightness-95"
                  loading="eager"
                  decoding="async"
                  fetchPriority="high"
                />

                {/* Gradient vignette from Design */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#041c13] via-transparent to-transparent opacity-90" />

                {/* Floating Bottom Card on Image with Serif Elegance */}
                <div className="absolute bottom-3 left-3 right-3 p-4 rounded-xl glass-panel bg-[#0A3D2A]/90 backdrop-blur-md border border-[#C9A227]/30 shadow-xl">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-[10px] uppercase tracking-[0.4em] font-semibold text-[#C9A227] mb-1">Licenciado Oficial</p>
                      <h2 className="text-xl font-serif font-bold text-white leading-none">
                        Carlos <span className="italic text-white/90">Antônio Lenz</span>
                      </h2>
                    </div>
                    <a
                      href={getWhatsAppLink("Olá Carlos! Vi sua foto no site e quero economizar na minha fatura de luz.")}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-3 rounded-full cta-button text-slate-950 hover:scale-110 shadow-lg transition-transform"
                      title="Chamar Carlos no WhatsApp"
                    >
                      <MessageCircle className="w-5 h-5 fill-current" />
                    </a>
                  </div>
                </div>

                {/* Floating Top-Right Discount Badge */}
                <div className="absolute top-3 right-3 px-3 py-1.5 rounded-full gold-gradient text-slate-950 font-black text-xs uppercase tracking-wider shadow-lg flex items-center gap-1">
                  <Zap className="w-3.5 h-3.5 fill-current text-slate-950" />
                  <span>Até 30% OFF</span>
                </div>

                {/* Floating Top-Left Status Badge */}
                <div className="absolute top-3 left-3 px-3 py-1 rounded-full glass-panel bg-[#041c13]/85 text-[11px] text-[#00E676] font-semibold flex items-center gap-1.5 border border-[#00C853]/30">
                  <span className="w-2 h-2 rounded-full bg-[#00C853] animate-pulse"></span>
                  <span>Online no WhatsApp</span>
                </div>

              </div>

            </div>

          </div>

        </div>
      </div>
    </section>
  );
};
