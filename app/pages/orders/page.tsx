"use client";

import { useState, useEffect } from 'react';
import { auth, db } from '@/lib/firebase/clientApp';
import { collection, query, where, getDocs, orderBy } from 'firebase/firestore';
import Header from "../../components/header";
import Footer from "../../components/footer";
import Link from "next/link";
import { useRouter } from "next/navigation"; // 1. Import useRouter

export default function OrdersPage() {
  const [orders, setOrders] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const router = useRouter(); // 2. Initialize router

  useEffect(() => {
    const fetchOrders = async (uid: string) => {
      try {
        const q = query(
          collection(db, "orders"),
          where("userId", "==", uid),
          orderBy("createdAt", "desc")
        );
        const querySnapshot = await getDocs(q);
        const data = querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
        setOrders(data);
      } catch (err) {
        console.error("Scroll reading error:", err);
      } finally {
        setLoading(false);
      }
    };

    const unsubscribe = auth.onAuthStateChanged((user) => {
      if (user) fetchOrders(user.uid);
      else setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-background selection:bg-accent/20">
      <Header />
      <main className="flex-grow max-w-4xl mx-auto w-full px-8 py-12">
        
        {/* 3. NEW BACK BUTTON */}
        <button 
          onClick={() => router.push('/')} 
          className="group flex items-center gap-2 mb-8 text-xs font-black uppercase tracking-widest text-main/40 hover:text-accent transition-all"
        >
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={3} stroke="currentColor" className="w-3 h-3 transition-transform group-hover:-translate-x-1">
            <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 19.5 3 12m0 0 7.5-7.5M3 12h18" />
          </svg>
          Back to Grimoire
        </button>

        <h2 className="text-3xl font-black uppercase italic mb-12 border-b border-main/10 pb-6">Your Ritual History</h2>

        {loading ? (
          <div className="text-center py-20">
            <p className="text-xs font-black uppercase tracking-[0.3em] animate-pulse text-main/30">Reading the scrolls...</p>
          </div>
        ) : orders.length > 0 ? (
          <div className="space-y-6">
            {orders.map((order) => (
              <div key={order.id} className="bg-white p-8 rounded-[2.5rem] border border-main/5 shadow-sm hover:shadow-md transition-shadow">
                <div className="flex flex-col sm:flex-row justify-between items-start gap-4 mb-6">
                  <div>
                    <span className="bg-accent/10 text-accent text-[10px] font-black px-3 py-1 rounded-full uppercase tracking-widest">
                      {order.status}
                    </span>
                    <h3 className="text-lg font-black text-main uppercase mt-3">Ritual #{order.orderId}</h3>
                    <p className="text-xs text-main/40 font-bold">{new Date(order.createdAt).toLocaleDateString()}</p>
                  </div>
                  <div className="text-left sm:text-right">
                    <p className="text-[10px] font-bold text-main/30 uppercase tracking-widest mb-1">Total Offering</p>
                    <p className="text-2xl font-black text-main">₱{order.total.toFixed(2)}</p>
                  </div>
                </div>

                <div className="flex gap-4 overflow-x-auto pb-2 scrollbar-hide">
                  {order.items.map((item: any, idx: number) => (
                    <div key={idx} className="shrink-0 group relative">
                      <div className="w-16 h-16 rounded-2xl border border-main/5 overflow-hidden shadow-sm">
                        <img src={item.image} alt={item.name} className="w-full h-full object-cover transition-transform group-hover:scale-110" />
                      </div>
                      <div className="absolute -bottom-1 -right-1 bg-white text-main text-[8px] font-black px-1.5 py-0.5 rounded-md border border-main/10 shadow-sm">
                         x1
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-20">
            <span className="text-6xl mb-6 block">📜</span>
            <h2 className="text-2xl font-black uppercase italic text-main tracking-tighter">No Past Rituals</h2>
            <p className="text-main/40 mt-2 max-w-xs mx-auto">Your history scroll is empty. Once you bind an enchantment, it will appear here.</p>
            <Link href="/" className="mt-8 inline-block bg-main text-white px-8 py-3 rounded-full font-bold text-xs uppercase tracking-widest shadow-lg hover:bg-accent transition-all">
              Begin a Ritual
            </Link>
          </div>
        )}
      </main>
      <Footer />
    </div>
  );
}