import React, { useState } from 'react';
import { IMAGES } from '../data/content';
import { SELLER_DATA } from '../types';
import { Instagram, Heart, MessageCircle, ExternalLink, Sparkles, X, Maximize2 } from 'lucide-react';

export const InstagramGallery: React.FC = () => {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  return (
    <section id="instagram" className="relative py-16 md:py-24 bg-[#0A3D2A] border-t border-[#C9A227]/20">
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div>
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass-panel text-xs uppercase tracking-[0.3em] font-semibold text-[#EED484] mb-4 border border-[#C9A227]/30">
              <Instagram className="w-3.5 h-3.5 text-[#C9A227]" />
              <span>Bastidores & Atendimentos</span>
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif font-bold text-white tracking-tight leading-tight">
              Siga <span className="underline decoration-[#C9A227] underline-offset-8">{SELLER_DATA.instagramHandle}</span>
            </h2>
            <p className="text-white/70 text-sm sm:text-base mt-3 max-w-xl font-light">
              Confira os bastidores, atendimentos, entregas de economia e dicas diárias sobre energia sustentável no Instagram do Carlos.
            </p>
          </div>

          <a
            id="instagram-follow-btn"
            href={SELLER_DATA.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-xl glass-panel hover:bg-white/10 text-white border border-[#C9A227]/40 hover:border-[#C9A227] font-semibold text-xs sm:text-sm uppercase tracking-wider transition-all w-full md:w-auto shrink-0 shadow-lg"
          >
            <Instagram className="w-4 h-4 text-[#EED484]" />
            <span>Seguir no Instagram</span>
            <ExternalLink className="w-3.5 h-3.5 opacity-70" />
          </a>
        </div>

        {/* Gallery Grid - Responsive layout for 5 mandatory photos in Glass Panels */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
          {IMAGES.instagram.map((photo, index) => (
            <div
              key={photo.id}
              onClick={() => setSelectedImage(photo.url)}
              className="group relative rounded-2xl overflow-hidden aspect-[4/5] glass-panel border border-[#C9A227]/20 hover:border-[#C9A227]/60 transition-all duration-300 hover:shadow-2xl hover:shadow-black/80 cursor-pointer"
            >
              {/* Image */}
              <img
                src={photo.url}
                alt={photo.caption}
                className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
                loading="lazy"
                decoding="async"
              />

              {/* Tag in top corner */}
              <div className="absolute top-2.5 left-2.5 px-2.5 py-0.5 rounded-md glass-panel bg-black/70 backdrop-blur-md text-[10px] font-bold text-[#EED484] border border-[#C9A227]/40 uppercase tracking-wider">
                {photo.tag}
              </div>

              {/* Hover Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 p-4 flex flex-col justify-end">
                <p className="text-xs text-white line-clamp-3 font-light mb-3">
                  {photo.caption}
                </p>
                <div className="flex items-center justify-between text-xs text-white/70">
                  <div className="flex items-center gap-3">
                    <span className="flex items-center gap-1 text-[#EED484]">
                      <Heart className="w-3.5 h-3.5 fill-current" />
                      <span>{24 + index * 17}</span>
                    </span>
                    <span className="flex items-center gap-1 text-[#00C853]">
                      <MessageCircle className="w-3.5 h-3.5 fill-current" />
                      <span>{5 + index * 2}</span>
                    </span>
                  </div>
                  <Maximize2 className="w-4 h-4 text-white" />
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom Social Proof Micro-note */}
        <div className="mt-8 text-center">
          <p className="text-xs text-white/50 font-light">
            Transparência e atendimento próximo para você economizar com total tranquilidade.
          </p>
        </div>

      </div>

      {/* Lightbox Modal */}
      {selectedImage && (
        <div
          className="fixed inset-0 z-50 bg-black/95 backdrop-blur-md flex items-center justify-center p-4"
          onClick={() => setSelectedImage(null)}
        >
          <div className="relative max-w-2xl max-h-[90vh] glass-panel bg-[#041c13] p-2 rounded-2xl border border-[#C9A227]/40 shadow-2xl">
            <button
              onClick={() => setSelectedImage(null)}
              className="absolute -top-3 -right-3 p-2 cta-button rounded-full shadow-lg hover:scale-110 transition-transform"
              aria-label="Fechar"
            >
              <X className="w-5 h-5" />
            </button>
            <img
              src={selectedImage}
              alt="Publicação Instagram Carlos Igreen"
              className="max-h-[80vh] w-auto object-contain rounded-xl"
            />
          </div>
        </div>
      )}

    </section>
  );
};
