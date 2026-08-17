import React, { useState, useEffect } from 'react';
import { MessageCircle, Zap, X, ShieldCheck, Flame } from 'lucide-react';
import { LIVE_SALES_NOTIFICATIONS } from '../data/content';
import { getWhatsAppLink, SELLER_DATA } from '../types';

export const SalesStickyBar: React.FC = () => {
  const [currentNotificationIndex, setCurrentNotificationIndex] = useState(0);
  const [showToast, setShowToast] = useState(true);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentNotificationIndex((prev) => (prev + 1) % LIVE_SALES_NOTIFICATIONS.length);
    }, 6000);
    return () => clearInterval(interval);
  }, []);

  const currentNotification = LIVE_SALES_NOTIFICATIONS[currentNotificationIndex];

  return (
    <>
      {/* Live Social Proof Toast (Desktop / Tablet bottom left) */}
      {showToast && (
        <div className="fixed bottom-24 left-4 z-40 hidden sm:flex items-center gap-3 glass-panel bg-[#041c13]/95 border border-[#C9A227]/40 px-4 py-3 rounded-2xl shadow-2xl backdrop-blur-xl animate-bounce-subtle max-w-sm">
          <div className="w-8 h-8 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center shrink-0 border border-emerald-500/30">
            <Flame className="w-4 h-4 text-[#C9A227]" />
          </div>

          <div className="flex-1 pr-2">
            <p className="text-xs text-white font-medium leading-tight">{currentNotification.text}</p>
            <span className="text-[10px] text-emerald-400 font-semibold">{currentNotification.time}</span>
          </div>

          <button
            onClick={() => setShowToast(false)}
            className="text-white/40 hover:text-white p-1 rounded-full hover:bg-white/10"
            aria-label="Fechar notificação"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      )}

      {/* Sticky Mobile Bottom Quick-Action Bar */}
      <div className="fixed bottom-0 left-0 right-0 z-40 sm:hidden glass-panel bg-[#041c13]/95 border-t border-[#C9A227]/40 p-3 backdrop-blur-xl shadow-2xl">
        <div className="flex items-center gap-2">
          <a
            href={getWhatsAppLink("Olá Carlos! Quero falar com você agora e simular minha economia.")}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 inline-flex items-center justify-center gap-2 py-3 px-4 rounded-xl cta-button text-slate-950 font-bold text-xs uppercase tracking-wider shadow-xl"
          >
            <MessageCircle className="w-4 h-4 fill-current text-slate-950" />
            <span>Falar no WhatsApp com Carlos</span>
          </a>
        </div>
      </div>
    </>
  );
};
