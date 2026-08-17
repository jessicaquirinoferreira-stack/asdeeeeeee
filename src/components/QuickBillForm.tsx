import React, { useState } from 'react';
import { getWhatsAppLink } from '../types';
import { Send, FileSearch, Sparkles, CheckCircle2, ShieldCheck } from 'lucide-react';
import confetti from 'canvas-confetti';

export const QuickBillForm: React.FC = () => {
  const [name, setName] = useState('');
  const [city, setCity] = useState('');
  const [distributor, setDistributor] = useState('Energisa');
  const [billValue, setBillValue] = useState('');
  const [clientType, setClientType] = useState('Residencial');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    try {
      confetti({
        particleCount: 60,
        spread: 60,
        origin: { y: 0.8 },
        colors: ['#00C853', '#C9A227', '#EED484']
      });
    } catch {
      // safe fallback
    }

    const message = `Olá Carlos! Gostaria de uma análise da minha conta de luz:
- Nome: ${name || 'Não informado'}
- Cidade/UF: ${city || 'Não informado'}
- Concessionária: ${distributor}
- Tipo: ${clientType}
- Valor aproximado da fatura: R$ ${billValue || 'A calcular'}

Pode me ajudar a calcular a economia exata?`;

    window.open(getWhatsAppLink(message), '_blank');
  };

  return (
    <section className="relative py-12 bg-[#0A3D2A] border-y border-[#C9A227]/20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="glass-panel p-6 sm:p-8 md:p-10 rounded-3xl border border-[#C9A227]/30 shadow-2xl backdrop-blur-xl relative overflow-hidden bg-[#0A3D2A]/90">
          
          <div className="text-center max-w-2xl mx-auto mb-8">
            <div className="inline-flex items-center gap-1.5 px-4 py-1 rounded-full glass-panel text-xs uppercase tracking-[0.3em] font-semibold text-[#C9A227] mb-3 border border-[#C9A227]/30">
              <FileSearch className="w-3.5 h-3.5 text-[#C9A227]" />
              <span>Análise Personalizada</span>
            </div>
            <h3 className="text-2xl sm:text-3xl font-serif font-bold text-white tracking-tight">
              Deseja uma <span className="underline decoration-[#C9A227] underline-offset-8">análise detalhada</span> da sua fatura?
            </h3>
            <p className="text-white/70 text-xs sm:text-sm mt-3 font-light">
              Preencha os campos abaixo para enviar diretamente para o WhatsApp do Carlos Lenz.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              
              {/* Name */}
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-white/80 mb-1.5">Seu Nome</label>
                <input
                  type="text"
                  placeholder="Ex: Roberto Silva"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full bg-[#041c13] border border-white/15 focus:border-[#C9A227] rounded-xl px-3.5 py-2.5 text-sm text-white placeholder:text-white/30 focus:outline-none focus:ring-1 focus:ring-[#C9A227]"
                  required
                />
              </div>

              {/* City / UF */}
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-white/80 mb-1.5">Sua Cidade / Estado</label>
                <input
                  type="text"
                  placeholder="Ex: Campo Grande - MS"
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  className="w-full bg-[#041c13] border border-white/15 focus:border-[#C9A227] rounded-xl px-3.5 py-2.5 text-sm text-white placeholder:text-white/30 focus:outline-none focus:ring-1 focus:ring-[#C9A227]"
                  required
                />
              </div>

              {/* Concessionária */}
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-white/80 mb-1.5">Concessionária de Energia</label>
                <select
                  value={distributor}
                  onChange={(e) => setDistributor(e.target.value)}
                  className="w-full bg-[#041c13] border border-white/15 focus:border-[#C9A227] rounded-xl px-3.5 py-2.5 text-sm text-white focus:outline-none focus:ring-1 focus:ring-[#C9A227]"
                >
                  <option value="Energisa">Energisa (MS / MT / outros)</option>
                  <option value="Enel">Enel (SP / RJ / CE / outros)</option>
                  <option value="Cemig">Cemig (MG)</option>
                  <option value="CPFL">CPFL (SP / RS / outros)</option>
                  <option value="Equatorial">Equatorial (MA / PA / PI / AL / RS / GO)</option>
                  <option value="Neoenergia">Neoenergia (Elektro / Coelba / Celpe / Cosern / Brasília)</option>
                  <option value="Copel">Copel (PR)</option>
                  <option value="Celesc">Celesc (SC)</option>
                  <option value="Outra Concessionária">Outra Distribuidora</option>
                </select>
              </div>

              {/* Bill Value */}
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-white/80 mb-1.5">Valor Médio da Conta (R$)</label>
                <input
                  type="number"
                  placeholder="Ex: 580"
                  value={billValue}
                  onChange={(e) => setBillValue(e.target.value)}
                  className="w-full bg-[#041c13] border border-white/15 focus:border-[#C9A227] rounded-xl px-3.5 py-2.5 text-sm text-white placeholder:text-white/30 focus:outline-none focus:ring-1 focus:ring-[#C9A227]"
                  required
                />
              </div>

            </div>

            {/* Profile type selection */}
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-white/80 mb-2">Tipo de Imóvel</label>
              <div className="grid grid-cols-3 gap-2">
                {['Residencial', 'Comercial', 'Empresa / Agro'].map((type) => (
                  <button
                    key={type}
                    type="button"
                    onClick={() => setClientType(type)}
                    className={`py-2.5 px-3 rounded-xl text-xs font-semibold uppercase tracking-wider border transition-all text-center ${
                      clientType === type
                        ? 'cta-button text-slate-950 border-[#C9A227]'
                        : 'glass-panel text-white/70 border-white/10 hover:border-white/30'
                    }`}
                  >
                    {type}
                  </button>
                ))}
              </div>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              className="w-full py-4 rounded-xl cta-button text-slate-950 font-bold text-sm uppercase tracking-wider shadow-xl flex items-center justify-center gap-2 mt-4 cursor-pointer"
            >
              <Send className="w-4 h-4 fill-current" />
              <span>Enviar Dados e Abrir no WhatsApp</span>
            </button>

            <div className="flex items-center justify-center gap-2 text-[11px] text-white/50 text-center pt-2 font-light">
              <ShieldCheck className="w-3.5 h-3.5 text-[#00C853]" />
              <span>Seus dados são confidenciais e utilizados estritamente para o cálculo de desconto.</span>
            </div>
          </form>

        </div>
      </div>
    </section>
  );
};
