"use client";

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { auth, db } from '@/lib/firebase/clientApp'; 
import { onAuthStateChanged, User } from 'firebase/auth';
import { doc, onSnapshot } from 'firebase/firestore';
import ProfilePopup from './profile';

export default function Header() {
  const [user, setUser] = useState<User | null>(null);
  const [trayCount, setTrayCount] = useState(0);
  const [isPopupOpen, setIsPopupOpen] = useState(false);

  useEffect(() => {
    let unsubTray: (() => void) | null = null;

    const unsubscribeAuth = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      
      if (currentUser) {
        const trayRef = doc(db, "trays", currentUser.uid);
        unsubTray = onSnapshot(trayRef, 
          (doc) => {
            if (doc.exists()) {
              setTrayCount(doc.data().items?.length || 0);
            } else {
              setTrayCount(0);
            }
          },
          (error) => {
            if (error.code !== 'permission-denied') {
              console.error("Tray listener error:", error);
            }
          }
        );
      } else {
        if (unsubTray) {
          unsubTray();
          unsubTray = null;
        }
        setTrayCount(0);
      }
    });

    return () => {
      unsubscribeAuth();
      if (unsubTray) unsubTray();
    };
  }, []);

  return (
    <header className="relative flex justify-between items-center px-8 py-3 bg-background/80 backdrop-blur-md sticky top-0 z-50 border-b border-main/10 transition-all">
      
      {/* Left: Logo */}
      <Link href="/">
        <h1 className="text-2xl font-bold text-accent tracking-tight cursor-pointer leading-none relative z-20">
          🍰 Precious Treats
        </h1>
      </Link>

      {/* Center: Navigation Links */}
      <nav className="absolute left-1/2 -translate-x-1/2 hidden md:flex items-center space-x-8">
        <Link href="/pages/about" className="text-xs font-black uppercase tracking-[0.2em] text-main/40 hover:text-accent transition-colors">
          About
        </Link>
        <Link href="/pages/team" className="text-xs font-black uppercase tracking-[0.2em] text-main/40 hover:text-accent transition-colors">
          Team
        </Link>
        <Link href="/pages/contact" className="text-xs font-black uppercase tracking-[0.2em] text-main/40 hover:text-accent transition-colors">
          Contact
        </Link>
      </nav>

      {/* Right: Tray & Profile */}
      <div className="flex items-center space-x-5 z-20">
        <Link href="/pages/tray">
          <div className="bg-accent text-white py-2.5 px-6 rounded-full text-sm font-bold cursor-pointer hover:brightness-110 transition shadow-md active:scale-95 leading-none">
            Tray ({trayCount})
          </div>
        </Link>

        <div className="relative flex items-center">
          {user ? (
            <button 
              onClick={() => setIsPopupOpen(!isPopupOpen)} 
              className={`transition p-1.5 rounded-full ${isPopupOpen ? 'text-accent bg-accent/5' : 'text-main/70 hover:text-accent'}`}
            >
              <svg xmlns="http://www.w3.org/2000/svg" fill={isPopupOpen ? "currentColor" : "none"} viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-6 h-6">
                <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 6a3.75 3.75 0 1 1-7.5 0 3.75 3.75 0 0 1 7.5 0ZM4.501 20.118a7.5 7.5 0 0 1 14.998 0A17.933 17.933 0 0 1 12 21.75c-2.676 0-5.216-.584-7.499-1.632Z" />
              </svg>
            </button>
          ) : (
            <Link href="/auths/login" className="text-main/70 hover:text-accent transition p-1.5">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-6 h-6">
                <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 6a3.75 3.75 0 1 1-7.5 0 3.75 3.75 0 0 1 7.5 0ZM4.501 20.118a7.5 7.5 0 0 1 14.998 0A17.933 17.933 0 0 1 12 21.75c-2.676 0-5.216-.584-7.499-1.632Z" />
              </svg>
            </Link>
          )}
          {isPopupOpen && user && <ProfilePopup user={user} onClose={() => setIsPopupOpen(false)} />}
        </div>
      </div>
    </header>
  );
}