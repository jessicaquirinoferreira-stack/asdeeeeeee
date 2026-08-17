import React, { useState } from 'react';
import { IMAGES } from '../data/content';
import { Zap } from 'lucide-react';

interface LogoProps {
  size?: 'sm' | 'md' | 'lg';
  showSubtitle?: boolean;
  className?: string;
}

export const Logo: React.FC<LogoProps> = ({ size = 'md', showSubtitle = true, className = '' }) => {
  const [imageError, setImageError] = useState(false);

  const sizeClasses = {
    sm: {
      img: 'h-8 sm:h-9 max-w-[160px]',
      fallbackIcon: 'w-7 h-7',
      title: 'text-lg',
      sub: 'text-[9px]'
    },
    md: {
      img: 'h-10 sm:h-12 max-w-[210px]',
      fallbackIcon: 'w-9 h-9',
      title: 'text-xl md:text-2xl',
      sub: 'text-[10px] md:text-xs'
    },
    lg: {
      img: 'h-14 sm:h-16 max-w-[280px]',
      fallbackIcon: 'w-12 h-12',
      title: 'text-2xl md:text-3xl',
      sub: 'text-xs md:text-sm'
    }
  };

  return (
    <div className={`inline-flex items-center group cursor-pointer select-none bg-transparent ${className}`}>
      {!imageError ? (
        <div className="relative flex items-center bg-transparent">
          <img
            src={IMAGES.officialLogo}
            alt="Carlos iGreen Energy - Licenciado Oficial"
            className={`${sizeClasses[size].img} w-auto object-contain bg-transparent transition-transform duration-300 group-hover:scale-105 filter drop-shadow-[0_2px_10px_rgba(0,0,0,0.5)]`}
            referrerPolicy="no-referrer"
            decoding="async"
            onError={() => setImageError(true)}
          />
        </div>
      ) : (
        /* Graceful fallback if image network fails */
        <div className="flex items-center gap-3">
          <div className={`relative ${sizeClasses[size].fallbackIcon} rounded-full gold-gradient flex items-center justify-center shadow-lg shadow-black/40 p-0.5`}>
            <div className="w-full h-full rounded-full bg-[#0A3D2A] flex items-center justify-center">
              <Zap className="w-4/6 h-4/6 text-[#C9A227] fill-[#C9A227]" />
            </div>
          </div>
          <div className="flex flex-col">
            <span className="text-xl font-bold font-serif text-[#C9A227] uppercase">
              Carlos <span className="text-white font-semibold">iGreen</span>
            </span>
            {showSubtitle && (
              <span className={`text-white/60 font-semibold tracking-[0.2em] uppercase ${sizeClasses[size].sub}`}>
                Licenciado Oficial iGreen Energy
              </span>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

