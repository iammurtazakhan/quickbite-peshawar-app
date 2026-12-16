import React from 'react';
import { UtensilsCrossed, Sparkles } from 'lucide-react';

const SplashScreen = () => {
  return (
    <div className="fixed inset-0 z-50 bg-[#101010] flex flex-col items-center justify-center p-6 text-white select-none">
      <div className="relative">
        {/* Glow Ring Effect */}
        <div className="absolute -inset-4 bg-brand-orange/20 rounded-full blur-2xl animate-pulse" />
        
        {/* Logo Container */}
        <div className="relative w-24 h-24 bg-brand-card border border-brand-orange/40 rounded-3xl flex items-center justify-center text-brand-orange shadow-2xl shadow-brand-orange/30">
          <UtensilsCrossed className="w-12 h-12 animate-bounce text-brand-orange" />
        </div>
      </div>

      <h1 className="text-3xl font-black tracking-tight mt-6">
        Quick<span className="text-brand-orange">Bite</span>
      </h1>
      <p className="text-xs text-brand-muted mt-1 tracking-widest uppercase font-semibold">
        Good Food. Fast Ordering.
      </p>

      <div className="flex items-center gap-1.5 mt-8 bg-brand-surface/80 border border-neutral-800 px-3.5 py-1.5 rounded-full text-[11px] text-brand-orange font-medium shadow-inner">
        <Sparkles className="w-3.5 h-3.5" />
        <span>Peshawar, Pakistan</span>
      </div>
    </div>
  );
};

export default SplashScreen;