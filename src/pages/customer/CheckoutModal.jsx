import React, { useState } from 'react';
import Card from '../../components/common/Card';
import Input from '../../components/common/Input';
import Button from '../../components/common/Button';
import Badge from '../../components/common/Badge';
import { 
  X, 
  MapPin, 
  Phone, 
  User, 
  Home, 
  Building, 
  Banknote, 
  AlertCircle 
} from 'lucide-react';
import { useApp } from '../../context/AppContext';

const CheckoutModal = ({ isOpen, onClose }) => {
  const { 
    user, 
    cartRestaurant, 
    cartItems, 
    subtotal, 
    deliveryFee, 
    grandTotal, 
    currentAddress, 
    locations, 
    placeOrder 
  } = useApp();

  // Address & Contact Form State
  const [recipientName, setRecipientName] = useState(user?.isLoggedIn ? user.name : 'Murtaza Khan');
  const [phone, setPhone] = useState(user?.isLoggedIn ? user.phone : '03251875391');
  const [selectedArea, setSelectedArea] = useState(currentAddress);
  const [streetAddress, setStreetAddress] = useState('House 14, Street 3, Sector F-2');
  const [landmark, setLandmark] = useState('Near Rahman Medical Institute');
  const [cashChange, setCashChange] = useState('Exact change available');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState('');

  if (!isOpen || !cartRestaurant) return null;

  const handleSubmitOrder = (e) => {
    e.preventDefault();

    if (!recipientName.trim()) {
      setError('Barahe karam apna naam darj karein');
      return;
    }
    if (!phone.trim() || phone.length < 10) {
      setError('Rider ke rabtay ke liye sahi phone number darj karein');
      return;
    }
    if (!streetAddress.trim()) {
      setError('Ghar / Street ka mukammal pata likhein');
      return;
    }

    setError('');
    setIsSubmitting(true);

    const fullDeliveryInfo = `${streetAddress}, ${selectedArea} (Landmark: ${landmark || 'N/A'}) - Note: ${cashChange}`;

    setTimeout(() => {
      placeOrder(fullDeliveryInfo);
      setIsSubmitting(false);
      onClose();
    }, 700);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 bg-black/85 backdrop-blur-md animate-fadeIn">
      
      {/* Strictly Locked Height Container (85% of screen height) */}
      <div className="w-full max-w-md h-[85vh] max-h-[85vh] bg-brand-card rounded-2xl sm:rounded-3xl border border-neutral-800 flex flex-col overflow-hidden shadow-2xl">
        
        {/* 1. PINNED HEADER (Always at the top) */}
        <div className="p-3.5 sm:p-4 border-b border-neutral-800 flex items-center justify-between bg-brand-surface/80 shrink-0">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-brand-orange flex items-center justify-center text-white shadow-md shadow-brand-orange/30 shrink-0">
              <MapPin className="w-5 h-5 stroke-[2.5]" />
            </div>
            <div>
              <h2 className="text-sm font-bold text-white">Delivery Address & Contact</h2>
              <p className="text-[10px] text-brand-orange font-semibold">Peshawar COD Order</p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-neutral-800 text-brand-muted hover:text-white flex items-center justify-center transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* 2. SCROLLABLE MIDDLE BODY (min-h-0 prevents it from pushing the footer!) */}
        <div className="p-4 overflow-y-auto min-h-0 space-y-4 flex-1">
          
          {error && (
            <div className="flex items-center gap-2 bg-brand-error/10 border border-brand-error/30 text-brand-error text-xs p-3 rounded-xl">
              <AlertCircle className="w-4 h-4 shrink-0" />
              <span>{error}</span>
            </div>
          )}

          {/* Contact Information */}
          <div className="space-y-2.5">
            <h3 className="text-xs font-bold uppercase tracking-wider text-brand-muted">
              1. Contact Information
            </h3>
            <Input
              label="Recipient Name"
              icon={User}
              value={recipientName}
              onChange={(e) => setRecipientName(e.target.value)}
              placeholder="e.g. Murtaza Khan"
              required
            />
            <Input
              label="Active Phone Number (For Rider)"
              icon={Phone}
              type="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="0300 1234567"
              required
            />
          </div>

          {/* Peshawar Area Selection */}
          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-brand-muted">
              Select Peshawar Area
            </label>
            <select
              value={selectedArea}
              onChange={(e) => setSelectedArea(e.target.value)}
              className="w-full bg-brand-surface text-brand-text text-xs rounded-xl p-3 border border-neutral-800 focus:border-brand-orange outline-none"
            >
              {locations.map((loc) => (
                <option key={loc.id} value={loc.name} className="bg-brand-card">
                  {loc.name}
                </option>
              ))}
            </select>
          </div>

          {/* House & Street Details */}
          <div className="space-y-2.5">
            <h3 className="text-xs font-bold uppercase tracking-wider text-brand-muted">
              2. Precise Delivery Location
            </h3>
            <Input
              label="House / Flat & Street #"
              icon={Home}
              value={streetAddress}
              onChange={(e) => setStreetAddress(e.target.value)}
              placeholder="House 12, Street 4, Sector F-2"
              required
            />
            <Input
              label="Nearest Landmark (Mashhoor Jagah)"
              icon={Building}
              value={landmark}
              onChange={(e) => setLandmark(e.target.value)}
              placeholder="Near Tatara Park / City Hospital"
            />
          </div>

          {/* Payment Method Notice */}
          <div className="space-y-2 pt-1">
            <h3 className="text-xs font-bold uppercase tracking-wider text-brand-muted">
              3. Payment Method
            </h3>
            <Card className="p-3 bg-brand-surface border-neutral-800 flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <Banknote className="w-5 h-5 text-emerald-400" />
                <div>
                  <div className="text-xs font-bold text-white">Cash on Delivery (COD)</div>
                  <div className="text-[10px] text-brand-muted">Pay restaurant rider upon food arrival</div>
                </div>
              </div>
              <Badge variant="success" size="sm">COD Active</Badge>
            </Card>

            <Input
              label="Change Request / Cash Note (Optional)"
              value={cashChange}
              onChange={(e) => setCashChange(e.target.value)}
              placeholder="e.g. Mere paas 5000 ka note hai, change layein"
            />
          </div>

          {/* Bill Summary Breakdown */}
          <div className="bg-brand-surface/40 p-3 rounded-2xl border border-neutral-800 space-y-1 text-xs">
            <div className="flex justify-between text-brand-muted">
              <span>Restaurant:</span>
              <span className="text-white font-medium">{cartRestaurant.name}</span>
            </div>
            <div className="flex justify-between text-brand-muted">
              <span>Items Total:</span>
              <span className="text-white font-medium">PKR {subtotal}</span>
            </div>
            <div className="flex justify-between text-brand-muted">
              <span>Delivery Fee:</span>
              <span className="text-white font-medium">PKR {deliveryFee}</span>
            </div>
            <div className="flex justify-between items-center text-xs font-bold pt-1 border-t border-neutral-800">
              <span className="text-white">Payable Total (COD):</span>
              <span className="text-brand-orange font-extrabold text-sm">
                PKR {grandTotal}
              </span>
            </div>
          </div>

        </div>

        {/* 3. PINNED FOOTER (ALWAYS 100% VISIBLE AT BOTTOM) */}
        <div className="p-3.5 sm:p-4 bg-[#141414] border-t border-neutral-800 shrink-0 shadow-2xl">
          <Button
            type="button"
            variant="primary"
            size="lg"
            className="w-full shadow-lg shadow-brand-orange/30 font-bold text-sm py-3.5"
            isLoading={isSubmitting}
            onClick={handleSubmitOrder}
          >
            Confirm & Place COD Order (PKR {grandTotal})
          </Button>
        </div>

      </div>
    </div>
  );
};

export default CheckoutModal;