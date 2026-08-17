import React from 'react';
import { IMAGES } from '../data/content';
import { getWhatsAppLink, SELLER_DATA } from '../types';
import { 
  Award, 
  ShieldCheck, 
  MessageCircle, 
  Instagram, 
  Phone, 
  CheckCircle2, 
  HeartHandshake, 
  Sparkles,
  ArrowRight
} from 'lucide-react';

export const AboutCarlos: React.FC = () => {
  return (
    <section id="sobre-mim" className="relative py-16 md:py-24 bg-[#0A3D2A] overflow-hidden border-t border-[#C9A227]/20">
      
      {/* Decorative emerald & gold gradient behind */}
      <div className="absolute top-1/3 left-0 w-96 h-96 bg-[#00C853]/10 rounded-full blur-3xl pointer-events-none -z-10" />
      <div className="absolute bottom-10 right-0 w-80 h-80 bg-[#C9A227]/10 rounded-full blur-3xl pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          
          {/* Left Column: Carlos Lenz Photo & Credentials Card */}
          <div className="lg:col-span-5 relative flex justify-center">
            
            <div className="relative w-full max-w-md rounded-3xl overflow-hidden glass-panel p-2 border border-[#C9A227]/30 shadow-2xl shadow-black/80">
              
              <div className="relative rounded-2xl overflow-hidden aspect-[4/5] bg-[#041c13]">
                <img
                  src={IMAGES.heroAndAbout}
                  alt="Carlos Lenz - Licenciado Oficial iGreen Energy"
                  className="w-full h-full object-cover object-center"
                  loading="lazy"
                  decoding="async"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />

                {/* Floating Bottom Card in Glass Panel */}
                <div className="absolute bottom-3 left-3 right-3 p-4 rounded-xl glass-panel bg-black/70 backdrop-blur-md border border-[#C9A227]/30 shadow-lg">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full gold-gradient flex items-center justify-center text-slate-950 font-bold shrink-0 font-serif">
                      CL
                    </div>
                    <div>
                      <h4 className="text-base font-serif font-bold text-white leading-tight">Carlos Antônio Lenz</h4>
                      <p className="text-xs text-[#EED484] font-semibold uppercase tracking-wider">Licenciado Oficial iGreen Energy</p>
                    </div>
                  </div>
                </div>

              </div>

            </div>

          </div>

          {/* Right Column: Personal Story & Direct Invitation */}
          <div className="lg:col-span-7 flex flex-col items-start">
            
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass-panel text-xs uppercase tracking-[0.3em] font-semibold text-[#C9A227] mb-4 border border-[#C9A227]/30">
              <HeartHandshake className="w-4 h-4 text-[#C9A227]" />
              <span>Atendimento Humanizado</span>
            </div>

            <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif font-bold text-white tracking-tight leading-tight mb-6">
              Muito prazer! Sou o <span className="underline decoration-[#C9A227] underline-offset-8">Carlos Lenz</span>
            </h2>

            <div className="space-y-4 text-white/75 text-sm sm:text-base leading-relaxed mb-8 font-light">
              <p>
                Como <strong className="text-white font-semibold">Licenciado Oficial da iGreen Energy</strong>, minha missão principal não é apenas apresentar uma oportunidade, mas sim <strong className="text-white font-semibold">libertar famílias e empresários dos custos excessivos da conta de luz</strong>.
              </p>
              <p>
                Sei que a maioria das pessoas tem receio de investir dezenas de milhares de reais na instalação de placas solares no telhado, ou moram de aluguel e apartamentos onde isso sequer é viável.
              </p>
              <p className="p-4 rounded-2xl glass-panel bg-black/30 border-l-2 border-[#C9A227] text-white/90 font-light italic text-sm">
                “Com a iGreen Energy, você recebe os mesmos benefícios da energia solar limpa direto na sua fatura, com desconto real todo mês, sem obras e com amparo total da Lei Federal 14.300.”
              </p>
              <p>
                Eu faço questão de <strong className="text-white font-semibold">atender pessoalmente cada cliente no WhatsApp</strong>, analisando a sua fatura, explicando cada linha do desconto e tirando qualquer dúvida com total transparência.
              </p>
            </div>

            {/* Direct Trust Highlights in Glass Panels */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 w-full mb-8">
              <div className="flex items-center gap-2.5 p-3.5 rounded-xl glass-panel border border-[#C9A227]/20 text-xs sm:text-sm text-white/80 font-light">
                <ShieldCheck className="w-5 h-5 text-[#00C853] shrink-0" />
                <span>Atendimento 100% direto no WhatsApp</span>
              </div>
              <div className="flex items-center gap-2.5 p-3.5 rounded-xl glass-panel border border-[#C9A227]/20 text-xs sm:text-sm text-white/80 font-light">
                <CheckCircle2 className="w-5 h-5 text-[#C9A227] shrink-0" />
                <span>Licenciado Oficial Homologado</span>
              </div>
              <div className="flex items-center gap-2.5 p-3.5 rounded-xl glass-panel border border-[#C9A227]/20 text-xs sm:text-sm text-white/80 font-light">
                <Sparkles className="w-5 h-5 text-[#00C853] shrink-0" />
                <span>Simulação gratuita sem compromisso</span>
              </div>
              <div className="flex items-center gap-2.5 p-3.5 rounded-xl glass-panel border border-[#C9A227]/20 text-xs sm:text-sm text-white/80 font-light">
                <Award className="w-5 h-5 text-[#C9A227] shrink-0" />
                <span>Suporte contínuo pós-adesão</span>
              </div>
            </div>

            {/* Action Buttons: WhatsApp & Instagram */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 w-full sm:w-auto">
              <a
                id="about-whatsapp-btn"
                href={getWhatsAppLink("Olá Carlos! Li sobre você no seu site e gostaria de conversar sobre a economia na minha conta de luz.")}
                target="_blank"
                rel="noopener noreferrer"
                className="cta-button py-3.5 px-6 rounded-xl flex items-center justify-center gap-2.5 text-xs sm:text-sm font-bold uppercase tracking-wider shadow-lg"
              >
                <MessageCircle className="w-4 h-4 fill-current" />
                <span>Falar Diretamente com Carlos</span>
              </a>

              <a
                href={SELLER_DATA.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl glass-panel hover:bg-white/10 text-white/80 hover:text-white border border-white/10 hover:border-[#C9A227] text-xs sm:text-sm font-semibold uppercase tracking-wider transition-all"
              >
                <Instagram className="w-4 h-4 text-[#EED484]" />
                <span>Instagram ({SELLER_DATA.instagramHandle})</span>
              </a>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
};
