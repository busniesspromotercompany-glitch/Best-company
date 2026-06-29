import React, { useState, useEffect } from 'react';
import { X, Lock, CreditCard, ShieldCheck, CheckCircle2, ArrowRight, ArrowLeft, QrCode, Download, KeyRound, Loader2, Phone } from 'lucide-react';
import { Service, Transaction, Project } from '../types';
// @ts-ignore
import paymentQrImg from '../assets/images/payment_qr_code_1782694074981.jpg';

interface CheckoutModalProps {
  service: Service;
  onClose: () => void;
  onPaymentSuccess: (transaction: Transaction, newProject: Project) => void;
}

export default function CheckoutModal({ service, onClose, onPaymentSuccess }: CheckoutModalProps) {
  const [step, setStep] = useState<1 | 2 | 3 | 4>(1);
  const [loading, setLoading] = useState(false);
  
  // Form State
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [company, setCompany] = useState('');
  const [formError, setFormError] = useState('');

  // Payment State
  const [paymentMethod, setPaymentMethod] = useState<'card' | 'upi'>('card');
  const [cardNumber, setCardNumber] = useState('');
  const [cardExpiry, setCardExpiry] = useState('');
  const [cardCvv, setCardCvv] = useState('');
  const [cardName, setCardName] = useState('');
  const [paymentError, setPaymentError] = useState('');

  // OTP State
  const [otpValue, setOtpValue] = useState('');
  const [otpSent, setOtpSent] = useState(false);
  const [otpTimer, setOtpTimer] = useState(59);
  const [otpError, setOtpError] = useState('');

  // Generated Outputs
  const [generatedTrackingId, setGeneratedTrackingId] = useState('');
  const [generatedTxnId, setGeneratedTxnId] = useState('');

  // Manage OTP timer
  useEffect(() => {
    let interval: any;
    if (step === 3 && otpTimer > 0) {
      interval = setInterval(() => {
        setOtpTimer((prev) => prev - 1);
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [step, otpTimer]);

  // Handle Form Submission (Step 1 -> Step 2)
  const handleDetailsSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !phone.trim()) {
      setFormError('Please fill in all required fields.');
      return;
    }
    if (phone.trim().length < 10) {
      setFormError('Please enter a valid 10-digit mobile number.');
      return;
    }
    setFormError('');
    setStep(2);
  };

  // Format Card Number (XXXX-XXXX-XXXX-XXXX)
  const handleCardNumberChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    let value = e.target.value.replace(/\D/g, '');
    if (value.length > 16) value = value.slice(0, 16);
    const matches = value.match(/\d{4,16}/g);
    const match = (matches && matches[0]) || '';
    const parts = [];

    for (let i = 0, len = match.length; i < len; i += 4) {
      parts.push(match.substring(i, i + 4));
    }

    if (parts.length > 0) {
      setCardNumber(parts.join(' '));
    } else {
      setCardNumber(value);
    }
  };

  // Format Expiry (MM/YY)
  const handleExpiryChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    let value = e.target.value.replace(/\D/g, '');
    if (value.length > 4) value = value.slice(0, 4);
    if (value.length >= 2) {
      setCardExpiry(value.slice(0, 2) + '/' + value.slice(2));
    } else {
      setCardExpiry(value);
    }
  };

  // Process Card/UPI payment submission (Step 2 -> Step 3)
  const handlePaymentSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (paymentMethod === 'card') {
      if (cardNumber.length < 19 || !cardExpiry || cardCvv.length < 3 || !cardName.trim()) {
        setPaymentError('Please fill in correct credit/debit card details.');
        return;
      }
    }
    setPaymentError('');
    setLoading(true);

    // Simulate contacting payment gateway and triggering bank OTP
    setTimeout(() => {
      setLoading(false);
      setStep(3);
      setOtpSent(true);
      setOtpTimer(59);
    }, 1500);
  };

  // Validate OTP and generate invoices (Step 3 -> Step 4)
  const handleOtpVerify = (e: React.FormEvent) => {
    e.preventDefault();
    if (otpValue !== '1234' && otpValue !== '123456' && otpValue.length < 4) {
      setOtpError('Incorrect OTP. For testing, please enter "1234"');
      return;
    }

    setOtpError('');
    setLoading(true);

    setTimeout(() => {
      // Generate IDs
      const randomTrackId = 'BEST-' + Math.floor(100 + Math.random() * 900);
      const randomTxnId = 'TXN-' + Math.floor(100000 + Math.random() * 900000);
      setGeneratedTrackingId(randomTrackId);
      setGeneratedTxnId(randomTxnId);

      const dateStr = new Date().toISOString().replace('T', ' ').substring(0, 16);

      const newTxn: Transaction = {
        id: randomTxnId,
        date: dateStr,
        amount: service.price,
        serviceId: service.id,
        serviceName: service.name,
        clientName: name,
        clientEmail: email,
        clientPhone: phone,
        paymentMethod: paymentMethod === 'card' ? 'Credit/Debit Card' : 'UPI (BHIM Secure)',
        status: 'success'
      };

      const newProj: Project = {
        id: randomTrackId,
        clientName: name,
        clientEmail: email,
        clientPhone: phone,
        companyName: company || undefined,
        title: service.name + ' Service Implementation',
        category: service.category,
        progress: 10,
        status: 'pending',
        startDate: new Date().toISOString().substring(0, 10),
        estimatedCompletion: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString().substring(0, 10),
        milestones: [
          { title: 'Project Consultation & Booking Confirmed', date: new Date().toISOString().substring(0, 10), completed: true },
          { title: 'Requirements Collection & Scope Definition', date: new Date(Date.now() + 5 * 24 * 60 * 60 * 1000).toISOString().substring(0, 10), completed: false },
          { title: 'Draft Review & Operations Initiation', date: new Date(Date.now() + 15 * 24 * 60 * 60 * 1000).toISOString().substring(0, 10), completed: false },
          { title: 'Final Handover & Client Sign-off', date: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString().substring(0, 10), completed: false }
        ],
        tasks: [
          { id: 't-new-1', name: 'Initialize Client Account Profile', completed: true },
          { id: 't-new-2', name: 'Assign Lead Operations Consultant', completed: false },
          { id: 't-new-3', name: 'Schedule Setup / Intake Interview Call', completed: false },
          { id: 't-new-4', name: 'Deploy Core Infrastructure / Resources', completed: false }
        ],
        payments: [
          { id: 'p-new-1', amount: service.price, date: new Date().toISOString().substring(0, 10), status: 'paid', invoiceId: 'INV-' + randomTrackId + '-1' }
        ],
        supportTickets: []
      };

      setLoading(false);
      setStep(4);
      onPaymentSuccess(newTxn, newProj);
    }, 2000);
  };

  const printInvoice = () => {
    window.print();
  };

  return (
    <div id="checkout-modal-backdrop" className="fixed inset-0 z-50 overflow-y-auto bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4">
      <div id="checkout-modal-container" className="bg-slate-900 border border-slate-800 rounded-3xl max-w-lg w-full overflow-hidden shadow-2xl relative animate-in zoom-in-95 duration-200">
        
        {/* Header bar */}
        <div className="flex items-center justify-between px-6 py-5 border-b border-slate-800 bg-slate-950/40">
          <div className="flex items-center space-x-2">
            <Lock className="w-4 h-4 text-amber-500" />
            <span className="text-xs font-mono font-bold tracking-widest text-slate-400 uppercase">
              Secure Gateway Billing
            </span>
          </div>
          <button id="checkout-close-btn" onClick={onClose} className="text-slate-400 hover:text-white transition">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Progress Tracker Steps visual */}
        {step < 4 && (
          <div className="px-6 pt-6 pb-2">
            <div className="flex items-center justify-between text-xs font-mono font-semibold text-slate-500">
              <span className={step >= 1 ? 'text-amber-400' : ''}>1. Client Info</span>
              <div className="h-[2px] bg-slate-800 flex-grow mx-3"></div>
              <span className={step >= 2 ? 'text-amber-400' : ''}>2. Payment</span>
              <div className="h-[2px] bg-slate-800 flex-grow mx-3"></div>
              <span className={step >= 3 ? 'text-amber-400' : ''}>3. Secure OTP</span>
            </div>
          </div>
        )}

        {/* Dynamic Step Content */}
        <div className="p-6">
          
          {/* STEP 1: Registration Details */}
          {step === 1 && (
            <form onSubmit={handleDetailsSubmit} className="space-y-4">
              <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 flex items-center justify-between">
                <div>
                  <p className="text-[10px] uppercase font-mono tracking-wider text-slate-500 font-bold">Selected Package:</p>
                  <p className="text-sm font-semibold text-white">{service.name}</p>
                </div>
                <div className="text-right">
                  <p className="text-[10px] uppercase font-mono tracking-wider text-slate-500 font-bold">Price (INR):</p>
                  <p className="text-base font-extrabold text-amber-400">₹{service.price.toLocaleString('en-IN')}</p>
                </div>
              </div>

              <h3 className="text-sm font-bold text-slate-200 uppercase font-mono tracking-wider mt-4">Billing & Project Registration</h3>
              
              <div className="space-y-3">
                <div>
                  <label className="block text-[11px] font-mono uppercase text-slate-400 mb-1 font-bold">Your Full Name <span className="text-amber-500">*</span></label>
                  <input
                    type="text"
                    required
                    placeholder="Enter your name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full px-4 py-2.5 bg-slate-950 border border-slate-800 rounded-xl text-slate-200 placeholder-slate-600 focus:outline-none focus:border-amber-500 text-sm"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[11px] font-mono uppercase text-slate-400 mb-1 font-bold">Email ID <span className="text-amber-500">*</span></label>
                    <input
                      type="email"
                      required
                      placeholder="name@gmail.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full px-4 py-2.5 bg-slate-950 border border-slate-800 rounded-xl text-slate-200 placeholder-slate-600 focus:outline-none focus:border-amber-500 text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-mono uppercase text-slate-400 mb-1 font-bold">WhatsApp / Mobile <span className="text-amber-500">*</span></label>
                    <input
                      type="tel"
                      required
                      placeholder="10-digit number"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value.replace(/\D/g, ''))}
                      className="w-full px-4 py-2.5 bg-slate-950 border border-slate-800 rounded-xl text-slate-200 placeholder-slate-600 focus:outline-none focus:border-amber-500 text-sm font-mono"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[11px] font-mono uppercase text-slate-400 mb-1 font-bold">Company / Shop Name <span className="text-slate-500">(Optional)</span></label>
                  <input
                    type="text"
                    placeholder="e.g. Grahak Seva Kendra Bhopal"
                    value={company}
                    onChange={(e) => setCompany(e.target.value)}
                    className="w-full px-4 py-2.5 bg-slate-950 border border-slate-800 rounded-xl text-slate-200 placeholder-slate-600 focus:outline-none focus:border-amber-500 text-sm"
                  />
                </div>
              </div>

              {formError && <p className="text-red-400 text-xs font-mono">{formError}</p>}

              <button
                type="submit"
                id="checkout-step1-btn"
                className="w-full py-3.5 bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-slate-950 font-bold rounded-xl text-sm transition-all shadow mt-6 flex items-center justify-center space-x-2 cursor-pointer"
              >
                <span>Proceed to Payment</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </form>
          )}

          {/* STEP 2: Secure Payment Options */}
          {step === 2 && (
            <form onSubmit={handlePaymentSubmit} className="space-y-4 animate-in slide-in-from-right duration-200">
              <div className="flex bg-slate-950 p-1.5 rounded-xl border border-slate-800 mb-4">
                <button
                  type="button"
                  onClick={() => setPaymentMethod('card')}
                  className={`flex-1 py-2 text-center rounded-lg text-xs font-semibold font-mono transition ${
                    paymentMethod === 'card'
                      ? 'bg-amber-500 text-slate-950 shadow-md'
                      : 'text-slate-400 hover:text-white'
                  }`}
                >
                  Credit/Debit Card
                </button>
                <button
                  type="button"
                  onClick={() => setPaymentMethod('upi')}
                  className={`flex-1 py-2 text-center rounded-lg text-xs font-semibold font-mono transition ${
                    paymentMethod === 'upi'
                      ? 'bg-amber-500 text-slate-950 shadow-md'
                      : 'text-slate-400 hover:text-white'
                  }`}
                >
                  Secure BHIM UPI
                </button>
              </div>

              {paymentMethod === 'card' ? (
                <div className="space-y-3">
                  {/* Virtual Credit Card Display */}
                  <div className="bg-gradient-to-br from-slate-900 to-slate-800 p-5 rounded-2xl border border-slate-700 shadow-xl text-slate-200 flex flex-col justify-between h-40 font-mono relative overflow-hidden">
                    <div className="absolute right-4 bottom-4 w-12 h-8 bg-slate-950/20 rounded border border-slate-700/50 flex items-center justify-center text-[10px] font-bold text-amber-400">
                      BEST PAY
                    </div>
                    <div className="flex justify-between items-start">
                      <CreditCard className="w-8 h-8 text-amber-500" />
                      <span className="text-[9px] uppercase tracking-wider text-slate-400">Platinum Card</span>
                    </div>
                    <div className="text-md font-bold tracking-widest text-white py-1">
                      {cardNumber || '•••• •••• •••• ••••'}
                    </div>
                    <div className="flex justify-between text-[10px] text-slate-400 uppercase mt-2">
                      <div>
                        <p className="text-[8px] text-slate-500">Card Holder</p>
                        <p className="text-slate-300 truncate max-w-[150px]">{cardName || 'YOUR NAME'}</p>
                      </div>
                      <div className="text-right">
                        <p className="text-[8px] text-slate-500">Expiry</p>
                        <p className="text-slate-300">{cardExpiry || 'MM/YY'}</p>
                      </div>
                    </div>
                  </div>

                  {/* Card Inputs */}
                  <div className="space-y-2">
                    <div>
                      <label className="block text-[10px] font-mono uppercase text-slate-400 mb-0.5">Cardholder Name</label>
                      <input
                        type="text"
                        required
                        placeholder="AS PRINTED ON CARD"
                        value={cardName}
                        onChange={(e) => setCardName(e.target.value.toUpperCase())}
                        className="w-full px-3 py-2 bg-slate-950 border border-slate-850 rounded-lg text-slate-200 placeholder-slate-700 text-xs font-mono"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-mono uppercase text-slate-400 mb-0.5">Card Number</label>
                      <input
                        type="text"
                        required
                        placeholder="1111 2222 3333 4444"
                        value={cardNumber}
                        onChange={handleCardNumberChange}
                        className="w-full px-3 py-2 bg-slate-950 border border-slate-850 rounded-lg text-slate-200 placeholder-slate-700 text-xs font-mono"
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className="block text-[10px] font-mono uppercase text-slate-400 mb-0.5">Expiry Date</label>
                        <input
                          type="text"
                          required
                          placeholder="MM/YY"
                          value={cardExpiry}
                          onChange={handleExpiryChange}
                          className="w-full px-3 py-2 bg-slate-950 border border-slate-850 rounded-lg text-slate-200 placeholder-slate-700 text-xs font-mono text-center"
                        />
                      </div>
                      <div>
                        <label className="block text-[10px] font-mono uppercase text-slate-400 mb-0.5">CVV Code</label>
                        <input
                          type="password"
                          required
                          placeholder="•••"
                          maxLength={3}
                          value={cardCvv}
                          onChange={(e) => setCardCvv(e.target.value.replace(/\D/g, ''))}
                          className="w-full px-3 py-2 bg-slate-950 border border-slate-850 rounded-lg text-slate-200 placeholder-slate-700 text-xs font-mono text-center"
                        />
                      </div>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="space-y-4 py-2 text-center flex flex-col items-center">
                  <p className="text-xs text-slate-300">Scan this PhonePe QR Code using Google Pay, PhonePe, Paytm, BHIM, or any UPI App.</p>
                  
                  {/* Real PhonePe QR Code Sheet */}
                  <div className="p-2 bg-white rounded-2xl border border-slate-700 shadow-lg max-w-[240px] mx-auto overflow-hidden relative group">
                    <img 
                      src={paymentQrImg} 
                      alt="PhonePe UPI QR Code for Business Employment in Service of Technical Company" 
                      referrerPolicy="no-referrer"
                      className="w-full h-auto object-contain rounded-xl"
                    />
                    <div className="absolute inset-0 bg-slate-950/90 text-white flex flex-col justify-center items-center opacity-0 group-hover:opacity-100 transition rounded-xl p-4">
                      <ShieldCheck className="w-8 h-8 text-amber-500 mb-1" />
                      <p className="text-[10px] font-bold uppercase tracking-wider text-amber-400">BEST PAY SECURE QR</p>
                      <p className="text-[8px] text-slate-400 mt-1">Transaction auto-linked with: {phone}</p>
                      <p className="text-[8px] text-slate-500 mt-0.5">ISO 9001:2015 Verified</p>
                    </div>
                  </div>

                  <p className="text-amber-400 font-mono text-xs font-bold bg-slate-950 px-4 py-1.5 rounded-full border border-slate-800">
                    UPI ID: bestbhopal@icici
                  </p>
                  <p className="text-[10px] text-slate-500">Scan code and complete your secure UPI payment of ₹{service.price.toLocaleString('en-IN')}</p>
                </div>
              )}

              {paymentError && <p className="text-red-400 text-xs font-mono">{paymentError}</p>}

              <div className="flex gap-3 mt-6 pt-2 border-t border-slate-850">
                <button
                  type="button"
                  onClick={() => setStep(1)}
                  className="px-4 py-3 bg-slate-950 border border-slate-800 text-slate-300 rounded-xl hover:text-white transition flex items-center justify-center cursor-pointer"
                >
                  <ArrowLeft className="w-4 h-4" />
                </button>
                <button
                  type="submit"
                  id="checkout-step2-btn"
                  disabled={loading}
                  className="flex-grow py-3.5 bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-slate-950 font-bold rounded-xl text-sm transition-all shadow flex items-center justify-center space-x-2 disabled:opacity-50 cursor-pointer"
                >
                  {loading ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin text-slate-950" />
                      <span>Contacting Bank Gateway...</span>
                    </>
                  ) : (
                    <>
                      <span>Securely Pay ₹{service.price.toLocaleString('en-IN')}</span>
                      <ShieldCheck className="w-4 h-4 text-slate-950" />
                    </>
                  )}
                </button>
              </div>
            </form>
          )}

          {/* STEP 3: OTP Authentication Simulation */}
          {step === 3 && (
            <form onSubmit={handleOtpVerify} className="space-y-4 py-4 text-center animate-in slide-in-from-right duration-200">
              <div className="mx-auto bg-amber-500/10 p-4 rounded-full border border-amber-500/20 w-16 h-16 flex items-center justify-center text-amber-400 mb-2">
                <KeyRound className="w-8 h-8" />
              </div>
              
              <h3 className="text-base font-bold text-white tracking-tight">Security Code Verification</h3>
              <p className="text-xs text-slate-300 max-w-sm mx-auto">
                A secure 4-digit bank verification OTP has been generated for your simulation. Sent to: 
                <span className="font-semibold font-mono text-amber-400 block mt-1">+91 •••••••{phone.slice(-3)}</span>
              </p>

              {/* Mock SMS Notice */}
              <div className="bg-slate-950 p-3 rounded-xl border border-slate-800/80 text-left max-w-xs mx-auto my-4 text-[11px] font-mono leading-relaxed relative">
                <div className="absolute -top-2 left-3 bg-amber-500 text-slate-950 text-[8px] font-extrabold px-1.5 rounded uppercase tracking-wider">SMS Simulator</div>
                <p className="text-slate-400">BEST PAY SECURE: Your payment OTP is <span className="text-amber-400 font-extrabold">1234</span> for BEST Company Bhopal. Valid for 10 min.</p>
              </div>

              <div className="max-w-xs mx-auto">
                <input
                  type="text"
                  required
                  maxLength={6}
                  placeholder="Enter OTP (e.g. 1234)"
                  value={otpValue}
                  onChange={(e) => setOtpValue(e.target.value.replace(/\D/g, ''))}
                  className="w-full text-center tracking-widest text-xl font-bold py-3 bg-slate-950 border-2 border-slate-800 rounded-xl text-amber-400 focus:outline-none focus:border-amber-500"
                />
                
                {otpError && <p className="text-red-400 text-xs font-mono mt-2">{otpError}</p>}

                <div className="flex items-center justify-between text-xs text-slate-500 font-mono mt-3 px-1">
                  <span>Expires in: <strong className="text-slate-300">{otpTimer}s</strong></span>
                  <button
                    type="button"
                    disabled={otpTimer > 0}
                    onClick={() => {
                      setOtpTimer(59);
                      setOtpError('');
                    }}
                    className="text-amber-500 hover:text-amber-400 font-semibold disabled:opacity-30 cursor-pointer"
                  >
                    Resend Code
                  </button>
                </div>
              </div>

              <div className="flex gap-3 mt-8 pt-3 border-t border-slate-850">
                <button
                  type="button"
                  onClick={() => setStep(2)}
                  className="px-4 py-3 bg-slate-950 border border-slate-800 text-slate-300 rounded-xl hover:text-white transition flex items-center justify-center cursor-pointer"
                >
                  <ArrowLeft className="w-4 h-4" />
                </button>
                <button
                  type="submit"
                  id="checkout-otp-verify-btn"
                  disabled={loading}
                  className="flex-grow py-3.5 bg-gradient-to-r from-emerald-500 to-emerald-600 hover:from-emerald-400 hover:to-emerald-500 text-slate-950 font-extrabold rounded-xl text-sm transition-all shadow flex items-center justify-center space-x-2 disabled:opacity-50 cursor-pointer"
                >
                  {loading ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin text-slate-950" />
                      <span>Securing Payment Authorization...</span>
                    </>
                  ) : (
                    <>
                      <span>Submit Secure Code</span>
                      <ShieldCheck className="w-4 h-4 text-slate-950" />
                    </>
                  )}
                </button>
              </div>
            </form>
          )}

          {/* STEP 4: Success & Invoice Print Section */}
          {step === 4 && (
            <div className="text-center space-y-5 py-2 animate-in zoom-in-95 duration-300">
              <div className="mx-auto bg-emerald-500/10 p-3 rounded-full border border-emerald-500/20 w-16 h-16 flex items-center justify-center text-emerald-400">
                <CheckCircle2 className="w-10 h-10" />
              </div>

              <div>
                <h3 className="text-xl font-display font-bold text-white leading-tight">Payment Approved!</h3>
                <p className="text-xs text-slate-400 mt-1">Transaction verified successfully by BEST Pay Safe Gateway.</p>
              </div>

              {/* Dynamic Tracking Code Banner */}
              <div className="bg-slate-950 p-4 rounded-2xl border border-slate-800 text-center max-w-sm mx-auto shadow-inner">
                <p className="text-[10px] font-mono uppercase tracking-widest text-slate-500 font-bold">Your Project Tracking ID:</p>
                <p className="text-2xl font-mono font-extrabold text-amber-400 tracking-wider mt-1">{generatedTrackingId}</p>
                <p className="text-[10px] text-slate-400 mt-2 font-sans">
                  Use this ID on our <strong>Project Tracker</strong> portal to check daily milestones, task progress, and submit queries.
                </p>
              </div>

              {/* Invoice Table Visual (Printable area) */}
              <div id="printable-invoice" className="bg-slate-950 border border-slate-850 p-5 rounded-xl text-left text-xs font-mono text-slate-300 hidden sm:block">
                <div className="flex justify-between items-center border-b border-slate-800 pb-2 mb-3">
                  <div>
                    <h4 className="font-extrabold text-white text-xs">BEST COMPANY BHOPAL</h4>
                    <p className="text-[9px] text-slate-500">Reg. Consultancy Firm, Bhopal, MP</p>
                  </div>
                  <div className="text-right">
                    <p className="text-amber-400 text-xs font-bold">OFFICIAL INVOICE</p>
                    <p className="text-[9px] text-slate-500">{new Date().toISOString().substring(0, 10)}</p>
                  </div>
                </div>
                
                <div className="grid grid-cols-2 gap-2 text-[10px] mb-3">
                  <div>
                    <p className="text-slate-500 uppercase font-bold text-[8px]">Client Billing Details:</p>
                    <p className="text-slate-300 font-semibold">{name}</p>
                    <p className="text-slate-400">{phone}</p>
                    {company && <p className="text-slate-500 italic truncate">{company}</p>}
                  </div>
                  <div className="text-right">
                    <p className="text-slate-500 uppercase font-bold text-[8px]">Transaction Reference:</p>
                    <p className="text-slate-300">ID: {generatedTxnId}</p>
                    <p className="text-slate-400">Gateway: UPI Secure</p>
                  </div>
                </div>

                <div className="border-t border-b border-slate-800 py-1.5 flex justify-between font-bold text-[10px]">
                  <span>{service.name} (Service Package)</span>
                  <span className="text-white">₹{service.price.toLocaleString('en-IN')}</span>
                </div>

                <div className="flex justify-between pt-2 text-white font-extrabold text-xs">
                  <span>TOTAL AMOUNT PAID</span>
                  <span className="text-amber-400">₹{service.price.toLocaleString('en-IN')}</span>
                </div>
              </div>

              <div className="flex flex-col gap-2 max-w-sm mx-auto">
                <button
                  type="button"
                  onClick={printInvoice}
                  className="w-full py-3 bg-slate-950 border border-slate-800 hover:border-slate-700 hover:bg-slate-900 text-slate-200 font-bold rounded-xl text-xs transition flex items-center justify-center space-x-2 cursor-pointer"
                >
                  <Download className="w-4 h-4 text-amber-500" />
                  <span>Download / Print Receipt</span>
                </button>
                <button
                  type="button"
                  id="checkout-complete-close-btn"
                  onClick={onClose}
                  className="w-full py-3 bg-gradient-to-r from-amber-500 to-amber-600 text-slate-950 hover:from-amber-400 hover:to-amber-500 font-extrabold rounded-xl text-sm transition"
                >
                  Go to Project Tracker
                </button>
              </div>
            </div>
          )}

        </div>
      </div>
    </div>
  );
}
