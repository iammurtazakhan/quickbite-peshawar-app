import React from 'react';
import { useApp } from '../../context/AppContext';
import RestaurantCard from '../../components/restaurant/RestaurantCard';
import FoodCard from '../../components/food/FoodCard';
import { Sparkles, Flame, Search, Tag, ArrowRight, Download, Smartphone } from 'lucide-react';

const HomeScreen = ({ onSearchClick }) => {
  const { 
    categories, 
    promoBanners, 
    restaurants, 
    products, 
    selectedCategory, 
    setSelectedCategory,
    setSelectedRestaurant,
    setActiveTab 
  } = useApp();

  const filteredProducts = selectedCategory === 'cat-all'
    ? products
    : products.filter(p => p.category === selectedCategory);

  const popularRestaurants = restaurants.filter(r => r.isPopular);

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
    <div className="space-y-6 pb-6">

      {/* ======================================================== */}
      {/* 🚀 NOTENEST STYLE HOME SCREEN APK DOWNLOAD BANNER       */}
      {/* ======================================================== */}
      <div className="relative overflow-hidden bg-gradient-to-r from-brand-orange via-amber-600 to-neutral-900 p-4 rounded-2xl text-white shadow-xl border border-brand-orange/30 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-11 h-11 rounded-xl bg-black/30 backdrop-blur-md flex items-center justify-center shrink-0">
            <Smartphone className="w-6 h-6 text-white animate-pulse" />
          </div>
          <div>
            <h3 className="font-extrabold text-xs">Download QuickBite App</h3>
            <p className="text-[10px] text-white/90">Get the official Android APK</p>
          </div>
        </div>
        <button
          onClick={handleDownloadApp}
          className="bg-black text-white px-3.5 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5 hover:bg-neutral-900 active:scale-95 transition-all shadow-md shrink-0 cursor-pointer"
        >
          <Download className="w-3.5 h-3.5 text-brand-orange" />
          <span>APK</span>
        </button>
      </div>

      {/* 1. Search Bar Trigger */}
      <div 
        onClick={onSearchClick}
        className="flex items-center gap-3 bg-brand-surface border border-neutral-800 text-brand-muted px-4 py-3 rounded-2xl cursor-pointer hover:border-neutral-700 transition-all shadow-md"
      >
        <Search className="w-5 h-5 text-brand-orange" />
        <span className="text-xs">Search Shinwari, Chapli Kabab, Chief Burgers...</span>
      </div>

      {/* 2. Promo Banners Carousel */}
      <div className="space-y-2">
        <div className="flex items-center justify-between">
          <h2 className="text-xs font-bold uppercase tracking-wider text-brand-muted flex items-center gap-1.5">
            <Tag className="w-3.5 h-3.5 text-brand-orange" /> Special Deals
          </h2>
        </div>

        <div className="flex gap-3 overflow-x-auto pb-2 scrollbar-none snap-x">
          {promoBanners.map((banner) => (
            <div
              key={banner.id}
              className={`min-w-[280px] max-w-[280px] snap-center rounded-2xl p-4 bg-gradient-to-br ${banner.gradient} text-white flex flex-col justify-between relative overflow-hidden shadow-lg border border-white/10`}
            >
              <div className="relative z-10">
                <span className="bg-black/40 backdrop-blur-md text-[10px] font-extrabold uppercase px-2 py-0.5 rounded-full border border-white/20">
                  {banner.tag}
                </span>
                <h3 className="font-extrabold text-base mt-2 leading-tight">
                  {banner.title}
                </h3>
                <p className="text-[11px] text-white/80 mt-1">
                  {banner.subtitle}
                </p>
              </div>

              <div className="relative z-10 flex items-center justify-between mt-4 pt-2 border-t border-white/20">
                <span className="text-[10px] font-mono bg-black/50 px-2 py-1 rounded-md border border-white/10">
                  Code: <strong>{banner.code}</strong>
                </span>
                <button 
                  onClick={() => setActiveTab('explore')}
                  className="text-xs font-bold flex items-center gap-1 hover:underline cursor-pointer"
                >
                  Order <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>

              <div className="absolute -right-6 -bottom-6 w-24 h-24 bg-white/10 rounded-full blur-xl pointer-events-none" />
            </div>
          ))}
        </div>
      </div>

      {/* 3. Food Categories Horizontal Pills */}
      <div className="space-y-2.5">
        <h2 className="text-xs font-bold uppercase tracking-wider text-brand-muted">
          Categories
        </h2>
        <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-none">
          {categories.map((cat) => {
            const isSelected = selectedCategory === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold whitespace-nowrap transition-all border shrink-0 cursor-pointer ${
                  isSelected
                    ? 'bg-brand-orange border-brand-orange text-white shadow-md shadow-brand-orange/20 scale-105'
                    : 'bg-brand-surface border-neutral-800 text-brand-muted hover:text-white hover:border-neutral-700'
                }`}
              >
                <span>{cat.icon}</span>
                <span>{cat.name}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* 4. Popular Peshawar Restaurants */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <h2 className="text-sm font-bold text-white flex items-center gap-2">
            <Flame className="w-4 h-4 text-brand-orange" />
            Popular in Peshawar
          </h2>
          <button 
            onClick={() => setActiveTab('explore')}
            className="text-xs font-semibold text-brand-orange hover:underline flex items-center gap-0.5 cursor-pointer"
          >
            See All <ArrowRight className="w-3 h-3" />
          </button>
        </div>

        <div className="grid grid-cols-1 gap-3.5">
          {popularRestaurants.map((restaurant) => (
            <RestaurantCard
              key={restaurant.id}
              restaurant={restaurant}
              onClick={() => setSelectedRestaurant(restaurant)}
            />
          ))}
        </div>
      </div>

      {/* 5. Trending Dishes */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <h2 className="text-sm font-bold text-white flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-brand-orange" />
            {selectedCategory === 'cat-all' ? 'Trending Dishes' : 'Category Dishes'}
          </h2>
          <span className="text-[11px] text-brand-muted">
            {filteredProducts.length} items
          </span>
        </div>

        <div className="space-y-2.5">
          {filteredProducts.slice(0, 6).map((product) => (
            <FoodCard key={product.id} product={product} />
          ))}
        </div>
      </div>

    </div>
  );
};

export default HomeScreen;