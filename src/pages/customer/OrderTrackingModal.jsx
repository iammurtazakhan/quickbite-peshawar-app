import React from 'react';
import Card from '../../components/common/Card';
import Badge from '../../components/common/Badge';
import Button from '../../components/common/Button';
import { 
  X, 
  CheckCircle2, 
  Clock, 
  ChefHat, 
  Bike, 
  MapPin, 
  Phone, 
  FastForward,
  Sparkles,
  ShoppingBag
} from 'lucide-react';
import { useApp } from '../../context/AppContext';

const OrderTrackingModal = ({ order, isOpen, onClose }) => {
  const { advanceOrderStatus } = useApp();

  if (!isOpen || !order) return null;

  // 5 Status Steps Definition
  const steps = [
    { title: 'Order Placed', desc: 'Order received by QuickBite', icon: Clock },
    { title: 'Restaurant Accepted', desc: 'Kitchen acknowledged order', icon: CheckCircle2 },
    { title: 'Preparing', desc: 'Chef is cooking your fresh food', icon: ChefHat },
    { title: 'Out for Delivery', desc: 'Restaurant rider is on the way', icon: Bike },
    { title: 'Delivered', desc: 'Order delivered & COD cash collected', icon: CheckCircle2 },
  ];

  const currentStepIndex = steps.findIndex(s => s.title.toLowerCase() === order.status.toLowerCase());
  const activeIndex = currentStepIndex === -1 ? 0 : currentStepIndex;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-0 sm:p-4 bg-black/85 backdrop-blur-md animate-fadeIn">
      <div className="w-full max-w-md h-full sm:h-auto max-h-[92vh] bg-brand-card sm:rounded-3xl border border-neutral-800 flex flex-col overflow-hidden shadow-2xl">
        
        {/* 1. Header */}
        <div className="p-4 border-b border-neutral-800 flex items-center justify-between bg-brand-surface/40 shrink-0">
          <div>
            <div className="flex items-center gap-2">
              <span className="text-[10px] font-mono font-bold text-brand-orange bg-brand-orange/10 px-2 py-0.5 rounded-md border border-brand-orange/30 uppercase">
                {order.id}
              </span>
              <span className="text-xs text-brand-muted">• {order.orderedAt}</span>
            </div>
            <h2 className="text-base font-bold text-white mt-1">
              {order.restaurantName}
            </h2>
          </div>

          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-neutral-800 text-brand-muted hover:text-white flex items-center justify-center transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* 2. Scrollable Tracking Timeline */}
        <div className="p-5 overflow-y-auto space-y-6 flex-1">
          
          {/* Estimated Time Banner */}
          <div className="bg-gradient-to-r from-brand-orange/20 to-brand-surface p-4 rounded-2xl border border-brand-orange/30 flex items-center justify-between">
            <div>
              <span className="text-[10px] font-bold uppercase text-brand-orange tracking-wider">
                ESTIMATED ARRIVAL
              </span>
              <div className="text-xl font-extrabold text-white mt-0.5">
                25 - 35 Mins
              </div>
              <p className="text-[11px] text-brand-muted mt-0.5">
                Delivering to: {order.deliveryAddress}
              </p>
            </div>
            <div className="w-12 h-12 rounded-2xl bg-brand-orange/20 border border-brand-orange/40 flex items-center justify-center text-brand-orange">
              <Bike className="w-7 h-7 animate-bounce" />
            </div>
          </div>

          {/* 3. Status Stepper */}
          <div className="space-y-4 pl-2">
            <h3 className="text-xs font-bold uppercase tracking-wider text-brand-muted">
              Live Order Progress
            </h3>

            <div className="relative pl-6 space-y-6 before:absolute before:left-[11px] before:top-2 before:bottom-2 before:w-0.5 before:bg-neutral-800">
              {steps.map((step, idx) => {
                const isPassed = idx <= activeIndex;
                const isCurrent = idx === activeIndex;
                const Icon = step.icon;

                return (
                  <div key={idx} className="relative flex items-start gap-3">
                    {/* Circle Node */}
                    <div 
                      className={`absolute -left-[23px] w-6 h-6 rounded-full flex items-center justify-center text-xs transition-all ${
                        isCurrent
                          ? 'bg-brand-orange text-white ring-4 ring-brand-orange/20 scale-110 shadow-lg shadow-brand-orange/40'
                          : isPassed
                          ? 'bg-brand-success text-white'
                          : 'bg-neutral-800 text-neutral-500'
                      }`}
                    >
                      <Icon className="w-3.5 h-3.5" />
                    </div>

                    {/* Step Info */}
                    <div className="min-w-0 pt-0.5">
                      <div className="flex items-center gap-2">
                        <h4 className={`text-xs font-bold ${isCurrent ? 'text-brand-orange' : isPassed ? 'text-white' : 'text-neutral-500'}`}>
                          {step.title}
                        </h4>
                        {isCurrent && (
                          <Badge variant="orange" size="sm" className="text-[9px]">Active</Badge>
                        )}
                      </div>
                      <p className="text-[11px] text-brand-muted mt-0.5">
                        {step.desc}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* 4. Order Summary Card */}
          <Card className="p-3.5 border-neutral-800/80 space-y-2.5">
            <h4 className="text-xs font-bold uppercase tracking-wider text-brand-muted flex items-center gap-1.5">
              <ShoppingBag className="w-3.5 h-3.5 text-brand-orange" />
              Order Items ({order.items.length})
            </h4>

            <div className="divide-y divide-neutral-800 text-xs">
              {order.items.map((item, i) => (
                <div key={i} className="py-2 flex justify-between items-center">
                  <div>
                    <span className="font-semibold text-white">{item.quantity}x {item.name}</span>
                    {item.instructions && (
                      <p className="text-[10px] text-brand-orange">Note: "{item.instructions}"</p>
                    )}
                  </div>
                  <span className="text-brand-muted">PKR {item.price * item.quantity}</span>
                </div>
              ))}
            </div>

            <div className="pt-2 border-t border-neutral-800 flex justify-between items-center text-xs font-bold">
              <span className="text-brand-muted">Cash on Delivery Total:</span>
              <span className="text-brand-orange text-sm font-extrabold">PKR {order.totalAmount}</span>
            </div>
          </Card>

          {/* 5. Testing Simulator Control */}
          <div className="bg-brand-surface/60 p-3.5 rounded-2xl border border-neutral-800 space-y-2">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-1.5 text-xs font-bold text-white">
                <Sparkles className="w-3.5 h-3.5 text-brand-orange" />
                Status Simulator (Testing)
              </div>
              <span className="text-[10px] text-brand-muted">Phase 5 Feature</span>
            </div>
            <p className="text-[11px] text-brand-muted">
              Click to advance the order to the next workflow stage:
            </p>
            <Button
              variant="outline"
              size="sm"
              icon={FastForward}
              className="w-full text-xs"
              onClick={() => advanceOrderStatus(order.id)}
              disabled={activeIndex >= steps.length - 1}
            >
              {activeIndex >= steps.length - 1 ? 'Order Already Delivered!' : 'Simulate Next Step (Advance Status)'}
            </Button>
          </div>

        </div>

        {/* 6. Footer Support */}
        <div className="p-4 bg-brand-surface/40 border-t border-neutral-800 flex items-center justify-between shrink-0">
          <div className="text-[11px] text-brand-muted">
            Need help with your delivery?
          </div>
          <button
            onClick={() => alert(`Calling ${order.restaurantName} dispatch rider...`)}
            className="flex items-center gap-1.5 text-xs text-brand-orange font-bold hover:underline"
          >
            <Phone className="w-3.5 h-3.5" /> Call Restaurant
          </button>
        </div>

      </div>
    </div>
  );
};

export default OrderTrackingModal;