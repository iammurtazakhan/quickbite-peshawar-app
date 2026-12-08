import React from 'react';
import Header from './Header';
import BottomNav from './BottomNav';

const CustomerLayout = ({
  children,
  activeTab = 'home',
  setActiveTab,
  cartCount = 0,
  currentAddress = "University Town, Peshawar",
  onAddressClick,
  onNotificationClick,
  onSearchClick,
}) => {
  return (
    <div className="min-h-screen bg-brand-black text-brand-text flex flex-col justify-between">
      {/* Top Header */}
      <Header
        currentAddress={currentAddress}
        onAddressClick={onAddressClick}
        onNotificationClick={onNotificationClick}
        onSearchClick={onSearchClick}
      />

      {/* Main Content (Mobile-first centered container) */}
      <main className="flex-1 max-w-md w-full mx-auto pb-24 px-4 pt-4">
        {children}
      </main>

      {/* Bottom Navigation */}
      <BottomNav
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        cartCount={cartCount}
      />
    </div>
  );
};

export default CustomerLayout;