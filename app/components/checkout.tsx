"use client";

import { useState, useEffect } from 'react';
import { db, auth } from '@/lib/firebase/clientApp';
import { doc, setDoc, deleteDoc } from 'firebase/firestore';

interface CheckoutModalProps {
  isOpen: boolean;
  onClose: () => void;
  total: number;
  items: any[]; // Added this prop
}

export default function CheckoutModal({ isOpen, onClose, total, items }: CheckoutModalProps) {
  const [step, setStep] = useState<'processing' | 'success'>('processing');
  const [loadingText, setLoadingText] = useState("Gathering Ingredients...");

  const handleFinalizeRitual = async () => {
    if (auth.currentUser) {
      const orderId = `PT-${Math.floor(Math.random() * 90000) + 10000}`;
      const orderRef = doc(db, "orders", `${auth.currentUser.uid}_${Date.now()}`);
      
      try {
        // 1. Save to 'orders' collection
        await setDoc(orderRef, {
          userId: auth.currentUser.uid,
          orderId: orderId,
          items: items, 
          total: total,
          status: "Enchanted",
          createdAt: new Date().toISOString()
        });

        // 2. Delete the temporary tray
        await deleteDoc(doc(db, "trays", auth.currentUser.uid));
      } catch (error) {
        console.error("Ritual failed to bind:", error);
      }
    }
  };

  useEffect(() => {
    if (isOpen) {
      const texts = ["Purifying Tray...", "Infusing Intentions...", "Binding Spells...", "Finalizing Ritual..."];
      let i = 0;
      const interval = setInterval(() => {
        if (i < texts.length) {
          setLoadingText(texts[i]);
          i++;
        } else {
          handleFinalizeRitual().then(() => {
            setStep('success');
            clearInterval(interval);
          });
        }
      }, 1000);
      return () => clearInterval(interval);
    } else {
      // Reset state when modal closes
      setStep('processing');
      setLoadingText("Gathering Ingredients...");
    }
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-6 bg-main/40 backdrop-blur-md animate-in fade-in duration-500">
      <div className="bg-white p-10 rounded-[3rem] shadow-2xl text-center max-w-sm w-full border border-main/5 animate-in zoom-in duration-300">
        
        {step === 'processing' ? (
          <div className="py-8">
            <div className="relative w-20 h-20 mx-auto mb-8">
              <div className="absolute inset-0 border-4 border-accent/20 rounded-full"></div>
              <div className="absolute inset-0 border-4 border-accent rounded-full border-t-transparent animate-spin"></div>
              <span className="absolute inset-0 flex items-center justify-center text-2xl">🔮</span>
            </div>
            <h2 className="text-xl font-black uppercase italic text-main tracking-widest leading-tight">{loadingText}</h2>
            <p className="text-[10px] font-bold text-main/40 mt-4 uppercase tracking-[0.3em]">Do not close the grimoire</p>
          </div>
        ) : (
          <div className="animate-in zoom-in duration-500">
            <span className="text-6xl block mb-6 animate-bounce">✨</span>
            <h2 className="text-2xl font-black uppercase italic text-main mb-2 tracking-tighter">Ritual Bound</h2>
            
            <div className="bg-background/50 rounded-2xl p-4 mb-6 border border-main/5">
              <p className="text-[10px] font-black uppercase tracking-widest text-main/40 mb-1">Offering Accepted</p>
              <p className="text-lg font-black text-accent">₱{total.toFixed(2)}</p>
              {/* <p className="text-[9px] font-bold text-main/30 mt-2 uppercase tracking-tighter italic">Charged to Card ending in •••• 4242</p> */}
            </div>

            <p className="text-sm text-main/60 mb-8 leading-relaxed px-4">
                Your enchantments are being prepared. Check your email for the tracking scroll.
            </p>
            
            <button 
                onClick={() => window.location.href = "/"}
                className="w-full bg-main text-white py-5 rounded-2xl font-bold shadow-xl hover:bg-accent transition-all active:scale-95 uppercase text-xs tracking-widest"
            >
                Return to Shop
            </button>
          </div>
        )}
      </div>
    </div>
  );
}