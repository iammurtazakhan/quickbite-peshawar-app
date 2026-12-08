import React from 'react';
import Card from '../common/Card';
import { Plus, Heart } from 'lucide-react';
import { useApp } from '../../context/AppContext';

const FoodCard = ({ product, onSelect }) => {
  const { addToCart, favorites, toggleFavorite, setSelectedProduct } = useApp();
  const isFav = favorites.includes(product.id);

  const handleClick = () => {
    if (onSelect) {
      onSelect(product);
    } else {
      setSelectedProduct(product);
    }
  };

  return (
    <Card 
      hoverable 
      onClick={handleClick}
      className="p-3 flex items-center gap-3.5 border-neutral-800/80 group cursor-pointer"
    >
      {/* Product Image */}
      <div className="relative w-24 h-24 rounded-xl overflow-hidden bg-brand-surface shrink-0 border border-neutral-800">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          loading="lazy"
        />
        {/* Favorite Icon */}
        <button
          onClick={(e) => {
            e.stopPropagation();
            toggleFavorite(product.id);
          }}
          className="absolute top-1.5 right-1.5 w-6 h-6 rounded-full bg-black/60 backdrop-blur-md flex items-center justify-center text-white"
        >
          <Heart className={`w-3 h-3 ${isFav ? 'fill-brand-orange text-brand-orange' : ''}`} />
        </button>
      </div>

      {/* Product Details */}
      <div className="flex-1 min-w-0 flex flex-col justify-between self-stretch">
        <div>
          <div className="flex items-start justify-between gap-1">
            <h4 className="font-bold text-white text-sm truncate group-hover:text-brand-orange transition-colors">
              {product.name}
            </h4>
          </div>
          <p className="text-[11px] text-brand-muted line-clamp-1 mt-0.5">
            {product.restaurantName}
          </p>
          <p className="text-[10px] text-neutral-400 line-clamp-1 mt-1">
            {product.description}
          </p>
        </div>

        {/* Price & Add Button */}
        <div className="flex items-center justify-between mt-2 pt-1.5 border-t border-neutral-800/60">
          <span className="text-brand-orange font-extrabold text-sm">
            PKR {product.price}
          </span>
          <button
            onClick={(e) => {
              e.stopPropagation();
              addToCart(product);
            }}
            className="flex items-center gap-1 bg-brand-orange text-white text-xs font-semibold px-2.5 py-1.5 rounded-lg hover:bg-[#e0651e] active:scale-95 transition-all shadow-md shadow-brand-orange/20"
          >
            <Plus className="w-3.5 h-3.5 stroke-[2.5]" />
            <span>Add</span>
          </button>
        </div>
      </div>
    </Card>
  );
};

export default FoodCard;