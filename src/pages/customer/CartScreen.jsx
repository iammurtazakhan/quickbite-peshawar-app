import React, { useState } from 'react';
import Card from '../../components/common/Card';
import Button from '../../components/common/Button';
import Badge from '../../components/common/Badge';
import { 
  ShoppingBag, 
  Trash2, 
  Plus, 
  Minus, 
  MapPin, 
  Bike, 
  AlertCircle, 
  Banknote, 
  ArrowRight, 
  ChevronRight,
  ClipboardCheck
} from 'lucide-react';
import { useApp } from '../../context/AppContext';

const CartScreen = ({ onOpenLocation, onOpenAuth, onOpenCheckout }) => {
  const { 
    cartItems, 
    cartRestaurant, 
    updateCartQuantity, 
    removeFromCart, 
    clearCart,
    subtotal, 
    deliveryFee, 
    grandTotal, 
    currentAddress, 
    user, 
    setActiveTab 
  } = useApp();

  // Agar cart khali hai
  if (cartItems.length === 0) {
    return (
      <div className="text-center py-16 bg-brand-card rounded-3xl border border-neutral-800 p-6 space-y-4">
        <div className="w-16 h-16 rounded-2xl bg-brand-surface border border-neutral-700 flex items-center justify-center mx-auto text-brand-muted">
          <ShoppingBag className="w-8 h-8 opacity-40" />
        </div>
        <h2 className="text-lg font-bold text-white">Aapka Cart Khali Hai</h2>
        <p className="text-xs text-brand-muted max-w-xs mx-auto">
          Peshawar ke mashhoor Shinwari, Chapli Kabab aur Burgers explore karein aur order karein.
        </p>
        <Button
          variant="primary"
          size="md"
          icon={ArrowRight}
          onClick={() => setActiveTab('explore')}
        >
          Explore Food in Peshawar
        </Button>
      </div>
    );
  }

  // Min order check
  const isMinOrderMet = !cartRestaurant?.minOrder || subtotal >= cartRestaurant.minOrder;

  const handleProceedToCheckout = () => {
    if (!user.isLoggedIn) {
      onOpenAuth();
      return;
    }

    if (!isMinOrderMet) {
      alert(`Is restaurant ka minimum order PKR ${cartRestaurant.minOrder} hai.`);
      return;
    }

    // Opens the full Address & Contact Checkout page
    onOpenCheckout();
  };

  return (
    <div className="space-y-5 pb-6">

      {/* 1. Header with Restaurant Name & Clear Cart */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-bold text-white">Your Cart</h1>
          <p className="text-xs text-brand-orange font-semibold">
            {cartRestaurant?.name}
          </p>
        </div>
        <button
          onClick={clearCart}
          className="text-xs text-brand-error hover:underline flex items-center gap-1 font-medium"
        >
          <Trash2 className="w-3.5 h-3.5" /> Clear All
        </button>
      </div>

      {/* 2. Cart Items List */}
      <div className="space-y-2.5">
        {cartItems.map((item) => (
          <Card key={item.id} className="p-3 border-neutral-800/90 flex items-center justify-between gap-3">
            <div className="flex-1 min-w-0">
              <h4 className="text-sm font-bold text-white truncate">{item.name}</h4>
              <span className="text-xs font-semibold text-brand-orange">
                PKR {item.price}
              </span>
              {item.instructions && (
                <p className="text-[10px] text-brand-muted truncate mt-0.5">
                  Note: "{item.instructions}"
                </p>
              )}
            </div>

            {/* Quantity Controller */}
            <div className="flex items-center gap-2 shrink-0">
              <div className="flex items-center bg-brand-surface rounded-xl border border-neutral-700 p-1">
                <button
                  onClick={() => updateCartQuantity(item.id, -1)}
                  className="w-7 h-7 rounded-lg bg-brand-card flex items-center justify-center text-white hover:text-brand-orange active:scale-95 transition-all"
                >
                  <Minus className="w-3 h-3" />
                </button>
                <span className="w-6 text-center text-xs font-bold text-white">
                  {item.quantity}
                </span>
                <button
                  onClick={() => updateCartQuantity(item.id, 1)}
                  className="w-7 h-7 rounded-lg bg-brand-card flex items-center justify-center text-white hover:text-brand-orange active:scale-95 transition-all"
                >
                  <Plus className="w-3 h-3" />
                </button>
              </div>

              <button
                onClick={() => removeFromCart(item.id)}
                className="w-8 h-8 rounded-xl bg-brand-error/10 text-brand-error flex items-center justify-center hover:bg-brand-error/20 transition-colors"
                title="Remove item"
              >
                <Trash2 className="w-3.5 h-3.5" />
              </button>
            </div>
          </Card>
        ))}
      </div>

      {/* 3. Delivery Area Preview */}
      <div className="space-y-1.5">
        <label className="text-xs font-bold uppercase tracking-wider text-brand-muted">
          Delivery Area (Peshawar)
        </label>
        <Card 
          onClick={onOpenLocation} 
          hoverable 
          className="flex items-center justify-between p-3.5 border-neutral-800"
        >
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-9 h-9 rounded-xl bg-brand-orange/10 border border-brand-orange/30 flex items-center justify-center text-brand-orange shrink-0">
              <MapPin className="w-4 h-4" />
            </div>
            <div className="min-w-0">
              <div className="text-xs font-bold text-white truncate">{currentAddress}</div>
              <div className="text-[10px] text-brand-muted">House & Street details enter in next step</div>
            </div>
          </div>
          <ChevronRight className="w-4 h-4 text-brand-muted shrink-0" />
        </Card>
      </div>

      {/* 4. Payment Method Notice */}
      <Card className="p-3.5 border-neutral-800 flex items-center justify-between bg-gradient-to-r from-brand-card to-brand-surface">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400">
            <Banknote className="w-5 h-5" />
          </div>
          <div>
            <div className="text-xs font-bold text-white">Cash on Delivery (COD)</div>
            <div className="text-[10px] text-brand-muted">Pay restaurant rider upon food arrival</div>
          </div>
        </div>
        <Badge variant="success" size="sm">Active</Badge>
      </Card>

      {/* 5. Minimum Order Warning */}
      {!isMinOrderMet && (
        <div className="flex items-center gap-2 bg-yellow-500/10 border border-yellow-500/30 text-yellow-500 text-xs p-3 rounded-xl">
          <AlertCircle className="w-4 h-4 shrink-0" />
          <span>
            {cartRestaurant.name} requires minimum order of <strong>PKR {cartRestaurant.minOrder}</strong>. 
            (Add PKR {cartRestaurant.minOrder - subtotal} more).
          </span>
        </div>
      )}

      {/* 6. Bill Summary Breakdown */}
      <Card className="space-y-2.5 p-4 border-neutral-800">
        <h3 className="text-xs font-bold uppercase tracking-wider text-brand-muted border-b border-neutral-800 pb-2">
          Bill Details
        </h3>

        <div className="flex justify-between text-xs text-brand-muted">
          <span>Items Subtotal</span>
          <span className="text-white font-medium">PKR {subtotal}</span>
        </div>

        <div className="flex justify-between text-xs text-brand-muted">
          <span className="flex items-center gap-1">
            <Bike className="w-3.5 h-3.5 text-brand-orange" />
            Restaurant Delivery Fee
          </span>
          <span className="text-white font-medium">PKR {deliveryFee}</span>
        </div>

        <div className="flex justify-between text-xs text-brand-muted">
          <span>Platform Service Fee</span>
          <span className="text-brand-success font-semibold">FREE</span>
        </div>

        <div className="pt-2 border-t border-neutral-800 flex justify-between items-center text-sm font-bold">
          <span className="text-white">To Pay (COD)</span>
          <span className="text-brand-orange text-base font-extrabold">
            PKR {grandTotal}
          </span>
        </div>
      </Card>

      {/* 7. Proceed to Checkout Button */}
      <Button
        variant="primary"
        size="lg"
        className="w-full justify-between px-6 py-4"
        disabled={!isMinOrderMet}
        onClick={handleProceedToCheckout}
      >
        <span className="flex items-center gap-2 text-sm font-bold">
          <ClipboardCheck className="w-5 h-5" />
          Proceed to Checkout
        </span>
        <span className="bg-black/30 px-3 py-1 rounded-xl text-xs font-extrabold">
          PKR {grandTotal}
        </span>
      </Button>

    </div>
  );
};

export default CartScreen;