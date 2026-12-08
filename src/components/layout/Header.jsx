import React from 'react';
import { MapPin, ChevronDown, Bell, Search, UtensilsCrossed } from 'lucide-react';

const Header = ({
  currentAddress = "University Town, Peshawar",
  notificationCount = 2,
  onAddressClick,
  onNotificationClick,
  onSearchClick
}) => {
  return (
    <header className="sticky top-0 z-40 bg-[#121212]/95 backdrop-blur-md border-b border-neutral-800/90 px-4 py-3">
      <div className="max-w-md mx-auto flex items-center justify-between gap-3">
        
        {/* Left: Brand Mark + Location Selector */}
        <div 
          onClick={onAddressClick}
          className="flex items-center gap-2.5 cursor-pointer group flex-1 min-w-0"
        >
          {/* Vibrant Solid Orange Icon Badge */}
          <div className="w-10 h-10 rounded-2xl bg-brand-orange flex items-center justify-center text-white shadow-lg shadow-brand-orange/30 shrink-0 group-hover:scale-105 transition-transform">
            <MapPin className="w-5 h-5 stroke-[2.5]" />
          </div>

          <div className="flex flex-col min-w-0">
            <div className="flex items-center gap-1.5">
              <span className="text-[10px] text-brand-orange uppercase tracking-wider font-extrabold flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-brand-orange animate-pulse" />
                DELIVER TO
              </span>
            </div>
            <div className="flex items-center gap-1 text-white font-bold text-xs truncate group-hover:text-brand-orange transition-colors">
              <span className="truncate">{currentAddress}</span>
              <ChevronDown className="w-3.5 h-3.5 shrink-0 text-brand-orange group-hover:translate-y-0.5 transition-transform" />
            </div>
          </div>
        </div>

        {/* Right: Search & Notifications */}
        <div className="flex items-center gap-2 shrink-0">
          {onSearchClick && (
            <button 
              onClick={onSearchClick}
              className="w-10 h-10 rounded-2xl bg-brand-surface border border-neutral-800 flex items-center justify-center text-brand-muted hover:text-brand-orange hover:border-brand-orange/40 transition-all active:scale-95"
              title="Search"
            >
              <Search className="w-4 h-4" />
            </button>
          )}

          <button 
            onClick={onNotificationClick}
            className="w-10 h-10 rounded-2xl bg-brand-surface border border-neutral-800 flex items-center justify-center text-brand-muted hover:text-brand-orange hover:border-brand-orange/40 transition-all relative active:scale-95"
            title="Notifications"
          >
            <Bell className="w-4 h-4" />
            {notificationCount > 0 && (
              <span className="absolute -top-1 -right-1 w-4 h-4 bg-brand-orange text-white text-[9px] font-extrabold rounded-full flex items-center justify-center border-2 border-brand-black shadow-md shadow-brand-orange/40">
                {notificationCount}
              </span>
            )}
          </button>
        </div>

      </div>
    </header>
  );
};

export default Header;