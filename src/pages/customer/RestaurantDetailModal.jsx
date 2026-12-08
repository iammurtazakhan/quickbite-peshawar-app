import React, { useState } from 'react';
import Card from '../../components/common/Card';
import Badge from '../../components/common/Badge';
import { 
  X, 
  Star, 
  Clock, 
  MapPin, 
  Bike, 
  ShoppingBag, 
  Phone, 
  Heart, 
  Plus, 
  ChevronRight 
} from 'lucide-react';
import { useApp } from '../../context/AppContext';

const RestaurantDetailModal = ({ restaurant, isOpen, onClose, onSelectProduct }) => {
  const { products, favorites, toggleFavorite, addToCart } = useApp();
  const [selectedMenuCat, setSelectedMenuCat] = useState('all');

  if (!isOpen || !restaurant) return null;

  const isFav = favorites.includes(restaurant.id);

  // Is restaurant ke specific products
  const restaurantProducts = products.filter(p => p.restaurantId === restaurant.id);

  // Menu filter
  const displayedProducts = selectedMenuCat === 'all'
    ? restaurantProducts
    : restaurantProducts.filter(p => p.category === selectedMenuCat);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-0 sm:p-4 bg-black/85 backdrop-blur-md animate-fadeIn">
      <div className="w-full max-w-md h-full sm:h-[90vh] bg-brand-card sm:rounded-3xl border border-neutral-800 flex flex-col overflow-hidden shadow-2xl">
        
        {/* 1. Header Cover Image */}
        <div className="relative h-52 w-full bg-brand-surface shrink-0">
          <img
            src={restaurant.image}
            alt={restaurant.name}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-brand-card via-black/40 to-black/60" />

          {/* Top Controls */}
          <div className="absolute top-4 left-4 right-4 flex items-center justify-between z-10">
            <button
              onClick={onClose}
              className="w-9 h-9 rounded-full bg-black/60 backdrop-blur-md flex items-center justify-center text-white hover:text-brand-orange transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            <button
              onClick={() => toggleFavorite(restaurant.id)}
              className="w-9 h-9 rounded-full bg-black/60 backdrop-blur-md flex items-center justify-center text-white hover:text-brand-orange transition-colors"
            >
              <Heart className={`w-5 h-5 ${isFav ? 'fill-brand-orange text-brand-orange' : ''}`} />
            </button>
          </div>

          {/* Restaurant Title Info on Image */}
          <div className="absolute bottom-4 left-4 right-4 z-10">
            <div className="flex items-center gap-2 mb-1">
              <span className="bg-brand-orange text-white text-[10px] font-extrabold uppercase px-2 py-0.5 rounded-md">
                OPEN NOW
              </span>
              <span className="text-xs text-white/80 font-medium">
                {restaurant.timing}
              </span>
            </div>
            <h1 className="text-2xl font-black text-white leading-tight">
              {restaurant.name}
            </h1>
            <div className="flex items-center gap-1.5 text-xs text-neutral-300 mt-1">
              <MapPin className="w-3.5 h-3.5 text-brand-orange shrink-0" />
              <span>{restaurant.area}</span>
            </div>
          </div>
        </div>

        {/* 2. Restaurant Meta Bar (Rating, Time, Delivery Fee, Min Order) */}
        <div className="grid grid-cols-3 divide-x divide-neutral-800 bg-brand-surface/70 border-b border-neutral-800 py-2.5 text-center shrink-0">
          <div>
            <div className="flex items-center justify-center gap-1 text-xs font-bold text-white">
              <Star className="w-3.5 h-3.5 fill-yellow-400 text-yellow-400" />
              <span>{restaurant.rating}</span>
            </div>
            <span className="text-[10px] text-brand-muted">{restaurant.reviewsCount} reviews</span>
          </div>

          <div>
            <div className="flex items-center justify-center gap-1 text-xs font-bold text-white">
              <Clock className="w-3.5 h-3.5 text-brand-orange" />
              <span>{restaurant.deliveryTime}</span>
            </div>
            <span className="text-[10px] text-brand-muted">Delivery</span>
          </div>

          <div>
            <div className="flex items-center justify-center gap-1 text-xs font-bold text-brand-orange">
              <Bike className="w-3.5 h-3.5" />
              <span>PKR {restaurant.deliveryFee}</span>
            </div>
            <span className="text-[10px] text-brand-muted">Min: PKR {restaurant.minOrder}</span>
          </div>
        </div>

        {/* 3. Scrollable Menu Section */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-base font-bold text-white">
              Restaurant Menu ({restaurantProducts.length} items)
            </h2>
          </div>

          {/* Menu Items List */}
          <div className="space-y-3">
            {displayedProducts.map((product) => (
              <div
                key={product.id}
                onClick={() => onSelectProduct(product)}
                className="bg-brand-surface border border-neutral-800/80 rounded-2xl p-3 flex items-center gap-3.5 cursor-pointer hover:border-neutral-700 hover:shadow-lg transition-all group"
              >
                {/* Product Image */}
                <div className="w-20 h-20 rounded-xl overflow-hidden bg-brand-card shrink-0 border border-neutral-800">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                    loading="lazy"
                  />
                </div>

                {/* Details */}
                <div className="flex-1 min-w-0">
                  <h4 className="font-bold text-white text-sm truncate group-hover:text-brand-orange transition-colors">
                    {product.name}
                  </h4>
                  <p className="text-[10px] text-brand-muted line-clamp-2 mt-1">
                    {product.description}
                  </p>
                  
                  <div className="flex items-center justify-between mt-2 pt-1 border-t border-neutral-800/60">
                    <span className="text-brand-orange font-bold text-xs">
                      PKR {product.price}
                    </span>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        addToCart(product);
                      }}
                      className="flex items-center gap-1 bg-brand-orange text-white text-[11px] font-semibold px-2.5 py-1 rounded-lg hover:bg-[#e0651e] active:scale-95 transition-all shadow-md shadow-brand-orange/20"
                    >
                      <Plus className="w-3 h-3 stroke-[2.5]" />
                      <span>Add</span>
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Restaurant Contact / Footer info */}
          <div className="bg-brand-surface/40 p-4 rounded-2xl border border-neutral-800 text-center space-y-1 mt-6">
            <div className="text-xs font-semibold text-white">Direct Restaurant Inquiry</div>
            <div className="text-xs text-brand-orange font-mono flex items-center justify-center gap-1.5">
              <Phone className="w-3.5 h-3.5" />
              <span>{restaurant.phone}</span>
            </div>
            <p className="text-[10px] text-brand-muted pt-1">
              Food delivery managed by restaurant staff. Payment on delivery (COD).
            </p>
          </div>
        </div>

      </div>
    </div>
  );
};

export default RestaurantDetailModal;