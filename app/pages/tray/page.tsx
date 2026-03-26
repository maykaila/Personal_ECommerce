"use client";

import { useState, useEffect } from 'react';
import { auth, db } from '@/lib/firebase/clientApp';
import { doc, onSnapshot, updateDoc, arrayUnion } from 'firebase/firestore';
import Header from '../../components/header';
import Footer from '../../components/footer';
import Image from 'next/image';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import CheckoutModal from '../../components/checkout';

export default function TrayPage() {
  const [items, setItems] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [confirmedTotal, setConfirmedTotal] = useState(0);
  const router = useRouter();

  const handleOpenModal = () => {
    setConfirmedTotal(total); // "Freeze" the current total here
    setIsModalOpen(true);
  };

  useEffect(() => {
    const unsubscribe = auth.onAuthStateChanged((user) => {
      if (user) {
        const trayRef = doc(db, "trays", user.uid);
        const unsubSnap = onSnapshot(trayRef, (doc) => {
          if (doc.exists()) {
            setItems(doc.data().items || []);
          } else {
            setItems([]);
          }
          setLoading(false);
        }, (error) => {
          if (error.code !== 'permission-denied') {
            console.error("Firestore Error:", error);
          }
        });
        return () => unsubSnap();
      } else {
        setItems([]);
        setLoading(false);
      }
    });
    return () => unsubscribe();
  }, []);

  // --- GROUPING LOGIC ---
  const groupedItems = items.reduce((acc: any[], item: any) => {
    const existingItem = acc.find(i => i.name === item.name && i.intent === item.intent);
    if (existingItem) {
      existingItem.quantity += 1;
      existingItem.allInstances.push(item);
    } else {
      acc.push({ ...item, quantity: 1, allInstances: [item] });
    }
    return acc;
  }, []);

  // --- QUANTITY LOGIC ---
  const addOne = async (itemTemplate: any) => {
    if (!auth.currentUser) return;
    const trayRef = doc(db, "trays", auth.currentUser.uid);
    const newItem = {
      name: itemTemplate.name,
      price: itemTemplate.price,
      image: itemTemplate.image,
      intent: itemTemplate.intent,
      uniqueId: `${itemTemplate.name}-${Date.now()}`
    };
    await updateDoc(trayRef, { items: arrayUnion(newItem) });
  };

  const removeOne = async (instances: any[]) => {
    if (!auth.currentUser || instances.length === 0) return;
    const trayRef = doc(db, "trays", auth.currentUser.uid);
    const newItems = [...items];
    const index = newItems.findIndex(i => i.uniqueId === instances[0].uniqueId);
    
    if (index > -1) {
      newItems.splice(index, 1);
      await updateDoc(trayRef, { items: newItems });
    }
  };

  const subtotal = items.reduce((acc, item) => acc + item.price, 0);
  const deliveryFee = items.length > 0 ? 100.00 : 0;
  const total = subtotal + deliveryFee;

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <p className="text-sm font-black uppercase tracking-[0.4em] animate-pulse text-main/30">🔮 Summoning Ritual...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-background text-main">
      <Header />
      <main className="flex-grow max-w-6xl mx-auto w-full px-8 py-12">
        
        {/* NEW BACK BUTTON */}
        <button 
          onClick={() => router.back()} 
          className="group flex items-center gap-2 mb-8 text-xs font-black uppercase tracking-widest text-main/40 hover:text-accent transition-all"
        >
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={3} stroke="currentColor" className="w-3 h-3 transition-transform group-hover:-translate-x-1">
            <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 19.5 3 12m0 0 7.5-7.5M3 12h18" />
          </svg>
          Back to Grimoire
        </button>

        <h2 className="text-3xl font-black uppercase italic mb-12 border-b border-main/10 pb-6">Your Ritual Tray</h2>
        
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-16">
          {/* Grouped Items List */}
          <div className="lg:col-span-2 space-y-4">
            {groupedItems.length > 0 ? (
              groupedItems.map((group) => (
                <div key={`${group.name}-${group.intent}`} className="flex gap-6 items-center bg-white p-6 rounded-[2.5rem] border border-main/5 shadow-sm hover:shadow-md transition-all">
                  
                  <div className="relative w-24 h-24 rounded-2xl overflow-hidden border border-main/10 shrink-0">
                    <Image src={group.image} alt={group.name} fill className="object-cover" />
                  </div>
                  
                  <div className="flex-grow">
                    <h3 className="font-bold text-lg leading-tight text-main">{group.name}</h3>
                    <p className="text-[10px] text-accent font-black uppercase tracking-[0.2em] mt-1">{group.intent}</p>
                  </div>

                  {/* +/- Controls */}
                  <div className="flex items-center bg-background rounded-full p-1 border border-main/5 gap-1">
                    <button 
                      onClick={() => removeOne(group.allInstances)}
                      className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-white transition shadow-sm active:scale-90"
                    >
                      <span className="font-black text-main/40">−</span>
                    </button>
                    <span className="w-8 text-center font-black text-sm">{group.quantity}</span>
                    <button 
                      onClick={() => addOne(group)}
                      className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-white transition shadow-sm active:scale-90"
                    >
                      <span className="font-black text-main/40">+</span>
                    </button>
                  </div>

                  {/* Price & Trash */}
                  <div className="flex items-center gap-6 min-w-[120px] justify-end">
                    <p className="font-black text-lg text-main/80">₱{(group.price * group.quantity).toFixed(2)}</p>
                    <button 
                      onClick={() => removeOne(group.allInstances)} 
                      className="p-2 text-red-300 hover:text-red-500 transition-colors"
                    >
                      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" className="w-5 h-5">
                        <path strokeLinecap="round" strokeLinejoin="round" d="m14.74 9-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 0 1-2.244 2.077H8.084a2.25 2.25 0 0 1-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 0 0-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 0 1 3.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 0 0-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 0 0-7.5 0" />
                      </svg>
                    </button>
                  </div>
                </div>
              ))
            ) : (
              <div className="text-center py-32 space-y-6">
                <p className="text-main/30 italic text-xl">Your tray is empty of enchantments.</p>
                <Link href="/" className="inline-block bg-main text-white px-10 py-4 rounded-full font-bold shadow-xl hover:bg-accent transition-all active:scale-95">
                  Browse Grimoire
                </Link>
              </div>
            )}
          </div>

          {/* Order Summary Column */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-[3rem] p-8 border border-main/5 shadow-2xl sticky top-28">
              <h3 className="font-black uppercase tracking-[0.2em] text-xs mb-8 border-b border-main/5 pb-4 text-accent">Summary</h3>
              
              <div className="space-y-4 text-sm font-medium">
                <div className="flex justify-between">
                  <span className="opacity-40 uppercase tracking-tighter font-bold">Subtotal</span>
                  <span className="font-black">₱{subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="opacity-40 uppercase tracking-tighter font-bold">Offerings</span>
                  <span className="font-black">₱{deliveryFee.toFixed(2)}</span>
                </div>
                <div className="h-[1px] bg-main/5 my-4"></div>
                <div className="flex justify-between text-2xl font-black">
                  <span>Total</span>
                  <span className="text-accent italic">₱{total.toFixed(2)}</span>
                </div>
              </div>

              <button 
                onClick={handleOpenModal}
                disabled={items.length === 0}
                className="w-full bg-main text-white py-6 rounded-2xl font-bold mt-10 shadow-xl hover:shadow-accent/20 hover:bg-accent transition-all active:scale-95 uppercase tracking-widest text-xs disabled:opacity-30 disabled:cursor-not-allowed"
              >
                Complete Ritual
              </button>
            </div>
          </div>
        </div>
      </main>

      <CheckoutModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        total={confirmedTotal} 
        items={items} // ADD THIS LINE HERE!
      />

      <Footer />
    </div>
  );
}