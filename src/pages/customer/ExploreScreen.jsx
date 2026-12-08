import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import Input from '../../components/common/Input';
import RestaurantCard from '../../components/restaurant/RestaurantCard';
import FoodCard from '../../components/food/FoodCard';
import { Search, Utensils, Store, Sparkles } from 'lucide-react';

const ExploreScreen = () => {
  const { 
    restaurants, 
    products, 
    categories, 
    selectedCategory, 
    setSelectedCategory,
    searchQuery,
    setSearchQuery 
  } = useApp();

  const [filterType, setFilterType] = useState('all'); // 'all' | 'restaurants' | 'dishes'

  // Search logic across restaurants & dishes
  const filteredRestaurants = restaurants.filter(r => {
    const matchesSearch = r.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          r.area.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'cat-all' || r.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const filteredProducts = products.filter(p => {
    const matchesSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          p.restaurantName.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          p.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'cat-all' || p.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="space-y-5 pb-6">
      
      {/* Search Header */}
      <div>
        <h1 className="text-xl font-bold text-white mb-3">Explore Food in Peshawar</h1>
        <Input
          icon={Search}
          placeholder="Search Shinwari Karahi, Chapli Kabab, Chief Burger..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
      </div>

      {/* Filter Tabs (All / Restaurants / Dishes) */}
      <div className="flex gap-2 border-b border-neutral-800 pb-2">
        <button
          onClick={() => setFilterType('all')}
          className={`text-xs font-semibold px-3 py-1.5 rounded-lg transition-colors ${
            filterType === 'all'
              ? 'bg-brand-orange text-white'
              : 'bg-brand-surface text-brand-muted hover:text-white'
          }`}
        >
          All Results
        </button>
        <button
          onClick={() => setFilterType('restaurants')}
          className={`text-xs font-semibold px-3 py-1.5 rounded-lg flex items-center gap-1.5 transition-colors ${
            filterType === 'restaurants'
              ? 'bg-brand-orange text-white'
              : 'bg-brand-surface text-brand-muted hover:text-white'
          }`}
        >
          <Store className="w-3.5 h-3.5" />
          Restaurants ({filteredRestaurants.length})
        </button>
        <button
          onClick={() => setFilterType('dishes')}
          className={`text-xs font-semibold px-3 py-1.5 rounded-lg flex items-center gap-1.5 transition-colors ${
            filterType === 'dishes'
              ? 'bg-brand-orange text-white'
              : 'bg-brand-surface text-brand-muted hover:text-white'
          }`}
        >
          <Utensils className="w-3.5 h-3.5" />
          Dishes ({filteredProducts.length})
        </button>
      </div>

      {/* Categories Horizontal Scroll */}
      <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-none">
        {categories.map((cat) => (
          <button
            key={cat.id}
            onClick={() => setSelectedCategory(cat.id)}
            className={`text-xs px-3 py-1.5 rounded-xl border shrink-0 transition-colors ${
              selectedCategory === cat.id
                ? 'bg-brand-card border-brand-orange text-brand-orange font-bold'
                : 'bg-brand-surface border-neutral-800 text-brand-muted hover:text-white'
            }`}
          >
            {cat.icon} {cat.name}
          </button>
        ))}
      </div>

      {/* Restaurants Results */}
      {(filterType === 'all' || filterType === 'restaurants') && filteredRestaurants.length > 0 && (
        <div className="space-y-3 pt-2">
          <h2 className="text-xs font-bold uppercase tracking-wider text-brand-muted">
            Restaurants ({filteredRestaurants.length})
          </h2>
          <div className="space-y-3">
            {filteredRestaurants.map(restaurant => (
              <RestaurantCard key={restaurant.id} restaurant={restaurant} />
            ))}
          </div>
        </div>
      )}

      {/* Dishes Results */}
      {(filterType === 'all' || filterType === 'dishes') && filteredProducts.length > 0 && (
        <div className="space-y-3 pt-2">
          <h2 className="text-xs font-bold uppercase tracking-wider text-brand-muted">
            Dishes ({filteredProducts.length})
          </h2>
          <div className="space-y-2.5">
            {filteredProducts.map(product => (
              <FoodCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      )}

      {/* Empty State */}
      {filteredRestaurants.length === 0 && filteredProducts.length === 0 && (
        <div className="text-center py-12 bg-brand-card rounded-2xl border border-neutral-800 p-6">
          <Sparkles className="w-8 h-8 text-brand-muted mx-auto mb-2 opacity-50" />
          <h3 className="text-base font-bold text-white">Koi dish ya restaurant nahi mila</h3>
          <p className="text-xs text-brand-muted mt-1">
            "Kabab", "Karahi" ya "Chief" likh kar search kar ke dekhein.
          </p>
        </div>
      )}

    </div>
  );
};

export default ExploreScreen;