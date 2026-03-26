"use client";

import { useState, useEffect } from 'react';
import { db, auth } from '@/lib/firebase/clientApp';
import { doc, setDoc, deleteDoc } from 'firebase/firestore';

interface CheckoutModalProps {
  isOpen: boolean;
  onClose: () => void;
  total: number;
  items: any[];
}

export default function CheckoutModal({ isOpen, onClose, total, items }: CheckoutModalProps) {
  const [step, setStep] = useState<'form' | 'processing' | 'success'>('form');
  const [loadingText, setLoadingText] = useState("Gathering Ingredients...");
  const [formData, setFormData] = useState({ firstName: "", lastName: "", address: "", zipCode: "", cardNumber: "", expiry: "", cvv: "" });

  const handleInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    let { name, value } = e.target;
    if (name === "cardNumber") value = value.replace(/\D/g, '').replace(/(.{4})/g, '$1 ').trim().slice(0, 19);
    if (name === "expiry") value = value.replace(/\D/g, '').replace(/(\d{2})(\d{0,2})/, '$1/$2').slice(0, 5);
    if (name === "cvv" || name === "zipCode") value = value.replace(/\D/g, '');
    setFormData({ ...formData, [name]: value });
  };

  const startRitual = () => {
    if (!formData.firstName || !formData.address || formData.cardNumber.length < 19) {
      alert("Please complete the scrolls properly.");
      return;
    }
    setStep('processing');
  };

  const handleFinalizeRitual = async () => {
    if (auth.currentUser) {
      const orderId = `PT-${Math.floor(Math.random() * 90000) + 10000}`;
      const orderRef = doc(db, "orders", `${auth.currentUser.uid}_${Date.now()}`);
      
      const rawDigits = formData.cardNumber.replace(/\s/g, "");
      const masked = rawDigits.replace(/\d(?=\d{4})/g, "X");
      const finalMaskedNumber = masked.replace(/(.{4})/g, '$1 ').trim();

      try {
        await setDoc(orderRef, {
          userId: auth.currentUser.uid,
          orderId,
          items, 
          total,
          customer: { name: `${formData.firstName} ${formData.lastName}`, address: formData.address, zip: formData.zipCode },
          paymentInfo: { cardType: "Visa/Mastercard (Demo)", maskedNumber: finalMaskedNumber, status: "Mock Authorized" },
          status: "Enchanted",
          createdAt: new Date().toISOString()
        });
        await deleteDoc(doc(db, "trays", auth.currentUser.uid));
      } catch (error) { console.error(error); }
    }
  };

  useEffect(() => {
    if (isOpen && step === 'processing') {
      const texts = ["Validating Spells...", "Binding Ritual...", "Finalizing..."];
      let i = 0;
      const interval = setInterval(() => {
        if (i < texts.length) { setLoadingText(texts[i]); i++; } 
        else { handleFinalizeRitual().then(() => setStep('success')); clearInterval(interval); }
      }, 800);
      return () => clearInterval(interval);
    }
  }, [isOpen, step]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex flex-col justify-end md:justify-center items-center bg-main/60 backdrop-blur-xl">
    <div className="absolute inset-0 z-0" onClick={onClose} />
    
    {/* Remove 'overflow-hidden' and use 'h-auto' to let it sit naturally */}
    <div className="relative z-10 bg-background w-full max-w-lg rounded-t-[2.5rem] md:rounded-[2.5rem] shadow-2xl border border-white/10 animate-in slide-in-from-bottom md:zoom-in duration-500">
      
      {/* Reduced padding from p-10 to p-8, and removed 'overflow-y-auto' */}
      <div className="p-7 md:p-9">
        
        {/* Mobile Handle (Slightly smaller) */}
        <div className="md:hidden w-8 h-1 bg-main/5 rounded-full mx-auto mb-4" />

        {step === 'form' && (
          <div className="space-y-4"> {/* Reduced from space-y-6 */}
            <h2 className="text-2xl md:text-3xl font-abril text-main tracking-normal text-center mb-4">
              Checkout Ritual
            </h2>
            
            {/* Slimmer Security Notice */}
            <div className="py-2 px-4 bg-amber-50/50 border border-amber-200/50 rounded-xl">
              <p className="text-[8px] font-black text-amber-800 uppercase tracking-tighter text-center italic">
                Demo Environment: Do not use real info
              </p>
            </div>

            <div className="space-y-4">
              {/* SHIPPING */}
              <section className="space-y-2">
                <p className="text-[8px] font-black uppercase tracking-[0.3em] text-accent border-b border-main/5 pb-1 ml-1">Shipping</p>
                <div className="grid grid-cols-2 gap-2">
                  <input name="firstName" placeholder="First Name" onChange={handleInput} className="bg-white/40 border border-main/5 rounded-xl p-2.5 text-xs outline-none focus:ring-1 focus:ring-accent" />
                  <input name="lastName" placeholder="Last Name" onChange={handleInput} className="bg-white/40 border border-main/5 rounded-xl p-2.5 text-xs outline-none focus:ring-1 focus:ring-accent" />
                </div>
                <div className="grid grid-cols-3 gap-2">
                  <input name="address" placeholder="Address" onChange={handleInput} className="col-span-2 bg-white/40 border border-main/5 rounded-xl p-2.5 text-xs outline-none focus:ring-1 focus:ring-accent" />
                  <input name="zipCode" placeholder="Zip" onChange={handleInput} maxLength={5} className="bg-white/40 border border-main/5 rounded-xl p-2.5 text-xs outline-none focus:ring-1 focus:ring-accent" />
                </div>
              </section>

              {/* PAYMENT */}
              <section className="space-y-2">
                <p className="text-[8px] font-black uppercase tracking-[0.3em] text-accent border-b border-main/5 pb-1 ml-1">Payment</p>
                <div className="bg-main/5 p-3 rounded-2xl border border-main/10 space-y-2">
                   <input name="cardNumber" placeholder="0000 0000 0000 0000" value={formData.cardNumber} onChange={handleInput} className="w-full bg-white/80 border border-main/5 rounded-xl p-2.5 text-xs font-mono outline-none focus:ring-1 focus:ring-accent" />
                   <div className="grid grid-cols-2 gap-2">
                     <input name="expiry" placeholder="MM/YY" value={formData.expiry} onChange={handleInput} className="bg-white/80 border border-main/5 rounded-xl p-2.5 text-xs outline-none" />
                     <input name="cvv" placeholder="CVV" value={formData.cvv} onChange={handleInput} maxLength={3} className="bg-white/80 border border-main/5 rounded-xl p-2.5 text-xs outline-none" />
                   </div>
                </div>
              </section>
            </div>

            <div className="pt-2 space-y-2">
              <button onClick={startRitual} className="w-full bg-main text-background py-4 rounded-2xl font-black text-[10px] uppercase tracking-widest shadow-xl active:scale-95 hover:brightness-110 transition-all">
                Authorize Ritual (₱{total.toFixed(2)})
              </button>
              <button onClick={onClose} className="w-full text-[8px] font-black text-main/20 uppercase tracking-[0.4em] hover:text-main transition-colors">
                Cancel
              </button>
            </div>
          </div>
        )}

          {step === 'processing' && (
             <div className="py-20 text-center animate-in fade-in">
               <div className="relative w-24 h-24 mx-auto mb-8">
                  <div className="absolute inset-0 border-4 border-accent/20 rounded-full animate-pulse" />
                  <div className="absolute inset-0 border-4 border-accent rounded-full border-t-transparent animate-spin" />
                  <span className="absolute inset-0 flex items-center justify-center text-3xl">🔮</span>
               </div>
               <h2 className="text-xl font-abril italic text-main tracking-widest">{loadingText}</h2>
             </div>
          )}

          {step === 'success' && (
            <div className="p-4 text-center animate-in zoom-in duration-500">
              <span className="text-7xl block mb-6 animate-bounce">✨</span>
              <h2 className="text-3xl font-abril italic text-main mb-2">Success!</h2>
              <p className="text-xs text-main/60 mb-8 px-4 font-bold">Your order has been bound to the heavens.</p>
              <button onClick={() => window.location.href = "/"} className="w-full bg-main text-background py-5 rounded-2xl font-bold uppercase text-xs tracking-widest hover:bg-accent transition-all">Return to Shop</button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}