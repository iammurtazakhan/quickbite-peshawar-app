import React from 'react';
import Card from '../common/Card';
import Badge from '../common/Badge';
import { Star, Clock, MapPin, Heart } from 'lucide-react';
import { useApp } from '../../context/AppContext';

const RestaurantCard = ({ restaurant, onClick }) => {
  const { favorites, toggleFavorite, setSelectedRestaurant } = useApp();
  const isFav = favorites.includes(restaurant.id);

  // Jab user card par click kare to modal open ho
  const handleClick = () => {
    if (onClick) {
      onClick(restaurant);
    } else {
      setSelectedRestaurant(restaurant);
    }
  };

  return (
    <Card 
      hoverable 
      onClick={handleClick}
      className="p-0 overflow-hidden flex flex-col group border-neutral-800 cursor-pointer"
    >
      {/* Restaurant Image + Badges */}
      <div className="relative h-36 w-full overflow-hidden bg-brand-surface">
        <img
          src={restaurant.image}
          alt={restaurant.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-brand-card via-transparent to-black/30" />

        {/* Favorite Heart Button */}
        <button
          onClick={(e) => {
            e.stopPropagation();
            toggleFavorite(restaurant.id);
          }}
          className="absolute top-2.5 right-2.5 w-8 h-8 rounded-full bg-black/60 backdrop-blur-md flex items-center justify-center text-white hover:text-brand-orange transition-colors"
        >
          <Heart className={`w-4 h-4 ${isFav ? 'fill-brand-orange text-brand-orange' : ''}`} />
        </button>

        {/* Rating Badge */}
        <div className="absolute bottom-2.5 left-2.5 flex items-center gap-1.5 bg-black/70 backdrop-blur-md px-2 py-1 rounded-lg text-xs font-semibold text-white">
          <Star className="w-3.5 h-3.5 fill-yellow-400 text-yellow-400" />
          <span>{restaurant.rating}</span>
          <span className="text-[10px] text-brand-muted">({restaurant.reviewsCount})</span>
        </div>

        {/* Delivery Time Badge */}
        <div className="absolute bottom-2.5 right-2.5 flex items-center gap-1 bg-black/70 backdrop-blur-md px-2 py-1 rounded-lg text-xs font-medium text-white">
          <Clock className="w-3.5 h-3.5 text-brand-orange" />
          <span>{restaurant.deliveryTime}</span>
        </div>
      </div>

      {/* Restaurant Info */}
      <div className="p-3.5 flex flex-col gap-1.5">
        <div className="flex items-center justify-between gap-2">
          <h3 className="font-bold text-white text-base truncate group-hover:text-brand-orange transition-colors">
            {restaurant.name}
          </h3>
          <Badge variant="orange" size="sm">
            PKR {restaurant.deliveryFee} Delivery
          </Badge>
        </div>

        <div className="flex items-center gap-1 text-xs text-brand-muted truncate">
          <MapPin className="w-3.5 h-3.5 shrink-0 text-brand-orange" />
          <span className="truncate">{restaurant.area}</span>
        </div>
      </div>
    </Card>
  );
};

export default RestaurantCard;