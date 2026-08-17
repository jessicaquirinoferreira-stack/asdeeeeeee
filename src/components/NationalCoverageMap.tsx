import React, { useState } from 'react';
import { MapPin, Search, CheckCircle, Sparkles, MessageCircle, ArrowRight, ShieldCheck, Zap } from 'lucide-react';
import { COVERAGE_REGIONS, IMAGES } from '../data/content';
import { getWhatsAppLink } from '../types';

export const NationalCoverageMap: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedUf, setSelectedUf] = useState<string | null>(null);

  const filteredRegions = COVERAGE_REGIONS.filter(region => 
    region.stateName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    region.uf.toLowerCase().includes(searchTerm.toLowerCase()) ||
    region.distributors.some(d => d.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  const selectedRegionData = COVERAGE_REGIONS.find(r => r.uf === selectedUf);

  return (
    <section id="cobertura" className="py-20 bg-[#062419] relative overflow-hidden">
      {/* Background glow */}
      <div className="absolute top-1/3 left-10 w-96 h-96 bg-[#00C853]/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-96 h-96 bg-[#C9A227]/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-emerald-500/20 border border-emerald-500/30 text-emerald-400 text-xs font-semibold uppercase tracking-widest mb-4">
            <Zap className="w-3.5 h-3.5" />
            <span>Conexão Green em Todo o Brasil</span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold text-white tracking-tight mb-4">
            Concessionárias Atendidas com <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#EED484] to-[#C9A227]">Desconto Direto</span>
          </h2>

          <p className="text-slate-300 text-base sm:text-lg font-light leading-relaxed">
            Se a sua conta de luz é de qualquer uma das concessionárias abaixo, você tem direito imediato a créditos de energia limpa sem instalar placas e sem pagar nada para aderir.
          </p>
        </div>

        {/* Interactive Search & Filter Bar */}
        <div className="max-w-xl mx-auto mb-10">
          <div className="relative">
            <Search className="w-5 h-5 text-white/40 absolute left-4 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Busque pelo seu Estado ou Concessionária (ex: Energisa, CPFL, CEMIG, MS, SP)..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-12 pr-4 py-3.5 rounded-2xl glass-panel bg-white/5 border border-white/15 text-white placeholder:text-white/40 text-sm focus:outline-none focus:border-[#C9A227] transition-all shadow-lg"
            />
          </div>
        </div>

        {/* States & Distributors Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3.5 mb-12">
          {filteredRegions.map((region) => (
            <div
              key={region.uf}
              onClick={() => setSelectedUf(region.uf === selectedUf ? null : region.uf)}
              className={`p-4 rounded-2xl glass-panel border transition-all cursor-pointer flex flex-col justify-between ${
                selectedUf === region.uf
                  ? 'border-[#C9A227] bg-[#0A3D2A] shadow-lg shadow-[#C9A227]/20 scale-102'
                  : 'border-white/10 bg-[#041c13]/70 hover:bg-white/10 hover:border-white/20'
              }`}
            >
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-2">
                  <span className="w-8 h-8 rounded-xl bg-[#C9A227]/20 text-[#EED484] font-serif font-bold text-xs flex items-center justify-center border border-[#C9A227]/40">
                    {region.uf}
                  </span>
                  <strong className="text-sm font-semibold text-white">{region.stateName}</strong>
                </div>
                <span className="inline-flex items-center gap-1 text-[10px] text-emerald-400 font-bold uppercase tracking-wider bg-emerald-500/20 px-2 py-0.5 rounded-full">
                  <CheckCircle className="w-3 h-3" />
                  {region.status}
                </span>
              </div>

              <div className="mt-2 pt-2 border-t border-white/10 flex flex-wrap gap-1.5">
                {region.distributors.map((dist, i) => (
                  <span key={i} className="text-[11px] px-2 py-0.5 rounded-md bg-white/5 text-slate-300 font-medium">
                    {dist}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Live CTA Banner for the selected concessionária */}
        <div className="glass-panel p-6 sm:p-8 rounded-3xl border border-[#C9A227]/40 bg-[#041c13]/95 shadow-2xl flex flex-col md:flex-row items-center justify-between gap-6 max-w-4xl mx-auto text-center md:text-left">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-emerald-500/20 border border-emerald-400/40 flex items-center justify-center text-emerald-400 shrink-0">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <div>
              <h4 className="text-lg font-serif font-bold text-white">Sua concessionária está na lista?</h4>
              <p className="text-xs text-slate-300">
                Envie uma foto da sua conta de luz para o Carlos e comece a economizar no próximo ciclo.
              </p>
            </div>
          </div>

          <a
            href={getWhatsAppLink("Olá Carlos! Minha conta de luz é de uma das concessionárias atendidas e quero receber meu desconto.")}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-xl cta-button text-slate-950 font-bold text-xs uppercase tracking-wider shadow-lg hover:scale-105 transition-all shrink-0"
          >
            <MessageCircle className="w-4 h-4 fill-current" />
            <span>Consultar Minha Concessionária</span>
          </a>
        </div>

      </div>
    </section>
  );
};
