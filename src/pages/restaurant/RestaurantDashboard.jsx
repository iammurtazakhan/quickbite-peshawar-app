import React, { useState } from 'react';
import Card from '../../components/common/Card';
import Button from '../../components/common/Button';
import Badge from '../../components/common/Badge';
import Input from '../../components/common/Input';
import { 
  Store, 
  ShoppingBag, 
  TrendingUp, 
  Clock, 
  ChefHat, 
  Bike, 
  CheckCircle2, 
  XCircle, 
  Plus, 
  UtensilsCrossed, 
  Phone, 
  MapPin, 
  ToggleLeft, 
  ToggleRight, 
  Sparkles,
  UserCheck
} from 'lucide-react';
import { useApp } from '../../context/AppContext';

const RestaurantDashboard = () => {
  const { 
    restaurants, 
    products, 
    orders, 
    restaurantStaff,
    ownerRestaurantId, 
    setOwnerRestaurantId,
    updateRestaurantOrderStatus,
    toggleFoodAvailability,
    addNewProductToMenu,
    updateRestaurantSettings 
  } = useApp();

  const [activeTab, setActiveTab] = useState('orders'); // 'orders' | 'menu' | 'settings'
  const [orderFilter, setOrderFilter] = useState('all'); // 'all' | 'pending' | 'preparing' | 'ready' | 'delivered'
  
  // New Dish Modal State
  const [isAddDishOpen, setIsAddDishOpen] = useState(false);
  const [dishName, setDishName] = useState('');
  const [dishPrice, setDishPrice] = useState('');
  const [dishDesc, setDishDesc] = useState('');
  const [dishCategory, setDishCategory] = useState('cat-bbq');

  // Currently managed restaurant
  const currentRest = restaurants.find(r => r.id === ownerRestaurantId) || restaurants[0];

  // Orders belonging to this restaurant
  const restaurantOrders = orders.filter(o => o.restaurantId === ownerRestaurantId);

  // Products belonging to this restaurant
  const restaurantProducts = products.filter(p => p.restaurantId === ownerRestaurantId);

  // Dedicated delivery fleet for this restaurant
  const availableRiders = restaurantStaff.filter(s => s.restaurantId === ownerRestaurantId);

  // Calculate Today's Business
  const totalRevenue = restaurantOrders
    .filter(o => o.status !== 'Rejected' && o.status !== 'Cancelled')
    .reduce((sum, o) => sum + o.totalAmount, 0);

  const pendingCount = restaurantOrders.filter(o => o.status === 'Order Placed').length;

  // Filtered orders
  const filteredOrders = restaurantOrders.filter(o => {
    if (orderFilter === 'pending') return o.status === 'Order Placed';
    if (orderFilter === 'preparing') return o.status === 'Preparing';
    if (orderFilter === 'ready') return o.status === 'Ready for Pickup' || o.status === 'Out for Delivery';
    if (orderFilter === 'delivered') return o.status === 'Delivered';
    return true;
  });

  const handleCreateDish = (e) => {
    e.preventDefault();
    if (!dishName || !dishPrice) return;

    addNewProductToMenu({
      name: dishName,
      price: Number(dishPrice),
      description: dishDesc || 'Freshly prepared Peshawari specialty.',
      category: dishCategory,
      image: 'https://images.unsplash.com/photo-1544025162-d76694265947?w=500&auto=format&fit=crop&q=80',
    });

    setDishName('');
    setDishPrice('');
    setDishDesc('');
    setIsAddDishOpen(false);
  };

  return (
    <div className="space-y-6 pb-20 max-w-2xl mx-auto pt-2">
      
      {/* 1. RESTAURANT OWNER HEADER & SWITCHER */}
      <div className="bg-gradient-to-r from-brand-card via-brand-surface to-brand-card border border-neutral-800 rounded-3xl p-4 sm:p-5 shadow-xl">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          
          <div className="flex items-center gap-3.5">
            <div className="w-14 h-14 rounded-2xl bg-brand-orange flex items-center justify-center text-white font-extrabold text-2xl shadow-lg shadow-brand-orange/30 shrink-0">
              <Store className="w-7 h-7" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-[10px] font-extrabold uppercase bg-brand-orange/20 text-brand-orange px-2 py-0.5 rounded-md border border-brand-orange/30">
                  RESTAURANT PORTAL
                </span>
                <span className={`text-[10px] font-bold px-2 py-0.5 rounded-md ${currentRest.isOpen ? 'bg-emerald-500/20 text-emerald-400' : 'bg-red-500/20 text-red-400'}`}>
                  {currentRest.isOpen ? 'OPEN FOR ORDERS' : 'CLOSED'}
                </span>
              </div>
              
              {/* Restaurant Selector Dropdown */}
              <select
                value={ownerRestaurantId}
                onChange={(e) => setOwnerRestaurantId(e.target.value)}
                className="bg-transparent text-white font-black text-lg sm:text-xl outline-none cursor-pointer mt-1 hover:text-brand-orange transition-colors"
              >
                {restaurants.map(r => (
                  <option key={r.id} value={r.id} className="bg-brand-card text-white">
                    {r.name}
                  </option>
                ))}
              </select>

              <div className="flex items-center gap-1.5 text-xs text-brand-muted mt-0.5">
                <MapPin className="w-3.5 h-3.5 text-brand-orange shrink-0" />
                <span>{currentRest.area}</span>
              </div>
            </div>
          </div>

          {/* Quick Toggle Store Open/Close */}
          <button
            onClick={() => updateRestaurantSettings(currentRest.id, { isOpen: !currentRest.isOpen })}
            className="flex items-center justify-center gap-2 px-3.5 py-2 rounded-xl bg-brand-card border border-neutral-700 text-xs font-semibold text-white hover:border-brand-orange transition-all"
          >
            {currentRest.isOpen ? (
              <>
                <ToggleRight className="w-5 h-5 text-emerald-400" />
                <span>Accepting Orders</span>
              </>
            ) : (
              <>
                <ToggleLeft className="w-5 h-5 text-brand-muted" />
                <span>Store Closed</span>
              </>
            )}
          </button>
        </div>

        {/* 2. TODAY'S SALES & ORDERS STATS */}
        <div className="grid grid-cols-3 gap-2 sm:gap-3 mt-5 pt-4 border-t border-neutral-800">
          <div className="bg-brand-card/90 p-3 rounded-2xl border border-neutral-800 text-center">
            <span className="text-[10px] text-brand-muted uppercase font-bold">Revenue</span>
            <div className="text-sm sm:text-base font-extrabold text-brand-orange mt-0.5">
              PKR {totalRevenue}
            </div>
          </div>

          <div className="bg-brand-card/90 p-3 rounded-2xl border border-neutral-800 text-center">
            <span className="text-[10px] text-brand-muted uppercase font-bold">Total Orders</span>
            <div className="text-sm sm:text-base font-extrabold text-white mt-0.5">
              {restaurantOrders.length}
            </div>
          </div>

          <div className="bg-brand-card/90 p-3 rounded-2xl border border-neutral-800 text-center">
            <span className="text-[10px] text-brand-muted uppercase font-bold">Pending</span>
            <div className={`text-sm sm:text-base font-extrabold mt-0.5 ${pendingCount > 0 ? 'text-yellow-400 animate-pulse' : 'text-emerald-400'}`}>
              {pendingCount} New
            </div>
          </div>
        </div>

      </div>

      {/* 3. NAVIGATION TABS */}
      <div className="flex gap-2 border-b border-neutral-800 pb-2">
        <button
          onClick={() => setActiveTab('orders')}
          className={`flex items-center gap-2 text-xs font-bold px-4 py-2 rounded-xl transition-all ${
            activeTab === 'orders'
              ? 'bg-brand-orange text-white shadow-md shadow-brand-orange/20'
              : 'bg-brand-surface text-brand-muted hover:text-white'
          }`}
        >
          <ShoppingBag className="w-4 h-4" />
          <span>Live Kitchen Orders ({restaurantOrders.length})</span>
        </button>

        <button
          onClick={() => setActiveTab('menu')}
          className={`flex items-center gap-2 text-xs font-bold px-4 py-2 rounded-xl transition-all ${
            activeTab === 'menu'
              ? 'bg-brand-orange text-white shadow-md shadow-brand-orange/20'
              : 'bg-brand-surface text-brand-muted hover:text-white'
          }`}
        >
          <UtensilsCrossed className="w-4 h-4" />
          <span>Menu Manager ({restaurantProducts.length})</span>
        </button>

        <button
          onClick={() => setActiveTab('settings')}
          className={`flex items-center gap-2 text-xs font-bold px-4 py-2 rounded-xl transition-all ${
            activeTab === 'settings'
              ? 'bg-brand-orange text-white shadow-md shadow-brand-orange/20'
              : 'bg-brand-surface text-brand-muted hover:text-white'
          }`}
        >
          <Clock className="w-4 h-4" />
          <span>Settings</span>
        </button>
      </div>

      {/* ======================================================== */}
      {/* TAB 1: LIVE ORDERS QUEUE */}
      {/* ======================================================== */}
      {activeTab === 'orders' && (
        <div className="space-y-4">
          
          {/* Order Filter Pills */}
          <div className="flex gap-1.5 overflow-x-auto pb-1 scrollbar-none">
            {['all', 'pending', 'preparing', 'ready', 'delivered'].map(f => (
              <button
                key={f}
                onClick={() => setOrderFilter(f)}
                className={`text-[11px] font-semibold px-3 py-1.5 rounded-lg uppercase tracking-wider transition-colors shrink-0 ${
                  orderFilter === f
                    ? 'bg-white text-black font-bold'
                    : 'bg-brand-surface text-brand-muted hover:text-white'
                }`}
              >
                {f}
              </button>
            ))}
          </div>

          {filteredOrders.length === 0 ? (
            <div className="text-center py-16 bg-brand-card rounded-2xl border border-neutral-800 p-6">
              <ShoppingBag className="w-10 h-10 text-brand-muted mx-auto mb-2 opacity-40" />
              <h3 className="font-bold text-white text-sm">Koi order nahi mila</h3>
              <p className="text-xs text-brand-muted mt-1">Naye orders yahan live show honge.</p>
            </div>
          ) : (
            <div className="space-y-4">
              {filteredOrders.map(order => {
                const isNew = order.status === 'Order Placed';
                const isPreparing = order.status === 'Preparing';
                const isReady = order.status === 'Ready for Pickup';
                const isDelivered = order.status === 'Delivered';
                const isRejected = order.status === 'Rejected';

                return (
                  <Card 
                    key={order.id} 
                    className={`border-neutral-800 space-y-3.5 p-4 transition-all ${
                      isNew ? 'border-brand-orange/60 bg-brand-orange/[0.03] ring-1 ring-brand-orange/30' : ''
                    }`}
                  >
                    {/* Header */}
                    <div className="flex items-center justify-between border-b border-neutral-800 pb-3">
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="font-mono text-xs font-extrabold text-brand-orange">
                            {order.id}
                          </span>
                          <span className="text-[11px] text-brand-muted">• {order.orderedAt}</span>
                        </div>
                        <h4 className="text-sm font-bold text-white mt-0.5">
                          Customer: {order.customerName || 'Murtaza Khan'} ({order.customerPhone})
                        </h4>
                      </div>

                      <Badge 
                        variant={isDelivered ? 'success' : isRejected ? 'danger' : isNew ? 'orange' : 'warning'} 
                        size="md"
                      >
                        {order.status}
                      </Badge>
                    </div>

                    {/* Delivery Address & Customer Note */}
                    <div className="bg-brand-surface/70 p-3 rounded-xl border border-neutral-800/80 text-xs space-y-1">
                      <div className="flex items-start gap-2">
                        <MapPin className="w-4 h-4 text-brand-orange shrink-0 mt-0.5" />
                        <span className="text-neutral-200 font-medium">
                          {order.deliveryAddress}
                        </span>
                      </div>
                    </div>

                    {/* Order Food Items */}
                    <div className="space-y-1.5 text-xs">
                      {order.items.map((item, i) => (
                        <div key={i} className="flex justify-between items-center text-brand-muted">
                          <span className="font-semibold text-white">
                            {item.quantity}x {item.name}
                            {item.instructions && (
                              <span className="block text-[10px] text-brand-orange font-normal">
                                Note: "{item.instructions}"
                              </span>
                            )}
                          </span>
                          <span>PKR {item.price * item.quantity}</span>
                        </div>
                      ))}
                    </div>

                    {/* Bill & Assigned Rider info */}
                    <div className="pt-2 border-t border-neutral-800 flex items-center justify-between text-xs">
                      <div className="text-[11px] text-brand-muted">
                        Payment: <strong className="text-white">Cash on Delivery (COD)</strong>
                        {order.assignedRider && (
                          <span className="block text-emerald-400 font-medium mt-0.5">
                            Rider: {order.assignedRider}
                          </span>
                        )}
                      </div>
                      <div className="text-right">
                        <span className="text-[10px] text-brand-muted block">Grand Total</span>
                        <span className="text-base font-extrabold text-brand-orange">
                          PKR {order.totalAmount}
                        </span>
                      </div>
                    </div>

                    {/* KITCHEN WORKFLOW ACTION BUTTONS */}
                    {!isDelivered && !isRejected && (
                      <div className="pt-2 border-t border-neutral-800/80 flex flex-wrap gap-2">
                        
                        {/* Step 1: Accept or Reject */}
                        {isNew && (
                          <>
                            <Button
                              variant="primary"
                              size="sm"
                              className="flex-1"
                              icon={CheckCircle2}
                              onClick={() => updateRestaurantOrderStatus(order.id, 'Restaurant Accepted')}
                            >
                              Accept Order
                            </Button>
                            <Button
                              variant="danger"
                              size="sm"
                              icon={XCircle}
                              onClick={() => updateRestaurantOrderStatus(order.id, 'Rejected')}
                            >
                              Reject
                            </Button>
                          </>
                        )}

                        {/* Step 2: Accepted -> Start Cooking */}
                        {order.status === 'Restaurant Accepted' && (
                          <Button
                            variant="primary"
                            size="sm"
                            className="w-full"
                            icon={ChefHat}
                            onClick={() => updateRestaurantOrderStatus(order.id, 'Preparing')}
                          >
                            Send to Kitchen (Start Preparing)
                          </Button>
                        )}

                        {/* Step 3: Preparing -> Food Ready for Pickup */}
                        {isPreparing && (
                          <Button
                            variant="primary"
                            size="sm"
                            className="w-full bg-yellow-500 hover:bg-yellow-600 text-black font-bold"
                            icon={UtensilsCrossed}
                            onClick={() => updateRestaurantOrderStatus(order.id, 'Ready for Pickup')}
                          >
                            Mark as Cooked (Ready for Pickup)
                          </Button>
                        )}

                        {/* Step 4: Ready for Pickup -> Assign Restaurant Rider */}
                        {isReady && (
                          <div className="w-full space-y-2">
                            <span className="text-[11px] text-brand-muted font-bold block">
                              Assign Restaurant Delivery Staff:
                            </span>
                            <div className="flex gap-2">
                              {availableRiders.length > 0 ? (
                                availableRiders.map(rider => (
                                  <button
                                    key={rider.id}
                                    onClick={() => updateRestaurantOrderStatus(order.id, 'Out for Delivery', `${rider.name} (${rider.bikeNo})`)}
                                    className="flex-1 p-2 rounded-xl bg-brand-surface border border-neutral-700 hover:border-brand-orange text-left text-xs transition-all"
                                  >
                                    <div className="font-bold text-white">{rider.name}</div>
                                    <div className="text-[10px] text-brand-orange">{rider.bikeNo}</div>
                                  </button>
                                ))
                              ) : (
                                <button
                                  onClick={() => updateRestaurantOrderStatus(order.id, 'Out for Delivery', 'Khyber Dispatch Rider 1')}
                                  className="w-full py-2 bg-brand-orange text-white text-xs font-bold rounded-xl"
                                >
                                  Dispatch Restaurant Rider
                                </button>
                              )}
                            </div>
                          </div>
                        )}

                        {/* Step 5: Out for delivery -> Mark Delivered (COD Collected) */}
                        {order.status === 'Out for Delivery' && (
                          <Button
                            variant="primary"
                            size="sm"
                            className="w-full bg-emerald-600 hover:bg-emerald-700 text-white"
                            icon={CheckCircle2}
                            onClick={() => updateRestaurantOrderStatus(order.id, 'Delivered')}
                          >
                            Mark Delivered & COD Cash Collected (PKR {order.totalAmount})
                          </Button>
                        )}

                      </div>
                    )}
                  </Card>
                );
              })}
            </div>
          )}

        </div>
      )}

      {/* ======================================================== */}
      {/* TAB 2: MENU MANAGER */}
      {/* ======================================================== */}
      {activeTab === 'menu' && (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-bold text-white text-base">Dishes Management</h3>
              <p className="text-xs text-brand-muted">Turn items ON/OFF or add new recipes</p>
            </div>

            <Button
              variant="primary"
              size="sm"
              icon={Plus}
              onClick={() => setIsAddDishOpen(true)}
            >
              Add New Dish
            </Button>
          </div>

          <div className="space-y-2.5">
            {restaurantProducts.map(product => {
              const isAvailable = product.isAvailable !== false; // Default true

              return (
                <Card key={product.id} className="p-3 border-neutral-800 flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3 min-w-0">
                    <img
                      src={product.image}
                      alt={product.name}
                      className="w-12 h-12 rounded-xl object-cover bg-brand-surface shrink-0 border border-neutral-800"
                    />
                    <div className="min-w-0">
                      <h4 className={`text-sm font-bold truncate ${isAvailable ? 'text-white' : 'text-neutral-500 line-through'}`}>
                        {product.name}
                      </h4>
                      <span className="text-xs font-extrabold text-brand-orange">
                        PKR {product.price}
                      </span>
                    </div>
                  </div>

                  {/* Stock Toggle Button */}
                  <button
                    onClick={() => toggleFoodAvailability(product.id)}
                    className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all border ${
                      isAvailable
                        ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-400 hover:bg-emerald-500/20'
                        : 'bg-red-500/10 border-red-500/30 text-red-400 hover:bg-red-500/20'
                    }`}
                  >
                    {isAvailable ? 'In Stock' : 'Out of Stock'}
                  </button>
                </Card>
              );
            })}
          </div>
        </div>
      )}

      {/* ======================================================== */}
      {/* TAB 3: RESTAURANT SETTINGS */}
      {/* ======================================================== */}
      {activeTab === 'settings' && (
        <Card className="p-5 border-neutral-800 space-y-4">
          <h3 className="font-bold text-white text-base">Peshawar Branch Settings</h3>
          
          <div className="space-y-3">
            <Input
              label="Operating Hours"
              value={currentRest.timing}
              onChange={(e) => updateRestaurantSettings(currentRest.id, { timing: e.target.value })}
            />
            <Input
              label="Delivery Fee (PKR)"
              type="number"
              value={currentRest.deliveryFee}
              onChange={(e) => updateRestaurantSettings(currentRest.id, { deliveryFee: Number(e.target.value) })}
            />
            <Input
              label="Minimum Order (PKR)"
              type="number"
              value={currentRest.minOrder}
              onChange={(e) => updateRestaurantSettings(currentRest.id, { minOrder: Number(e.target.value) })}
            />
          </div>

          <div className="pt-2 text-xs text-brand-muted">
            All settings update instantly for customers ordering in Peshawar.
          </div>
        </Card>
      )}

      {/* ADD DISH MODAL */}
      {isAddDishOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
          <Card className="w-full max-w-sm p-5 border-neutral-700 space-y-4 shadow-2xl">
            <h3 className="font-bold text-white text-base">Add New Dish to Menu</h3>
            <form onSubmit={handleCreateDish} className="space-y-3">
              <Input
                label="Dish Name"
                placeholder="e.g. Peshawari Karahi Special"
                value={dishName}
                onChange={(e) => setDishName(e.target.value)}
                required
              />
              <Input
                label="Price (PKR)"
                type="number"
                placeholder="850"
                value={dishPrice}
                onChange={(e) => setDishPrice(e.target.value)}
                required
              />
              <Input
                label="Short Description"
                placeholder="Cooked with butter & fresh tomatoes"
                value={dishDesc}
                onChange={(e) => setDishDesc(e.target.value)}
              />
              <div className="flex gap-2 pt-2">
                <Button type="button" variant="secondary" size="md" className="flex-1" onClick={() => setIsAddDishOpen(false)}>
                  Cancel
                </Button>
                <Button type="submit" variant="primary" size="md" className="flex-1">
                  Save Dish
                </Button>
              </div>
            </form>
          </Card>
        </div>
      )}

    </div>
  );
};

export default RestaurantDashboard;