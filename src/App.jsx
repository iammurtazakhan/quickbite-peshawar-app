import React, { useState } from 'react';
import { AppProvider, useApp } from './context/AppContext';
import CustomerLayout from './components/layout/CustomerLayout';
import HomeScreen from './pages/customer/HomeScreen';
import ExploreScreen from './pages/customer/ExploreScreen';
import CartScreen from './pages/customer/CartScreen';
import OrdersScreen from './pages/customer/OrdersScreen';
import ProfileScreen from './pages/customer/ProfileScreen';
import AuthModal from './pages/customer/AuthModal';
import LocationModal from './pages/customer/LocationModal';
import FoodDetailModal from './pages/customer/FoodDetailModal';
import RestaurantDetailModal from './pages/customer/RestaurantDetailModal';
import CheckoutModal from './pages/customer/CheckoutModal';
import OrderTrackingModal from './pages/customer/OrderTrackingModal';
import RestaurantDashboard from './pages/restaurant/RestaurantDashboard';
import AdminDashboard from './pages/admin/AdminDashboard';
import DeliveryDashboard from './pages/delivery/DeliveryDashboard';
import { Store, User, ShieldCheck, Bike } from 'lucide-react';

function QuickBiteApp() {
  const { 
    currentRole,
    setCurrentRole,
    activeTab, 
    setActiveTab, 
    cartCount, 
    currentAddress,
    selectedRestaurant,
    setSelectedRestaurant,
    selectedProduct,
    setSelectedProduct,
    trackingOrder,
    setTrackingOrder
  } = useApp();

  const [isAuthOpen, setIsAuthOpen] = useState(false);
  const [isLocationOpen, setIsLocationOpen] = useState(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);

  return (
    <div className="min-h-screen bg-brand-black text-brand-text flex flex-col">
      
      {/* 🚀 4-WAY ROLE SWITCHER TOP BAR (CUSTOMER | RESTAURANT | RIDER | ADMIN) */}
      <div className="bg-[#0c0c0c] border-b border-neutral-800 px-2 sm:px-4 py-2 sticky top-0 z-50">
        <div className="max-w-md mx-auto flex items-center justify-between text-xs gap-1.5">
          
          <div className="flex items-center gap-1 font-bold shrink-0">
            <span className="text-white font-black tracking-tight">Quick<span className="text-brand-orange">Bite</span></span>
          </div>

          <div className="flex items-center bg-brand-surface rounded-xl p-0.5 border border-neutral-800 overflow-x-auto scrollbar-none">
            <button
              onClick={() => setCurrentRole('customer')}
              className={`flex items-center gap-1 px-2 py-1 rounded-lg font-bold text-[10px] transition-all shrink-0 ${
                currentRole === 'customer'
                  ? 'bg-brand-orange text-white shadow-sm'
                  : 'text-brand-muted hover:text-white'
              }`}
            >
              <User className="w-3 h-3" />
              <span>Customer</span>
            </button>

            <button
              onClick={() => setCurrentRole('restaurant')}
              className={`flex items-center gap-1 px-2 py-1 rounded-lg font-bold text-[10px] transition-all shrink-0 ${
                currentRole === 'restaurant'
                  ? 'bg-brand-orange text-white shadow-sm'
                  : 'text-brand-muted hover:text-white'
              }`}
            >
              <Store className="w-3 h-3" />
              <span>Restaurant</span>
            </button>

            <button
              onClick={() => setCurrentRole('delivery')}
              className={`flex items-center gap-1 px-2 py-1 rounded-lg font-bold text-[10px] transition-all shrink-0 ${
                currentRole === 'delivery'
                  ? 'bg-brand-orange text-white shadow-sm'
                  : 'text-brand-muted hover:text-white'
              }`}
            >
              <Bike className="w-3 h-3" />
              <span>Rider</span>
            </button>

            <button
              onClick={() => setCurrentRole('admin')}
              className={`flex items-center gap-1 px-2 py-1 rounded-lg font-bold text-[10px] transition-all shrink-0 ${
                currentRole === 'admin'
                  ? 'bg-gradient-to-r from-amber-500 to-brand-orange text-white shadow-sm'
                  : 'text-brand-muted hover:text-white'
              }`}
            >
              <ShieldCheck className="w-3 h-3" />
              <span>Admin</span>
            </button>
          </div>

        </div>
      </div>

      {/* ======================================================== */}
      {/* 1. RIDER / DELIVERY STAFF PORTAL (PHASE 10)              */}
      {/* ======================================================== */}
      {currentRole === 'delivery' ? (
        <main className="flex-1 max-w-md w-full mx-auto p-4">
          <DeliveryDashboard />
        </main>
      ) : currentRole === 'admin' ? (
        /* ======================================================== */
        /* 2. SUPER ADMIN DASHBOARD (PHASE 7)                       */
        /* ======================================================== */
        <main className="flex-1 max-w-md w-full mx-auto p-4">
          <AdminDashboard />
        </main>
      ) : currentRole === 'restaurant' ? (
        /* ======================================================== */
        /* 3. RESTAURANT OWNER DASHBOARD (PHASE 6)                  */
        /* ======================================================== */
        <main className="flex-1 max-w-md w-full mx-auto p-4">
          <RestaurantDashboard />
        </main>
      ) : (
        /* ======================================================== */
        /* 4. CUSTOMER APPLICATION (PHASES 1 - 5)                   */
        /* ======================================================== */
        <CustomerLayout
          activeTab={activeTab}
          setActiveTab={setActiveTab}
          cartCount={cartCount}
          currentAddress={currentAddress}
          onAddressClick={() => setIsLocationOpen(true)}
          onNotificationClick={() => alert("Notification: Rider order lekar nikal chuka hai!")}
          onSearchClick={() => setActiveTab('explore')}
        >
          {activeTab === 'home' && (
            <HomeScreen onSearchClick={() => setActiveTab('explore')} />
          )}

          {activeTab === 'explore' && (
            <ExploreScreen />
          )}

          {activeTab === 'cart' && (
            <CartScreen
              onOpenLocation={() => setIsLocationOpen(true)}
              onOpenAuth={() => setIsAuthOpen(true)}
              onOpenCheckout={() => setIsCheckoutOpen(true)}
            />
          )}

          {activeTab === 'orders' && (
            <OrdersScreen />
          )}

          {activeTab === 'profile' && (
            <ProfileScreen
              onOpenAuth={() => setIsAuthOpen(true)}
              onOpenLocation={() => setIsLocationOpen(true)}
            />
          )}

          {/* Modals */}
          <AuthModal
            isOpen={isAuthOpen}
            onClose={() => setIsAuthOpen(false)}
          />

          <LocationModal
            isOpen={isLocationOpen}
            onClose={() => setIsLocationOpen(false)}
          />

          <RestaurantDetailModal
            restaurant={selectedRestaurant}
            isOpen={!!selectedRestaurant}
            onClose={() => setSelectedRestaurant(null)}
            onSelectProduct={(product) => setSelectedProduct(product)}
          />

          <FoodDetailModal
            product={selectedProduct}
            isOpen={!!selectedProduct}
            onClose={() => setSelectedProduct(null)}
          />

          <CheckoutModal
            isOpen={isCheckoutOpen}
            onClose={() => setIsCheckoutOpen(false)}
          />

          <OrderTrackingModal
            order={trackingOrder}
            isOpen={!!trackingOrder}
            onClose={() => setTrackingOrder(null)}
          />
        </CustomerLayout>
      )}

    </div>
  );
}

export default function App() {
  return (
    <AppProvider>
      <QuickBiteApp />
    </AppProvider>
  );
}