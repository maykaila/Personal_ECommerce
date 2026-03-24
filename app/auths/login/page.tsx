"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link"; // 1. Import Link from next/link
import { auth } from "@/lib/firebase/clientApp";
import { 
  signInWithEmailAndPassword, 
  GoogleAuthProvider, 
  signInWithPopup 
} from "firebase/auth";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const router = useRouter();

  const handlePostLoginRedirect = () => {
    const pendingItem = localStorage.getItem('pending-enchantment');
    
    if (pendingItem) {
      const currentTray = JSON.parse(localStorage.getItem('ritual-tray') || '[]');
      const updatedTray = [...currentTray, JSON.parse(pendingItem)];
      
      localStorage.setItem('ritual-tray', JSON.stringify(updatedTray));
      localStorage.removeItem('pending-enchantment');
      router.push('/pages/tray');
    } else {
      router.push('/');
    }
  };

  const handleEmailLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    try {
      await signInWithEmailAndPassword(auth, email, password);
      handlePostLoginRedirect();
    } catch (err: any) {
      setError("Invalid email or password.");
    }
  };

  const handleGoogleLogin = async () => {
    const provider = new GoogleAuthProvider();
    try {
      await signInWithPopup(auth, provider);
      handlePostLoginRedirect();
    } catch (err: any) {
      setError("Google sign-in failed.");
    }
  };

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4 selection:bg-accent/20">
      {/* Reduced max-width and padding (p-10 -> p-8) */}
      <div className="bg-white p-8 rounded-[2.5rem] shadow-2xl w-full max-w-[360px] border border-main/5 animate-in fade-in zoom-in duration-500">
        
        <div className="text-center mb-6"> {/* Tightened margin */}
          <span className="text-4xl block mb-2">🍰</span>
          <h2 className="text-2xl font-black text-main tracking-tight italic uppercase">Welcome Back</h2>
          <p className="text-[10px] font-black uppercase tracking-widest text-accent/50">Continue your ritual</p>
        </div>

        {error && (
          <div className="bg-red-50 text-red-500 text-[9px] font-black uppercase p-3 rounded-xl mb-4 text-center border border-red-100">
            {error}
          </div>
        )}

        <form onSubmit={handleEmailLogin} className="space-y-3"> {/* Reduced gap */}
          <div className="space-y-1">
            <p className="text-[9px] font-black uppercase tracking-widest text-main/30 ml-3">Email</p>
            <input type="email" required className="w-full p-3.5 rounded-xl bg-background border border-main/5 outline-accent text-sm font-medium transition-all" placeholder="Your scroll..." onChange={(e) => setEmail(e.target.value)} />
          </div>
          <div className="space-y-1">
            <p className="text-[9px] font-black uppercase tracking-widest text-main/30 ml-3">Password</p>
            <input type="password" required className="w-full p-3.5 rounded-xl bg-background border border-main/5 outline-accent text-sm font-medium transition-all" placeholder="••••••••" onChange={(e) => setPassword(e.target.value)} />
          </div>
          
          <button type="submit" className="w-full bg-main text-white py-4 rounded-xl font-black shadow-lg hover:bg-accent hover:shadow-accent/20 transition-all active:scale-95 uppercase text-[10px] tracking-[0.2em] mt-2">
            Bind Session
          </button>
        </form>

        <div className="relative my-6"> {/* Tightened divider */}
          <div className="absolute inset-0 flex items-center"><span className="w-full border-t border-main/5"></span></div>
          <div className="relative flex justify-center text-[9px] uppercase font-black tracking-widest"><span className="bg-white px-3 text-main/20">Or use magic</span></div>
        </div>

        <button onClick={handleGoogleLogin} className="w-full flex items-center justify-center gap-2 bg-white border border-main/10 py-3 rounded-xl font-bold text-xs text-main/60 hover:bg-main/5 transition-all shadow-sm">
          <img src="https://www.gstatic.com/firebasejs/ui/2.0.0/images/auth/google.svg" className="w-4 h-4" alt="Google" />
          Google Account
        </button>

        <div className="mt-6 text-center">
          <p className="text-[10px] font-black text-main/30 uppercase tracking-widest">
            New? <Link href="/auths/signup" className="text-accent hover:underline decoration-2 underline-offset-4">Join Us</Link>
          </p>
        </div>
      </div>
    </div>
  );
}