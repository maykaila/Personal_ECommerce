"use client";

import { useState } from "react"; // Added missing import
import { auth } from "@/lib/firebase/clientApp";
import { signOut, User } from "firebase/auth";
import Link from "next/link";
import { useRouter } from "next/navigation";
import SettingsModal from "./settings"; // Ensure this path is correct

interface ProfilePopupProps {
  user: User;
  onClose: () => void;
}

export default function ProfilePopup({ user, onClose }: ProfilePopupProps) {
  const router = useRouter();
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);

  const handleLogout = async () => {
    try {
      await signOut(auth);
      onClose();
      router.push("/"); 
    } catch (error) {
      console.error("Logout failed:", error);
    }
  };

  return (
    <>
      {/* Invisible backdrop: If settings is NOT open, click to close popup */}
      {!isSettingsOpen && (
        <div className="fixed inset-0 z-40" onClick={onClose} />
      )}
      
      {/* The Popup Menu */}
      <div className={`absolute right-0 top-full pt-4 w-64 z-50 animate-in fade-in zoom-in duration-200 origin-top-right ${isSettingsOpen ? 'hidden' : 'block'}`}>
        
        {/* The Anchor Triangle */}
        <div className="absolute top-2 right-4 w-4 h-4 bg-white rotate-45 border-l border-t border-main/10 z-0" />

        <div className="relative bg-white rounded-3xl shadow-2xl border border-main/10 overflow-hidden">
          {/* Header Section */}
          <div className="bg-main/5 p-6 border-b border-main/5">
            <p className="text-xs font-bold text-main/40 uppercase tracking-widest mb-1 text-left">Signed in as</p>
            <p className="text-main font-bold truncate text-left">{user.displayName || "Treat Lover"}</p>
            <p className="text-xs text-main/60 truncate text-left">{user.email}</p>
          </div>

          {/* Links Section */}
          <div className="p-2 relative bg-white">
            <Link 
              href="/pages/orders" 
              className="flex items-center gap-3 p-3 rounded-2xl hover:bg-background text-main transition group"
              onClick={onClose}
            >
             {/* <span className="text-lg group-hover:scale-110 transition">📦</span> */}
              <span className="font-medium text-main">My Orders</span>
            </Link>
            
            <button 
              onClick={() => setIsSettingsOpen(true)} 
              className="w-full flex items-center gap-3 p-3 rounded-2xl hover:bg-background text-main transition group"
            >
              {/*<span className="text-lg group-hover:scale-110 transition">⚙️</span>*/}
              <span className="font-medium text-main text-left">Account Settings</span>
            </button>
          </div>

          {/* Footer Section */}
          <div className="p-2 bg-gray-50/50 relative">
            <button 
              onClick={handleLogout}
              className="w-full flex items-center gap-3 p-3 rounded-2xl text-red-500 hover:bg-red-50 transition font-bold"
            >
              {/*<span className="text-lg">👋</span>*/}
              <span>Logout</span>
            </button>
          </div>
        </div>
      </div>

      {/* Settings Modal - Renders on top of everything */}
      {isSettingsOpen && (
        <SettingsModal 
          onCloseAction={() => { // Change this from onClose to onCloseAction
            setIsSettingsOpen(false);
            onClose(); 
          }} 
        />
      )}
    </>
  );
}