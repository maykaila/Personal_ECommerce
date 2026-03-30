"use client";

import { useState } from 'react';
import { auth } from '@/lib/firebase/clientApp';
import { 
  updatePassword, 
  deleteUser, 
  reauthenticateWithCredential, 
  EmailAuthProvider 
} from "firebase/auth";
import ChangePasswordModal from './changepassword'; // Ensure this exists

// Renamed onClose to onCloseAction to satisfy the Next.js serializable warning
export default function SettingsModal({ onCloseAction }: { onCloseAction: () => void }) {
  const [step, setStep] = useState<'main' | 'reauth' | 'password'>('main');
  const [password, setPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [message, setMessage] = useState({ text: "", type: "" });
  const [isPasswordModalOpen, setIsPasswordModalOpen] = useState(false);

  const user = auth.currentUser;

  const handleReauth = async (action: () => void) => {
    if (!user || !user.email) return;
    const credential = EmailAuthProvider.credential(user.email, password);
    try {
      await reauthenticateWithCredential(user, credential);
      action();
    } catch (err) {
      setMessage({ text: "Incorrect current password.", type: "error" });
    }
  };

  const handleDeleteAccount = async () => {
    if (!window.confirm("Are you sure? This ritual cannot be undone. All your history will be lost.")) return;
    try {
      await deleteUser(user!);
      window.location.href = "/"; 
    } catch (err: any) {
      if (err.code === 'auth/requires-recent-login') setStep('reauth');
    }
  };

  const handlePasswordUpdate = async () => {
    try {
      await updatePassword(user!, newPassword);
      setMessage({ text: "Password enchanted successfully!", type: "success" });
      setTimeout(onCloseAction, 2000);
    } catch (err: any) {
      if (err.code === 'auth/requires-recent-login') setStep('reauth');
    }
  };

  return (
    <div className="fixed inset-0 z-[150] w-screen h-screen bg-main/40 backdrop-blur-md flex items-center justify-center p-4">
      
      {/* Click outside to close */}
      <div className="absolute inset-0" onClick={onCloseAction} />

      <div className="relative bg-white w-full max-w-sm rounded-[3rem] shadow-2xl border border-main/10 overflow-hidden animate-in zoom-in slide-in-from-bottom-4 duration-300">
        
        <div className="p-10">
          <div className="flex justify-between items-center mb-8">
            <h2 className="text-xl font-black uppercase italic text-main tracking-tight">Account Settings</h2>
            <button onClick={onCloseAction} className="text-main/20 hover:text-main text-3xl transition-colors">&times;</button>
          </div>

          {message.text && (
            <div className={`p-4 rounded-2xl text-xs font-bold mb-6 text-center ${message.type === 'error' ? 'bg-red-50 text-red-500' : 'bg-green-50 text-green-500'}`}>
              {message.text}
            </div>
          )}

          {step === 'main' && (
            <div className="space-y-3">
              <button 
                onClick={() => setIsPasswordModalOpen(true)} 
                className="w-full p-5 rounded-2xl bg-background border border-main/5 font-bold text-sm text-main hover:bg-main/5 transition-all text-left flex justify-between items-center group"
              >
                Change Password <span className="group-hover:translate-x-1 transition-transform">→</span>
              </button>
              
              <button 
                onClick={handleDeleteAccount} 
                className="w-full p-5 rounded-2xl bg-red-50 font-bold text-sm text-red-500 hover:bg-red-100 transition-all text-left flex justify-between items-center group"
              >
                Delete Account {/*<span className="group-hover:scale-110 transition-transform">⚠️</span>*/}
              </button>
            </div>
          )}

          {step === 'reauth' && (
            <div className="space-y-4 text-center">
              <p className="text-[10px] font-black text-main/40 uppercase tracking-widest mb-2">Identify yourself to proceed</p>
              <input 
                type="password" 
                placeholder="Current Password" 
                className="w-full p-5 rounded-2xl bg-background border border-main/10 outline-accent text-sm font-medium"
                onChange={(e) => setPassword(e.target.value)}
              />
              <button 
                onClick={() => handleReauth(handleDeleteAccount)} 
                className="w-full bg-accent text-white py-5 rounded-2xl font-bold shadow-xl uppercase text-xs tracking-widest"
              >
                Confirm Identity
              </button>
            </div>
          )}
        </div>
      </div>

      {isPasswordModalOpen && (
        <ChangePasswordModal onCloseAction={() => setIsPasswordModalOpen(false)} />
      )}
    </div>
  );
}