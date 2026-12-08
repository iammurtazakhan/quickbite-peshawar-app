import React from 'react';
import Card from '../../components/common/Card';
import Badge from '../../components/common/Badge';
import Button from '../../components/common/Button';
import { ShoppingBag, Clock, ArrowRight, Bike, Eye } from 'lucide-react';
import { useApp } from '../../context/AppContext';

const OrdersScreen = () => {
  const { orders, setTrackingOrder, setActiveTab } = useApp();

  if (orders.length === 0) {
    return (
      <div className="text-center py-16 bg-brand-card rounded-3xl border border-neutral-800 p-6 space-y-4">
        <div className="w-16 h-16 rounded-2xl bg-brand-surface border border-neutral-700 flex items-center justify-center mx-auto text-brand-muted">
          <ShoppingBag className="w-8 h-8 opacity-40" />
        </div>
        <h2 className="text-lg font-bold text-white">Koi Order Nahi Mila</h2>
        <p className="text-xs text-brand-muted max-w-xs mx-auto">
          Aap ne abhi tak koi order place nahi kiya. Peshawar ke mashhoor restaurants se lazeez khana order karein.
        </p>
        <Button
          variant="primary"
          size="md"
          icon={ArrowRight}
          onClick={() => setActiveTab('explore')}
        >
          Order Food Now
        </Button>
      </div>
    );
  }

  return (
    <div className="space-y-4 pb-6">
      
      {/* Title */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-bold text-white">Your Orders</h1>
          <p className="text-xs text-brand-muted">Track live food deliveries in Peshawar</p>
        </div>
        <span className="text-xs font-mono font-semibold text-brand-orange bg-brand-orange/10 px-2.5 py-1 rounded-xl border border-brand-orange/20">
          {orders.length} Total
        </span>
      </div>

      {/* Orders List */}
      <div className="space-y-3.5">
        {orders.map((order) => {
          const isDelivered = order.status === 'Delivered';

          return (
            <Card key={order.id} className="space-y-3 border-neutral-800/90 hover:border-neutral-700 transition-colors">
              
              {/* Order Header */}
              <div className="flex items-center justify-between border-b border-neutral-800/80 pb-2.5">
                <div>
                  <span className="text-[10px] font-mono text-brand-muted uppercase font-bold tracking-wider">
                    {order.id}
                  </span>
                  <h3 className="font-bold text-white text-sm mt-0.5">
                    {order.restaurantName}
                  </h3>
                </div>

                <Badge 
                  variant={isDelivered ? 'success' : 'orange'} 
                  size="sm"
                >
                  {order.status}
                </Badge>
              </div>

              {/* Items Summary */}
              <div className="text-xs text-brand-muted space-y-1">
                {order.items.map((item, idx) => (
                  <div key={idx} className="flex justify-between items-center">
                    <span className="truncate pr-2">{item.quantity}x {item.name}</span>
                    <span className="text-white shrink-0 font-medium">PKR {item.price * item.quantity}</span>
                  </div>
                ))}
              </div>

              {/* Order Meta & Track Button */}
              <div className="pt-2.5 border-t border-neutral-800/80 flex items-center justify-between text-xs">
                <div>
                  <div className="flex items-center gap-1 text-[11px] text-brand-muted">
                    <Clock className="w-3.5 h-3.5 text-brand-orange" />
                    <span>{order.orderedAt}</span>
                  </div>
                  <div className="font-extrabold text-brand-orange text-sm mt-0.5">
                    PKR {order.totalAmount} <span className="text-[10px] text-brand-muted font-normal">(COD)</span>
                  </div>
                </div>

                {/* Track Button */}
                <Button
                  variant={isDelivered ? 'secondary' : 'primary'}
                  size="sm"
                  icon={isDelivered ? Eye : Bike}
                  onClick={() => setTrackingOrder(order)}
                >
                  {isDelivered ? 'View Details' : 'Track Order'}
                </Button>
              </div>

            </Card>
          );
        })}
      </div>

    </div>
  );
};

export default OrdersScreen;