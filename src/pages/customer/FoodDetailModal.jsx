import React, { useState } from 'react';
import Card from '../../components/common/Card';
import Button from '../../components/common/Button';
import Badge from '../../components/common/Badge';
import { X, Plus, Minus, ShoppingBag, Heart, MessageSquare } from 'lucide-react';
import { useApp } from '../../context/AppContext';

const FoodDetailModal = ({ product, isOpen, onClose }) => {
  const { addToCart, favorites, toggleFavorite } = useApp();
  
  const [quantity, setQuantity] = useState(1);
  const [instructions, setInstructions] = useState('');
  const [isAdded, setIsAdded] = useState(false);

  if (!isOpen || !product) return null;

  const isFav = favorites.includes(product.id);
  const totalPrice = product.price * quantity;

  const handleAddToCart = () => {
    const success = addToCart(product, quantity, instructions);
    if (success) {
      setIsAdded(true);
      setTimeout(() => {
        setIsAdded(false);
        setQuantity(1);
        setInstructions('');
        onClose();
      }, 700);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-fadeIn">
      <Card className="w-full max-w-sm relative border-neutral-700 p-0 overflow-hidden shadow-2xl max-h-[90vh] flex flex-col">
        
        {/* Top Product Image */}
        <div className="relative h-48 w-full bg-brand-surface shrink-0">
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-brand-card via-transparent to-black/40" />

          {/* Close Button */}
          <button
            onClick={onClose}
            className="absolute top-3 right-3 w-8 h-8 rounded-full bg-black/60 backdrop-blur-md flex items-center justify-center text-white hover:text-brand-orange transition-colors"
          >
            <X className="w-4 h-4" />
          </button>

          {/* Favorite Button */}
          <button
            onClick={() => toggleFavorite(product.id)}
            className="absolute top-3 left-3 w-8 h-8 rounded-full bg-black/60 backdrop-blur-md flex items-center justify-center text-white hover:text-brand-orange transition-colors"
          >
            <Heart className={`w-4 h-4 ${isFav ? 'fill-brand-orange text-brand-orange' : ''}`} />
          </button>

          {/* Price Tag */}
          <div className="absolute bottom-3 left-3 bg-brand-black/80 backdrop-blur-md px-3 py-1 rounded-xl border border-neutral-700">
            <span className="text-brand-orange font-extrabold text-base">
              PKR {product.price}
            </span>
          </div>
        </div>

        {/* Scrollable Content */}
        <div className="p-4 space-y-4 overflow-y-auto flex-1">
          <div>
            <div className="flex items-center justify-between gap-2">
              <h2 className="text-lg font-bold text-white leading-tight">
                {product.name}
              </h2>
              {product.isVeg ? (
                <Badge variant="success" size="sm">Veg</Badge>
              ) : (
                <Badge variant="orange" size="sm">Non-Veg</Badge>
              )}
            </div>
            <p className="text-xs text-brand-orange font-medium mt-0.5">
              {product.restaurantName}
            </p>
            <p className="text-xs text-brand-muted mt-2 leading-relaxed">
              {product.description}
            </p>
          </div>

          {/* Special Cooking Instructions */}
          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-brand-muted flex items-center gap-1.5">
              <MessageSquare className="w-3.5 h-3.5 text-brand-orange" />
              Special Instructions (Optional)
            </label>
            <textarea
              rows={2}
              value={instructions}
              onChange={(e) => setInstructions(e.target.value)}
              placeholder="e.g. Mirch kam rakhein, raita aur salad alag se pack karein..."
              className="w-full bg-brand-surface text-brand-text placeholder-neutral-500 text-xs rounded-xl p-3 border border-neutral-800 focus:border-brand-orange focus:ring-1 focus:ring-brand-orange outline-none resize-none"
            />
          </div>

          {/* Quantity Selector */}
          <div className="flex items-center justify-between bg-brand-surface p-3 rounded-xl border border-neutral-800">
            <span className="text-xs font-semibold text-white">Quantity</span>
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => setQuantity(prev => Math.max(1, prev - 1))}
                className="w-8 h-8 rounded-lg bg-brand-card border border-neutral-700 flex items-center justify-center text-white hover:text-brand-orange active:scale-95 transition-all"
              >
                <Minus className="w-3.5 h-3.5" />
              </button>
              <span className="font-extrabold text-sm text-white w-4 text-center">
                {quantity}
              </span>
              <button
                type="button"
                onClick={() => setQuantity(prev => prev + 1)}
                className="w-8 h-8 rounded-lg bg-brand-card border border-neutral-700 flex items-center justify-center text-white hover:text-brand-orange active:scale-95 transition-all"
              >
                <Plus className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Add to Cart Action */}
        <div className="p-4 bg-brand-surface/50 border-t border-neutral-800 shrink-0">
          <Button
            variant="primary"
            size="lg"
            className="w-full justify-between px-5"
            onClick={handleAddToCart}
          >
            <span className="flex items-center gap-2">
              <ShoppingBag className="w-5 h-5" />
              {isAdded ? 'Added to Cart!' : 'Add to Cart'}
            </span>
            <span className="font-bold text-white bg-black/30 px-2.5 py-1 rounded-lg text-xs">
              PKR {totalPrice}
            </span>
          </Button>
        </div>

      </Card>
    </div>
  );
};

export default FoodDetailModal;