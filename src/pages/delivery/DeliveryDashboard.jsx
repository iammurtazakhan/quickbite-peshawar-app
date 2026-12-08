import React, { useState } from 'react';
import Card from '../../components/common/Card';
import Button from '../../components/common/Button';
import Badge from '../../components/common/Badge';
import { 
  Bike, 
  MapPin, 
  Phone, 
  User, 
  CheckCircle2, 
  Clock, 
  Banknote, 
  Package, 
  Navigation,
  ArrowRight,
  ShieldCheck,
  Wallet
} from 'lucide-react';
import { useApp } from '../../context/AppContext';

const DeliveryDashboard = () => {
  const { 
    orders, 
    restaurantStaff, 
    updateRestaurantOrderStatus 
  } = useApp();

  // Active Rider: Kamran Ali (Dedicated to Khyber Shinwari Tikka)
  const currentRider = restaurantStaff[0] || {
    id: 'rider-1',
    name: 'Kamran Ali',
    phone: '0312-9876543',
    bikeNo: 'PSH-4122',
    restaurantName: 'Khyber Shinwari Tikka',
    restaurantId: 'rest-1'
  };

  const [activeTab, setActiveTab] = useState('assigned'); // 'assigned' | 'completed'

  // Orders assigned to this rider or available for pickup from his restaurant
  const assignedOrders = orders.filter(o => 
    o.restaurantId === currentRider.restaurantId && 
    (o.status === 'Ready for Pickup' || o.status === 'Out for Delivery')
  );

  // Completed orders delivered by this rider
  const completedOrders = orders.filter(o => 
    o.restaurantId === currentRider.restaurantId && 
    o.status === 'Delivered'
  );

  // Total COD Cash in Rider's Pocket to return to restaurant
  const totalCashInHand = completedOrders.reduce((sum, o) => sum + o.totalAmount, 0);

  return (
    <div className="space-y-5 pb-20 max-w-md mx-auto pt-2">
      
      {/* 1. RIDER PROFILE CARD */}
      <div className="bg-gradient-to-r from-neutral-900 via-brand-card to-neutral-900 border border-neutral-800 rounded-3xl p-4 sm:p-5 shadow-2xl relative overflow-hidden">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3.5">
            <div className="w-13 h-13 rounded-2xl bg-brand-orange flex items-center justify-center text-white shadow-lg shadow-brand-orange/30 shrink-0">
              <Bike className="w-7 h-7" />
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <span className="text-[10px] font-extrabold uppercase bg-brand-orange/20 text-brand-orange px-2 py-0.5 rounded-md border border-brand-orange/30">
                  RESTAURANT FLEET
                </span>
                <span className="text-[10px] text-brand-success font-bold flex items-center gap-0.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-brand-success animate-pulse" /> Online
                </span>
              </div>
              <h2 className="text-base font-extrabold text-white mt-1">
                {currentRider.name}
              </h2>
              <div className="flex items-center gap-2 text-xs text-brand-muted mt-0.5">
                <span className="text-white font-medium">{currentRider.bikeNo}</span>
                <span>•</span>
                <span className="text-brand-orange truncate font-medium">Khyber Shinwari Tikka</span>
              </div>
            </div>
          </div>
        </div>

        {/* 2. CASH IN HAND WALLET (COD COLLECTIONS) */}
        <div className="grid grid-cols-2 gap-2.5 mt-4 pt-3.5 border-t border-neutral-800">
          <div className="bg-brand-surface/70 p-3 rounded-2xl border border-neutral-800">
            <div className="flex items-center gap-1 text-[10px] text-brand-muted uppercase font-bold">
              <Wallet className="w-3.5 h-3.5 text-emerald-400" />
              <span>COD Cash in Hand</span>
            </div>
            <div className="text-sm font-black text-emerald-400 mt-1">
              PKR {totalCashInHand}
            </div>
          </div>

          <div className="bg-brand-surface/70 p-3 rounded-2xl border border-neutral-800">
            <div className="flex items-center gap-1 text-[10px] text-brand-muted uppercase font-bold">
              <Package className="w-3.5 h-3.5 text-brand-orange" />
              <span>Active Tasks</span>
            </div>
            <div className="text-sm font-black text-brand-orange mt-1">
              {assignedOrders.length} Pending
            </div>
          </div>
        </div>
      </div>

      {/* 3. TABS: ACTIVE DELIVERIES vs COMPLETED */}
      <div className="flex gap-2 border-b border-neutral-800 pb-2">
        <button
          onClick={() => setActiveTab('assigned')}
          className={`flex-1 flex items-center justify-center gap-1.5 text-xs font-bold py-2 rounded-xl transition-all ${
            activeTab === 'assigned'
              ? 'bg-brand-orange text-white shadow-md shadow-brand-orange/20'
              : 'bg-brand-surface text-brand-muted hover:text-white'
          }`}
        >
          <Navigation className="w-3.5 h-3.5" />
          <span>Active Tasks ({assignedOrders.length})</span>
        </button>

        <button
          onClick={() => setActiveTab('completed')}
          className={`flex-1 flex items-center justify-center gap-1.5 text-xs font-bold py-2 rounded-xl transition-all ${
            activeTab === 'completed'
              ? 'bg-brand-orange text-white shadow-md shadow-brand-orange/20'
              : 'bg-brand-surface text-brand-muted hover:text-white'
          }`}
        >
          <CheckCircle2 className="w-3.5 h-3.5" />
          <span>Delivered ({completedOrders.length})</span>
        </button>
      </div>

      {/* ======================================================== */}
      {/* ACTIVE TASKS QUEUE */}
      {/* ======================================================== */}
      {activeTab === 'assigned' && (
        <div className="space-y-4">
          {assignedOrders.length === 0 ? (
            <div className="text-center py-16 bg-brand-card rounded-2xl border border-neutral-800 p-6 space-y-2">
              <Package className="w-10 h-10 text-brand-muted mx-auto mb-2 opacity-40" />
              <h3 className="font-bold text-white text-sm">Koi Active Task Nahi Hai</h3>
              <p className="text-xs text-brand-muted max-w-xs mx-auto">
                Jab Khyber Shinwari kitchen order pack karega, wo yahan pickup ke liye show hoga.
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              {assignedOrders.map(order => {
                const isReadyForPickup = order.status === 'Ready for Pickup';
                const isOutForDelivery = order.status === 'Out for Delivery';

                return (
                  <Card key={order.id} className="p-4 border-neutral-800 space-y-3.5">
                    
                    {/* Order Head */}
                    <div className="flex items-center justify-between border-b border-neutral-800 pb-2.5">
                      <div>
                        <span className="font-mono text-xs font-black text-brand-orange">
                          {order.id}
                        </span>
                        <div className="text-xs font-bold text-white mt-0.5">
                          {order.restaurantName}
                        </div>
                      </div>

                      <Badge 
                        variant={isOutForDelivery ? 'orange' : 'warning'} 
                        size="md"
                      >
                        {order.status}
                      </Badge>
                    </div>

                    {/* Customer Info & Direct Call Action */}
                    <div className="bg-brand-surface p-3.5 rounded-2xl border border-neutral-800 space-y-2">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <User className="w-4 h-4 text-brand-muted" />
                          <span className="text-xs font-bold text-white">
                            {order.customerName || 'Murtaza Khan'}
                          </span>
                        </div>

                        {/* Call Customer Button */}
                        <a
                          href={`tel:${order.customerPhone || '03251875391'}`}
                          className="flex items-center gap-1.5 bg-emerald-600/20 text-emerald-400 border border-emerald-500/30 px-2.5 py-1 rounded-lg text-xs font-bold hover:bg-emerald-600/30 transition-all"
                        >
                          <Phone className="w-3.5 h-3.5" />
                          <span>Call ({order.customerPhone || '03251875391'})</span>
                        </a>
                      </div>

                      {/* Dropoff Address */}
                      <div className="flex items-start gap-2 pt-1 border-t border-neutral-800/80">
                        <MapPin className="w-4 h-4 text-brand-orange shrink-0 mt-0.5" />
                        <p className="text-xs text-neutral-200 font-medium">
                          {order.deliveryAddress}
                        </p>
                      </div>
                    </div>

                    {/* Food Items Preview */}
                    <div className="text-xs text-brand-muted space-y-1">
                      {order.items && order.items.map((item, idx) => (
                        <div key={idx} className="flex justify-between">
                          <span>{item.quantity}x {item.name}</span>
                          <span className="text-white">PKR {item.price * item.quantity}</span>
                        </div>
                      ))}
                    </div>

                    {/* COD Amount to Collect */}
                    <div className="p-3 bg-brand-orange/10 border border-brand-orange/30 rounded-xl flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <Banknote className="w-5 h-5 text-brand-orange" />
                        <div>
                          <span className="text-[10px] text-brand-muted uppercase font-bold block">Cash on Delivery to Collect</span>
                          <span className="text-xs font-semibold text-white">Collect from customer upon delivery</span>
                        </div>
                      </div>
                      <span className="text-base font-black text-brand-orange">
                        PKR {order.totalAmount}
                      </span>
                    </div>

                    {/* RIDER ACTION BUTTONS */}
                    <div className="pt-1">
                      {isReadyForPickup && (
                        <Button
                          variant="primary"
                          size="md"
                          className="w-full bg-yellow-500 hover:bg-yellow-600 text-black font-extrabold"
                          icon={Package}
                          onClick={() => updateRestaurantOrderStatus(order.id, 'Out for Delivery', `${currentRider.name} (${currentRider.bikeNo})`)}
                        >
                          Pick Up from Kitchen (Start Ride)
                        </Button>
                      )}

                      {isOutForDelivery && (
                        <Button
                          variant="primary"
                          size="md"
                          className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold shadow-lg shadow-emerald-600/30 py-3"
                          icon={CheckCircle2}
                          onClick={() => updateRestaurantOrderStatus(order.id, 'Delivered', `${currentRider.name} (${currentRider.bikeNo})`)}
                        >
                          Collect Cash (PKR {order.totalAmount}) & Complete Delivery
                        </Button>
                      )}
                    </div>

                  </Card>
                );
              })}
            </div>
          )}
        </div>
      )}

      {/* ======================================================== */}
      {/* COMPLETED DELIVERIES HISTORY */}
      {/* ======================================================== */}
      {activeTab === 'completed' && (
        <div className="space-y-3">
          {completedOrders.length === 0 ? (
            <div className="text-center py-16 bg-brand-card rounded-2xl border border-neutral-800 p-6 space-y-2">
              <CheckCircle2 className="w-10 h-10 text-brand-muted mx-auto mb-2 opacity-40" />
              <h3 className="font-bold text-white text-sm">Koi Completed Delivery Nahi</h3>
              <p className="text-xs text-brand-muted">Aapki deliver ki gayi orders yahan show hongi.</p>
            </div>
          ) : (
            completedOrders.map(order => (
              <Card key={order.id} className="p-3.5 border-neutral-800 space-y-2">
                <div className="flex items-center justify-between border-b border-neutral-800 pb-2">
                  <div>
                    <span className="font-mono text-xs font-bold text-brand-orange">{order.id}</span>
                    <div className="text-xs font-bold text-white mt-0.5">{order.restaurantName}</div>
                  </div>
                  <Badge variant="success" size="sm">Delivered & Paid</Badge>
                </div>

                <div className="flex justify-between items-center text-xs text-brand-muted">
                  <span>Customer: <strong className="text-white">{order.customerName}</strong></span>
                  <span className="font-bold text-emerald-400 text-sm">PKR {order.totalAmount} (Cash)</span>
                </div>

                <div className="text-[11px] text-brand-muted truncate">
                  📍 {order.deliveryAddress}
                </div>
              </Card>
            ))
          )}
        </div>
      )}

    </div>
  );
};

export default DeliveryDashboard;