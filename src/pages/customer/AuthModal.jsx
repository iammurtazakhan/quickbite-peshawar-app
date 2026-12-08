import React, { useState } from 'react';
import Card from '../../components/common/Card';
import Input from '../../components/common/Input';
import Button from '../../components/common/Button';
import { X, Phone, KeyRound, Sparkles, AlertCircle } from 'lucide-react';
import { useApp } from '../../context/AppContext';

const AuthModal = ({ isOpen, onClose }) => {
  const { verifyOtp, sendOtp } = useApp();
  
  // Step 1 = Phone Number, Step 2 = Enter OTP
  const [step, setStep] = useState(1);
  const [phone, setPhone] = useState('');
  const [otp, setOtp] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  if (!isOpen) return null;

  const handleSendOtp = (e) => {
    e.preventDefault();
    if (!phone || phone.length < 10) {
      setError('Barahe karam sahi phone number darj karein (e.g. 03001234567)');
      return;
    }
    setError('');
    setIsLoading(true);

    setTimeout(() => {
      sendOtp(phone);
      setIsLoading(false);
      setStep(2);
    }, 600);
  };

  const handleVerifyOtp = (e) => {
    e.preventDefault();
    if (!otp) {
      setError('Barahe karam OTP code darj karein');
      return;
    }
    setError('');
    setIsLoading(true);

    setTimeout(() => {
      const res = verifyOtp(phone, otp);
      setIsLoading(false);
      if (res.success) {
        onClose();
        setStep(1);
        setPhone('');
        setOtp('');
      } else {
        setError(res.message);
      }
    }, 600);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-fadeIn">
      <Card className="w-full max-w-sm relative border-neutral-700 p-6 shadow-2xl">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-brand-muted hover:text-white p-1 rounded-lg transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Header */}
        <div className="text-center mb-6">
          <div className="w-12 h-12 bg-brand-orange/10 border border-brand-orange/30 rounded-2xl flex items-center justify-center mx-auto mb-3 text-brand-orange">
            {step === 1 ? <Phone className="w-6 h-6" /> : <KeyRound className="w-6 h-6" />}
          </div>
          <h2 className="text-xl font-bold text-white">
            {step === 1 ? 'QuickBite Login' : 'Verify OTP'}
          </h2>
          <p className="text-xs text-brand-muted mt-1">
            {step === 1
              ? 'Enter your mobile number to order fast in Peshawar'
              : `Code sent to ${phone}`}
          </p>
        </div>

        {/* Error Alert */}
        {error && (
          <div className="flex items-center gap-2 bg-brand-error/10 border border-brand-error/30 text-brand-error text-xs p-3 rounded-xl mb-4">
            <AlertCircle className="w-4 h-4 shrink-0" />
            <span>{error}</span>
          </div>
        )}

        {/* Step 1: Phone Form */}
        {step === 1 && (
          <form onSubmit={handleSendOtp} className="space-y-4">
            <Input
              label="Phone Number"
              icon={Phone}
              type="tel"
              placeholder="0300 1234567"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              required
            />
            <Button
              type="submit"
              variant="primary"
              size="lg"
              className="w-full"
              isLoading={isLoading}
            >
              Continue & Get OTP
            </Button>
          </form>
        )}

        {/* Step 2: OTP Form */}
        {step === 2 && (
          <form onSubmit={handleVerifyOtp} className="space-y-4">
            <Input
              label="Enter 4-Digit OTP"
              icon={KeyRound}
              type="text"
              maxLength={4}
              placeholder="1234"
              value={otp}
              onChange={(e) => setOtp(e.target.value)}
              required
            />

            {/* Test Helper Notice */}
            <div className="bg-brand-surface border border-neutral-800 p-2.5 rounded-xl flex items-center gap-2 text-[11px] text-brand-orange">
              <Sparkles className="w-3.5 h-3.5 shrink-0" />
              <span>Testing OTP code is: <strong>1234</strong></span>
            </div>

            <Button
              type="submit"
              variant="primary"
              size="lg"
              className="w-full"
              isLoading={isLoading}
            >
              Verify & Login
            </Button>

            <button
              type="button"
              onClick={() => { setStep(1); setError(''); }}
              className="w-full text-center text-xs text-brand-muted hover:text-white pt-2"
            >
              Change Phone Number
            </button>
          </form>
        )}

      </Card>
    </div>
  );
};

export default AuthModal;