"use client";

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { auth, db } from '@/lib/firebase/clientApp'; 
import { onAuthStateChanged, User } from 'firebase/auth';
import { doc, onSnapshot } from 'firebase/firestore';
import { useRouter } from 'next/navigation';
import ProfilePopup from './profile';

export default function Header() {
  const router = useRouter(); 
  const [user, setUser] = useState<User | null>(null);
  const [trayCount, setTrayCount] = useState(0);
  const [isPopupOpen, setIsPopupOpen] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    if (isMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
  }, [isMenuOpen]);

  useEffect(() => {
    let unsubTray: (() => void) | null = null;
    const unsubscribeAuth = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      if (currentUser) {
        const trayRef = doc(db, "trays", currentUser.uid);
        unsubTray = onSnapshot(trayRef, (doc) => {
          setTrayCount(doc.exists() ? doc.data().items?.length || 0 : 0);
        });
      } else {
        if (unsubTray) unsubTray();
        setTrayCount(0);
      }
    });
    return () => {
      unsubscribeAuth();
      if (unsubTray) unsubTray();
    };
  }, []);

  return (
    <>
      <header className="relative flex justify-between items-center px-6 md:px-8 py-3 bg-background/80 backdrop-blur-md sticky top-0 z-[100] border-b border-main/10 transition-all">
        
        {/* LEFT: Logo & Hamburger */}
        <div className="flex items-center gap-4 relative z-[110]">
          <button 
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden p-1 text-main hover:text-accent transition-colors"
          >
            {isMenuOpen ? (
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" className="w-6 h-6">
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              </svg>
            ) : (
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" className="w-6 h-6">
                <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 9h16.5m-16.5 6.75h16.5" />
              </svg>
            )}
          </button>
          
          <Link href="/">
            <h1 className="font-abril text-xl md:text-2xl text-accent cursor-pointer leading-none">
              🍰 Precious Treats
            </h1>
          </Link>
        </div>

        {/* CENTER: Desktop Nav */}
        <nav className="absolute left-1/2 -translate-x-1/2 hidden md:flex items-center space-x-8">
          <Link href="/" className="text-[12px] font-black uppercase tracking-[0.15em] text-main/70 hover:text-accent transition-all">Home</Link>
          <Link href="/pages/about" className="text-[12px] font-black uppercase tracking-[0.15em] text-main/70 hover:text-accent transition-all">About</Link>
          <Link href="/pages/team" className="text-[12px] font-black uppercase tracking-[0.15em] text-main/70 hover:text-accent transition-all">Team</Link>
          <Link href="/pages/contact" className="text-[12px] font-black uppercase tracking-[0.15em] text-main/70 hover:text-accent transition-all">Contact</Link>
        </nav>

        {/* RIGHT: Tray & Profile */}
        <div className="flex items-center space-x-3 md:space-x-5 relative z-[110]">
          <Link href="/pages/tray">
            <div className="bg-accent text-white py-2 px-4 md:py-2.5 md:px-6 rounded-full text-[10px] md:text-sm font-bold cursor-pointer hover:brightness-110 transition shadow-md active:scale-95 leading-none">
              Tray ({trayCount})
            </div>
          </Link>

          <div className="relative flex items-center">
            <button 
              onClick={() => {
                if (user) {
                  setIsPopupOpen(!isPopupOpen);
                } else {
                  router.push('/auths/login');
                }
              }} 
              className={`transition p-1.5 rounded-full ${isPopupOpen ? 'text-accent bg-accent/5' : 'text-main/70 hover:text-accent'}`}
            >
              <svg xmlns="http://www.w3.org/2000/svg" fill={isPopupOpen ? "currentColor" : "none"} viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-6 h-6">
                <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 6a3.75 3.75 0 1 1-7.5 0 3.75 3.75 0 0 1 7.5 0ZM4.501 20.118a7.5 7.5 0 0 1 14.998 0A17.933 17.933 0 0 1 12 21.75c-2.676 0-5.216-.584-7.499-1.632Z" />
              </svg>
            </button>
            {isPopupOpen && user && <ProfilePopup user={user} onClose={() => setIsPopupOpen(false)} />}
          </div>
        </div>
      </header>

      {/* MOBILE MENU OVERLAY */}
      {isMenuOpen && (
        <>
          {/* 1. Backdrop - Highest possible background layer */}
          <div 
            className="fixed inset-0 bg-main/40 backdrop-blur-md z-[150] md:hidden animate-in fade-in duration-300"
            onClick={() => setIsMenuOpen(false)}
          />

          {/* 2. Sidebar - Absolute highest layer */}
          <div className="fixed top-0 left-0 h-full w-[75%] bg-background z-[160] md:hidden shadow-[25px_0_50px_-12px_rgba(0,0,0,0.5)] animate-in slide-in-from-left duration-500 border-r border-main/5">
            <div className="p-8 border-b border-main/5 flex justify-between items-center">
               <h2 className="text-xs font-black uppercase tracking-[0.3em] text-accent">Menu</h2>
               <button onClick={() => setIsMenuOpen(false)} className="text-main/50 hover:text-accent transition-colors">
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" className="w-5 h-5">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                  </svg>
               </button>
            </div>

            <nav className="flex flex-col items-start p-10 space-y-6">
              <Link onClick={() => setIsMenuOpen(false)} href="/" className="text-2xl font-black uppercase tracking-tighter text-main hover:text-accent transition-all active:scale-95">Home</Link>
              <Link onClick={() => setIsMenuOpen(false)} href="/pages/about" className="text-2xl font-black uppercase tracking-tighter text-main hover:text-accent transition-all active:scale-95">About</Link>
              <Link onClick={() => setIsMenuOpen(false)} href="/pages/team" className="text-2xl font-black uppercase tracking-tighter text-main hover:text-accent transition-all active:scale-95">Team</Link>
              <Link onClick={() => setIsMenuOpen(false)} href="/pages/contact" className="text-2xl font-black uppercase tracking-tighter text-main hover:text-accent transition-all active:scale-95">Contact</Link>
              <div className="w-12 h-[2px] bg-accent/20 mt-4" />
              <p className="text-[10px] font-black uppercase tracking-[0.4em] text-main/30 pt-4 leading-relaxed">Baked with <br /> intention 🍰</p>
            </nav>
          </div>
        </>
      )}
    </>
  );
}