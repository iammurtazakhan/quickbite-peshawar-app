import React, { useState } from 'react';
import Card from '../../components/common/Card';
import Button from '../../components/common/Button';
import Badge from '../../components/common/Badge';
import Input from '../../components/common/Input';
import { 
  ShieldCheck, 
  Store, 
  DollarSign, 
  ShoppingBag, 
  Users, 
  CheckCircle2, 
  XCircle, 
  Clock, 
  MapPin, 
  Percent, 
  Tag, 
  AlertTriangle,
  Building,
  TrendingUp,
  Headphones
} from 'lucide-react';
import { useApp } from '../../context/AppContext';

const AdminDashboard = () => {
  const { 
    restaurants, 
    orders, 
    pendingApplications, 
    approveRestaurant, 
    rejectRestaurant,
    toggleRestaurantSuspension,
    platformTotalGMV,
    platformCommissionRevenue,
    commissionRate,
    setCommissionRate,
    promoBanners
  } = useApp();

  const [activeTab, setActiveTab] = useState('overview'); // 'overview' | 'approvals' | 'restaurants' | 'orders' | 'settings'

  return (
    <div className="space-y-6 pb-20 max-w-2xl mx-auto pt-2">

      {/* 1. SUPER ADMIN BANNER */}
      <div className="bg-gradient-to-r from-neutral-900 via-brand-card to-neutral-900 border border-neutral-700/80 rounded-3xl p-5 shadow-2xl relative overflow-hidden">
        <div className="relative z-10 flex items-center justify-between">
          <div className="flex items-center gap-3.5">
            <div className="w-13 h-13 rounded-2xl bg-gradient-to-br from-brand-orange to-amber-600 flex items-center justify-center text-white shadow-lg shadow-brand-orange/30 shrink-0">
              <ShieldCheck className="w-7 h-7" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-[10px] font-black uppercase bg-brand-orange text-white px-2 py-0.5 rounded-md tracking-wider">
                  SUPER ADMIN
                </span>
                <span className="text-xs text-brand-muted">Peshawar Head Office</span>
              </div>
              <h1 className="text-xl font-black text-white mt-0.5">QuickBite Platform Control</h1>
            </div>
          </div>
        </div>

        {/* 2. PLATFORM FINANCIAL METRICS */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 mt-5 pt-4 border-t border-neutral-800">
          <div className="bg-brand-surface/60 p-3 rounded-2xl border border-neutral-800 text-center">
            <span className="text-[10px] text-brand-muted uppercase font-bold block">Gross Volume</span>
            <div className="text-sm font-extrabold text-white mt-0.5">
              PKR {platformTotalGMV}
            </div>
          </div>

          <div className="bg-brand-orange/10 p-3 rounded-2xl border border-brand-orange/30 text-center">
            <span className="text-[10px] text-brand-orange uppercase font-bold block">QuickBite Net</span>
            <div className="text-sm font-extrabold text-brand-orange mt-0.5">
              PKR {platformCommissionRevenue}
            </div>
          </div>

          <div className="bg-brand-surface/60 p-3 rounded-2xl border border-neutral-800 text-center">
            <span className="text-[10px] text-brand-muted uppercase font-bold block">Total Orders</span>
            <div className="text-sm font-extrabold text-white mt-0.5">
              {orders.length}
            </div>
          </div>

          <div className="bg-brand-surface/60 p-3 rounded-2xl border border-neutral-800 text-center">
            <span className="text-[10px] text-brand-muted uppercase font-bold block">Restaurants</span>
            <div className="text-sm font-extrabold text-emerald-400 mt-0.5">
              {restaurants.length} Active
            </div>
          </div>
        </div>
      </div>

      {/* 3. ADMIN NAVIGATION TABS */}
      <div className="flex gap-1.5 overflow-x-auto pb-1 scrollbar-none border-b border-neutral-800">
        {[
          { id: 'overview', label: 'Overview', icon: TrendingUp },
          { id: 'approvals', label: `Approvals (${pendingApplications.length})`, icon: Building },
          { id: 'restaurants', label: `Restaurants (${restaurants.length})`, icon: Store },
          { id: 'orders', label: `All Orders (${orders.length})`, icon: ShoppingBag },
          { id: 'settings', label: 'Commission', icon: Percent },
        ].map(tab => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-1.5 text-xs font-bold px-3.5 py-2 rounded-xl whitespace-nowrap transition-all shrink-0 ${
                isActive
                  ? 'bg-brand-orange text-white shadow-md shadow-brand-orange/20'
                  : 'bg-brand-surface text-brand-muted hover:text-white'
              }`}
            >
              <Icon className="w-3.5 h-3.5" />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* ======================================================== */}
      {/* TAB 1: OVERVIEW & QUICK ACTIONS */}
      {/* ======================================================== */}
      {activeTab === 'overview' && (
        <div className="space-y-4">
          <Card className="p-4 border-neutral-800 space-y-3">
            <h3 className="font-bold text-white text-sm flex items-center gap-2">
              <TrendingUp className="w-4 h-4 text-brand-orange" />
              Peshawar Market Health
            </h3>
            <p className="text-xs text-brand-muted leading-relaxed">
              Platform is currently running across 5 major Peshawar hubs (University Town, Hayatabad, Saddar, Namak Mandi, Warsak Road).
              All payments are processed via restaurant-collected Cash on Delivery (COD).
            </p>
            <div className="grid grid-cols-2 gap-2 pt-2">
              <div className="p-3 rounded-xl bg-brand-surface border border-neutral-800">
                <span className="text-[10px] text-brand-muted uppercase font-bold block">Commission Rate</span>
                <span className="text-base font-extrabold text-brand-orange">{commissionRate}% Flat</span>
              </div>
              <div className="p-3 rounded-xl bg-brand-surface border border-neutral-800">
                <span className="text-[10px] text-brand-muted uppercase font-bold block">Payment Model</span>
                <span className="text-base font-extrabold text-emerald-400">100% COD</span>
              </div>
            </div>
          </Card>

          {/* Pending Approvals Callout */}
          {pendingApplications.length > 0 && (
            <div 
              onClick={() => setActiveTab('approvals')}
              className="bg-yellow-500/10 border border-yellow-500/30 p-4 rounded-2xl flex items-center justify-between cursor-pointer hover:bg-yellow-500/20 transition-all"
            >
              <div className="flex items-center gap-3">
                <AlertTriangle className="w-5 h-5 text-yellow-400 shrink-0" />
                <div>
                  <h4 className="text-xs font-bold text-white">
                    {pendingApplications.length} New Restaurant Applications Awaiting Approval
                  </h4>
                  <p className="text-[10px] text-yellow-400/80">Click to review and approve</p>
                </div>
              </div>
              <Badge variant="warning" size="sm">Action Required</Badge>
            </div>
          )}
        </div>
      )}

      {/* ======================================================== */}
      {/* TAB 2: RESTAURANT APPROVALS QUEUE */}
      {/* ======================================================== */}
      {activeTab === 'approvals' && (
        <div className="space-y-4">
          <div>
            <h3 className="font-bold text-white text-base">New Restaurant Applications</h3>
            <p className="text-xs text-brand-muted">Approve or reject restaurants wanting to join QuickBite Peshawar</p>
          </div>

          {pendingApplications.length === 0 ? (
            <div className="text-center py-16 bg-brand-card rounded-2xl border border-neutral-800 p-6">
              <CheckCircle2 className="w-10 h-10 text-brand-success mx-auto mb-2 opacity-50" />
              <h4 className="font-bold text-white text-sm">Koi pending application nahi hai</h4>
              <p className="text-xs text-brand-muted mt-0.5">Tamam restaurants reviewed hain.</p>
            </div>
          ) : (
            <div className="space-y-3">
              {pendingApplications.map(app => (
                <Card key={app.id} className="p-4 border-neutral-800 space-y-3">
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <img
                        src={app.image}
                        alt={app.name}
                        className="w-14 h-14 rounded-xl object-cover bg-brand-surface shrink-0 border border-neutral-800"
                      />
                      <div>
                        <h4 className="font-bold text-white text-sm">{app.name}</h4>
                        <div className="flex items-center gap-1 text-xs text-brand-muted mt-0.5">
                          <MapPin className="w-3 h-3 text-brand-orange shrink-0" />
                          <span>{app.area}</span>
                        </div>
                        <span className="text-[10px] text-brand-orange block mt-0.5">
                          Owner: {app.ownerName} ({app.phone})
                        </span>
                      </div>
                    </div>

                    <Badge variant="warning" size="sm">Pending</Badge>
                  </div>

                  <div className="pt-2 border-t border-neutral-800/80 flex gap-2">
                    <Button
                      variant="primary"
                      size="sm"
                      className="flex-1 bg-emerald-600 hover:bg-emerald-700"
                      icon={CheckCircle2}
                      onClick={() => approveRestaurant(app.id)}
                    >
                      Approve & Launch
                    </Button>
                    <Button
                      variant="danger"
                      size="sm"
                      icon={XCircle}
                      onClick={() => rejectRestaurant(app.id)}
                    >
                      Reject
                    </Button>
                  </div>
                </Card>
              ))}
            </div>
          )}
        </div>
      )}

      {/* ======================================================== */}
      {/* TAB 3: RESTAURANT DIRECTORY & SUSPENSIONS */}
      {/* ======================================================== */}
      {activeTab === 'restaurants' && (
        <div className="space-y-4">
          <div>
            <h3 className="font-bold text-white text-base">Active Peshawar Restaurants ({restaurants.length})</h3>
            <p className="text-xs text-brand-muted">Manage active branches and suspend restaurants if needed</p>
          </div>

          <div className="space-y-3">
            {restaurants.map(rest => {
              const isSuspended = rest.isSuspended;

              return (
                <Card key={rest.id} className="p-3.5 border-neutral-800 flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3 min-w-0">
                    <img
                      src={rest.image}
                      alt={rest.name}
                      className="w-12 h-12 rounded-xl object-cover bg-brand-surface shrink-0 border border-neutral-800"
                    />
                    <div className="min-w-0">
                      <div className="flex items-center gap-1.5">
                        <h4 className="font-bold text-white text-sm truncate">{rest.name}</h4>
                        {isSuspended && <Badge variant="danger" size="sm">Suspended</Badge>}
                      </div>
                      <span className="text-[11px] text-brand-muted truncate block">{rest.area}</span>
                      <span className="text-[10px] text-brand-orange font-bold">Delivery: PKR {rest.deliveryFee}</span>
                    </div>
                  </div>

                  <button
                    onClick={() => toggleRestaurantSuspension(rest.id)}
                    className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all border ${
                      isSuspended
                        ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-400 hover:bg-emerald-500/20'
                        : 'bg-red-500/10 border-red-500/30 text-red-400 hover:bg-red-500/20'
                    }`}
                  >
                    {isSuspended ? 'Activate' : 'Suspend'}
                  </button>
                </Card>
              );
            })}
          </div>
        </div>
      )}

      {/* ======================================================== */}
      {/* TAB 4: PLATFORM-WIDE LIVE ORDERS FEED */}
      {/* ======================================================== */}
      {activeTab === 'orders' && (
        <div className="space-y-4">
          <div>
            <h3 className="font-bold text-white text-base">Live Platform Feed</h3>
            <p className="text-xs text-brand-muted">Real-time orders stream across all restaurants in Peshawar</p>
          </div>

          <div className="space-y-3">
            {orders.map(order => (
              <Card key={order.id} className="p-3.5 border-neutral-800 space-y-2">
                <div className="flex items-center justify-between border-b border-neutral-800 pb-2">
                  <div>
                    <span className="font-mono text-xs font-extrabold text-brand-orange">{order.id}</span>
                    <h4 className="font-bold text-white text-sm">{order.restaurantName}</h4>
                  </div>
                  <Badge 
                    variant={order.status === 'Delivered' ? 'success' : order.status === 'Rejected' ? 'danger' : 'orange'} 
                    size="sm"
                  >
                    {order.status}
                  </Badge>
                </div>

                <div className="flex justify-between items-center text-xs text-brand-muted">
                  <span>Customer: <strong className="text-white">{order.customerName || 'Murtaza'}</strong> ({order.customerPhone})</span>
                  <span className="font-bold text-brand-orange text-sm">PKR {order.totalAmount}</span>
                </div>

                <div className="text-[11px] text-brand-muted bg-brand-surface p-2 rounded-lg truncate">
                  📍 {order.deliveryAddress}
                </div>
              </Card>
            ))}
          </div>
        </div>
      )}

      {/* ======================================================== */}
      {/* TAB 5: COMMISSION & SETTINGS */}
      {/* ======================================================== */}
      {activeTab === 'settings' && (
        <Card className="p-5 border-neutral-800 space-y-4">
          <h3 className="font-bold text-white text-base flex items-center gap-2">
            <Percent className="w-5 h-5 text-brand-orange" />
            QuickBite Commission Settings
          </h3>
          
          <div className="space-y-3">
            <Input
              label="Platform Commission Rate (%)"
              type="number"
              value={commissionRate}
              onChange={(e) => setCommissionRate(Number(e.target.value))}
            />
            <p className="text-xs text-brand-muted leading-relaxed">
              QuickBite collects {commissionRate}% commission from each restaurant on completed Cash on Delivery (COD) orders.
            </p>
          </div>

          <div className="pt-3 border-t border-neutral-800 space-y-2">
            <h4 className="font-bold text-white text-xs uppercase tracking-wider text-brand-muted">
              Peshawar Support Helpline
            </h4>
            <div className="flex items-center gap-2 text-xs text-brand-orange font-mono">
              <Headphones className="w-4 h-4 text-emerald-400" />
              <span>091-5841122 (Direct Dispatch Line)</span>
            </div>
          </div>
        </Card>
      )}

    </div>
  );
};

export default AdminDashboard;