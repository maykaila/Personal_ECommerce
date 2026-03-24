"use client";

import { useState } from "react";
import { auth, db } from "@/lib/firebase/clientApp";
import { 
  createUserWithEmailAndPassword, 
  updateProfile, 
  GoogleAuthProvider, 
  signInWithPopup 
} from "firebase/auth";
import { doc, setDoc, getDoc } from "firebase/firestore";
import { getAdditionalUserInfo } from "firebase/auth";
import Link from "next/link";

export default function SignupPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const saveUserToFirestore = async (user: any, displayName: string) => {
    const userRef = doc(db, "users", user.uid);
    const userSnap = await getDoc(userRef);

    if (!userSnap.exists()) {
      await setDoc(userRef, {
        name: displayName,
        email: user.email,
        createdAt: new Date(),
        itemsInTray: []
      });
    }
  };

  const handleSignup = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    try {
      const userCredential = await createUserWithEmailAndPassword(auth, email, password);
      await updateProfile(userCredential.user, { displayName: name });
      await saveUserToFirestore(userCredential.user, name);
      window.location.href = "/"; 
    } catch (err: any) {
      setError(err.code === "auth/email-already-in-use" ? "Email already exists." : "Signup failed.");
    }
  };

  const handleGoogleSignup = async () => {
    const provider = new GoogleAuthProvider();
    try {
      const result = await signInWithPopup(auth, provider);
      const details = getAdditionalUserInfo(result);
      
      // 1. If it's a new user, save their scroll to Firestore
      if (details?.isNewUser) {
        try {
          await saveUserToFirestore(result.user, result.user.displayName || "Valued Customer");
        } catch (fsError) {
          console.warn("Firestore sync delayed.");
        }
      }

      // 2. Regardless of if they are new or old, if we got here, they are authenticated!
      // Just send them home (or to the tray if they have a pending item)
      window.location.href = "/";

    } catch (err: any) {
      if (err.code !== 'auth/popup-closed-by-user') {
        setError("Google connection interrupted.");
      }
    }
  };

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4 selection:bg-accent/20">
      {/* Consistent 360px width and 2.5rem rounding */}
      <div className="bg-white p-8 rounded-[2.5rem] shadow-2xl w-full max-w-[360px] border border-main/5 animate-in fade-in zoom-in duration-500">
        
        <div className="text-center mb-6">
          <span className="text-4xl block mb-2">🍰</span>
          <h2 className="text-2xl font-black text-main tracking-tight italic uppercase leading-tight">Join the Coven</h2>
          <p className="text-[10px] font-black uppercase tracking-widest text-accent/50 mt-1">Start your ritual today</p>
        </div>

        {error && (
          <div className="bg-red-50 text-red-500 text-[9px] font-black uppercase p-3 rounded-xl mb-4 text-center border border-red-100">
            {error}
          </div>
        )}

        {/* Google Signup - Styled like Login */}
        <button 
          onClick={handleGoogleSignup} 
          className="w-full flex items-center justify-center gap-2 bg-white border border-main/10 py-3 rounded-xl font-bold text-xs text-main/60 hover:bg-main/5 transition-all shadow-sm"
        >
          <img src="https://www.gstatic.com/firebasejs/ui/2.0.0/images/auth/google.svg" className="w-4 h-4" alt="Google" />
          Google Account
        </button>

        {/* Divider - Matches Login */}
        <div className="relative my-6">
          <div className="absolute inset-0 flex items-center"><span className="w-full border-t border-main/5"></span></div>
          <div className="relative flex justify-center text-[9px] uppercase font-black tracking-widest">
            <span className="bg-white px-3 text-main/20">Or create scroll</span>
          </div>
        </div>

        <form onSubmit={handleSignup} className="space-y-3">
          <div className="space-y-1">
             <p className="text-[9px] font-black uppercase tracking-widest text-main/30 ml-3">Full Name</p>
             <input 
               type="text" 
               required 
               className="w-full p-3.5 rounded-xl bg-background border border-main/5 outline-accent text-sm font-medium transition-all" 
               placeholder="Your name..." 
               onChange={(e) => setName(e.target.value)} 
             />
          </div>

          <div className="space-y-1">
             <p className="text-[9px] font-black uppercase tracking-widest text-main/30 ml-3">Email</p>
             <input 
               type="email" 
               required 
               className="w-full p-3.5 rounded-xl bg-background border border-main/5 outline-accent text-sm font-medium transition-all" 
               placeholder="hello@treats.com" 
               onChange={(e) => setEmail(e.target.value)} 
             />
          </div>

          <div className="space-y-1">
             <p className="text-[9px] font-black uppercase tracking-widest text-main/30 ml-3">Password</p>
             <input 
               type="password" 
               required 
               minLength={6}
               className="w-full p-3.5 rounded-xl bg-background border border-main/5 outline-accent text-sm font-medium transition-all" 
               placeholder="••••••••" 
               onChange={(e) => setPassword(e.target.value)} 
             />
          </div>
          
          <button 
            type="submit" 
            className="w-full bg-main text-white py-4 rounded-xl font-black shadow-lg hover:bg-accent hover:shadow-accent/20 transition-all active:scale-95 uppercase text-[10px] tracking-[0.2em] mt-2"
          >
            Create Account
          </button>
        </form>

        <div className="mt-6 text-center">
          <p className="text-[10px] font-black text-main/30 uppercase tracking-widest">
            Already bound?{" "}
            <Link href="/auths/login" className="text-accent hover:underline decoration-2 underline-offset-4">
              Sign In
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}