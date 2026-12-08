import React from 'react';
import Card from '../../components/common/Card';
import { X, MapPin, Check } from 'lucide-react';
import { useApp } from '../../context/AppContext';

const LocationModal = ({ isOpen, onClose }) => {
  const { locations, currentAddress, setCurrentAddress } = useApp();

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-fadeIn">
      <Card className="w-full max-w-sm relative border-neutral-700 p-5 shadow-2xl">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-brand-muted hover:text-white p-1 rounded-lg transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Header */}
        <div className="mb-4">
          <div className="flex items-center gap-2 text-brand-orange text-xs font-bold uppercase tracking-wider mb-1">
            <MapPin className="w-4 h-4" /> Peshawar Service Areas
          </div>
          <h2 className="text-lg font-bold text-white">Select Delivery Location</h2>
          <p className="text-xs text-brand-muted">Choose your current area in Peshawar</p>
        </div>

        {/* Location List */}
        <div className="space-y-2 mt-4 max-h-64 overflow-y-auto pr-1">
          {locations.map((loc) => {
            const isSelected = currentAddress === loc.name;
            return (
              <div
                key={loc.id}
                onClick={() => {
                  setCurrentAddress(loc.name);
                  onClose();
                }}
                className={`flex items-center justify-between p-3 rounded-xl border cursor-pointer transition-all ${
                  isSelected
                    ? 'bg-brand-orange/10 border-brand-orange text-white'
                    : 'bg-brand-surface border-neutral-800 text-brand-muted hover:text-white hover:border-neutral-700'
                }`}
              >
                <div className="flex items-center gap-3">
                  <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${isSelected ? 'bg-brand-orange text-white' : 'bg-neutral-800 text-brand-muted'}`}>
                    <MapPin className="w-4 h-4" />
                  </div>
                  <div>
                    <h4 className="text-xs font-semibold text-white">{loc.name}</h4>
                    <span className="text-[10px] text-brand-muted">{loc.landmark}</span>
                  </div>
                </div>

                {isSelected && <Check className="w-4 h-4 text-brand-orange" />}
              </div>
            );
          })}
        </div>

      </Card>
    </div>
  );
};

export default LocationModal;