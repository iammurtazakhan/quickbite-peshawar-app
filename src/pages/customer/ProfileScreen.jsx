import React from 'react';
import Card from '../../components/common/Card';
import Button from '../../components/common/Button';
import Badge from '../../components/common/Badge';
import { 
  User, 
  MapPin, 
  ShoppingBag, 
  Heart, 
  Headphones, 
  LogOut, 
  LogIn, 
  ChevronRight, 
  ShieldCheck,
  Download,
  Smartphone,
  ExternalLink,
  Sparkles
} from 'lucide-react';
import { useApp } from '../../context/AppContext';

const ProfileScreen = ({ onOpenAuth, onOpenLocation }) => {
  const { user, logout, currentAddress, favorites, orders, setActiveTab } = useApp();

  const handleDownloadApp = () => {
    alert("QuickBite Android App download shuru ho rahi hai!");
    const link = document.createElement('a');
    link.href = '/quickbite.apk';
    link.download = 'QuickBite-Peshawar.apk';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="space-y-5 pb-6">
      
      {/* ======================================================== */}
      {/* 🚀 ANDROID APP DOWNLOAD BANNER (NOTENEST STYLE)           */}
      {/* ======================================================== */}
      <div className="relative overflow-hidden bg-gradient-to-br from-brand-orange via-[#e05610] to-neutral-900 p-5 rounded-3xl text-white shadow-xl border border-brand-orange/30">
        <div className="absolute -right-6 -bottom-6 w-32 h-32 bg-white/10 rounded-full blur-2xl pointer-events-none" />
        
        <div className="relative z-10 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3.5">
            <div className="w-12 h-12 rounded-2xl bg-black/30 backdrop-blur-md border border-white/20 flex items-center justify-center shrink-0 shadow-inner">
              <Smartphone className="w-6 h-6 text-brand-orange animate-pulse" />
            </div>
            <div>
              <div className="flex items-center gap-1.5 mb-0.5">
                <span className="bg-black/40 text-[9px] font-extrabold uppercase px-2 py-0.5 rounded-full text-brand-orange tracking-wider">
                  ANDROID APP
                </span>
              </div>
              <h3 className="font-black text-sm tracking-tight">Get QuickBite for Mobile</h3>
              <p className="text-[11px] text-white/80">Fast ordering & live rider tracking</p>
            </div>
          </div>

          <button
            onClick={handleDownloadApp}
            className="bg-white text-brand-black px-4 py-2.5 rounded-2xl text-xs font-black flex items-center gap-1.5 hover:bg-neutral-100 active:scale-95 transition-all shadow-lg shrink-0 cursor-pointer"
          >
            <Download className="w-4 h-4 text-brand-orange" />
            <span>APK</span>
          </button>
        </div>
      </div>

      {/* User Info Header Card */}
      <Card className="flex items-center gap-4 bg-gradient-to-r from-brand-card to-brand-surface border-neutral-700">
        <div className="w-16 h-16 rounded-2xl bg-brand-orange/10 border border-brand-orange/30 flex items-center justify-center text-brand-orange shrink-0">
          <User className="w-8 h-8" />
        </div>

        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2">
            <h2 className="text-base font-bold text-white truncate">
              {user.isLoggedIn ? user.name : 'Guest User'}
            </h2>
            {user.isLoggedIn && (
              <Badge variant="success" size="sm" className="flex items-center gap-1">
                <ShieldCheck className="w-3 h-3" /> Verified
              </Badge>
            )}
          </div>

          <p className="text-xs text-brand-muted mt-0.5 truncate">
            {user.isLoggedIn ? user.phone : 'Sign in to track orders & save addresses'}
          </p>

          <div className="mt-2.5">
            {user.isLoggedIn ? (
              <button
                onClick={logout}
                className="text-xs text-brand-error hover:underline flex items-center gap-1 font-semibold cursor-pointer"
              >
                <LogOut className="w-3.5 h-3.5" /> Logout
              </button>
            ) : (
              <Button
                variant="primary"
                size="sm"
                icon={LogIn}
                onClick={onOpenAuth}
              >
                Login / Register
              </Button>
            )}
          </div>
        </div>
      </Card>

      {/* Quick Activity Stats */}
      <div className="grid grid-cols-2 gap-3">
        <Card 
          hoverable 
          onClick={() => setActiveTab('orders')}
          className="flex items-center gap-3 p-3.5 cursor-pointer"
        >
          <div className="w-10 h-10 rounded-xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center text-blue-400">
            <ShoppingBag className="w-5 h-5" />
          </div>
          <div>
            <div className="text-base font-bold text-white">{orders.length}</div>
            <div className="text-[11px] text-brand-muted">Past Orders</div>
          </div>
        </Card>

        <Card className="flex items-center gap-3 p-3.5">
          <div className="w-10 h-10 rounded-xl bg-brand-orange/10 border border-brand-orange/20 flex items-center justify-center text-brand-orange">
            <Heart className="w-5 h-5 fill-brand-orange" />
          </div>
          <div>
            <div className="text-base font-bold text-white">{favorites.length}</div>
            <div className="text-[11px] text-brand-muted">Favorites</div>
          </div>
        </Card>
      </div>

      {/* Account Settings & Details */}
      <div className="space-y-2">
        <h3 className="text-xs font-bold uppercase tracking-wider text-brand-muted">
          Delivery & Account
        </h3>

        <Card className="p-0 overflow-hidden divide-y divide-neutral-800">
          
          <div 
            onClick={onOpenLocation}
            className="flex items-center justify-between p-3.5 cursor-pointer hover:bg-brand-surface/40 transition-colors"
          >
            <div className="flex items-center gap-3 min-w-0">
              <MapPin className="w-4 h-4 text-brand-orange shrink-0" />
              <div className="min-w-0">
                <div className="text-xs font-semibold text-white">Default Peshawar Address</div>
                <div className="text-[11px] text-brand-muted truncate">{currentAddress}</div>
              </div>
            </div>
            <ChevronRight className="w-4 h-4 text-brand-muted shrink-0" />
          </div>

          <div className="flex items-center justify-between p-3.5">
            <div className="flex items-center gap-3">
              <span className="text-base">💵</span>
              <div>
                <div className="text-xs font-semibold text-white">Payment Method</div>
                <div className="text-[11px] text-brand-muted">Cash on Delivery (COD) Only</div>
              </div>
            </div>
            <Badge variant="orange" size="sm">Active</Badge>
          </div>

          <div 
            onClick={() => alert("QuickBite Peshawar Helpline: +92 91 5841122")}
            className="flex items-center justify-between p-3.5 cursor-pointer hover:bg-brand-surface/40 transition-colors"
          >
            <div className="flex items-center gap-3">
              <Headphones className="w-4 h-4 text-emerald-400" />
              <div>
                <div className="text-xs font-semibold text-white">Peshawar Customer Support</div>
                <div className="text-[11px] text-brand-muted">Helpline: 091-5841122</div>
              </div>
            </div>
            <ChevronRight className="w-4 h-4 text-brand-muted" />
          </div>

        </Card>
      </div>

      <div className="text-center text-[11px] text-neutral-600 pt-2">
        QuickBite v1.0.0 — Peshawar MVP
      </div>

    </div>
  );
};

export default ProfileScreen;