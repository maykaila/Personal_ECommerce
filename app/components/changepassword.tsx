"use client";

import { useState } from 'react';
import { auth } from '@/lib/firebase/clientApp';
import { 
  updatePassword, 
  reauthenticateWithCredential, 
  EmailAuthProvider 
} from "firebase/auth";

export default function ChangePasswordModal({ onCloseAction }: { onCloseAction: () => void }) {
  const [step, setStep] = useState<'reauth' | 'update'>('reauth');
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");
  const [isSuccess, setIsSuccess] = useState(false);

  const user = auth.currentUser;

  const handleReauth = async () => {
    if (!user || !user.email) return;
    setError("");
    const credential = EmailAuthProvider.credential(user.email, currentPassword);
    try {
      await reauthenticateWithCredential(user, credential);
      // CLEANUP: Clear the old password from state before switching steps
      setCurrentPassword(""); 
      setStep('update');
    } catch (err) {
      setError("The current enchantment (password) is incorrect.");
    }
  };

  const handleUpdate = async () => {
    if (newPassword !== confirmPassword) {
      setError("The new spells do not match.");
      return;
    }
    if (newPassword.length < 6) {
      setError("Spell must be at least 6 characters.");
      return;
    }

    try {
      await updatePassword(user!, newPassword);
      setIsSuccess(true);
      setTimeout(onCloseAction, 2000);
    } catch (err: any) {
      setError("Failed to update password.");
    }
  };

  return (
    <div className="fixed inset-0 z-[200] w-screen h-screen bg-main/40 backdrop-blur-md flex items-center justify-center p-4">
      <div className="absolute inset-0" onClick={onCloseAction} />
      
      <div className="relative bg-white w-full max-w-sm rounded-[3rem] shadow-2xl border border-main/10 overflow-hidden animate-in zoom-in duration-300">
        <div className="p-10">
          <div className="flex justify-between items-center mb-8">
            <h2 className="text-xl font-black uppercase italic text-main tracking-tight">Change Spell</h2>
            {!isSuccess && (
              <button onClick={onCloseAction} className="text-main/20 hover:text-main text-2xl transition-colors">
                &times;
              </button>
            )}
          </div>

          {isSuccess ? (
            <div className="text-center py-6 animate-in fade-in">
              <span className="text-5xl block mb-4">✨</span>
              <p className="font-black text-main uppercase tracking-widest text-sm">Password Enchanted!</p>
            </div>
          ) : (
            <div className="space-y-4">
              {error && (
                <div className="bg-red-50 text-red-500 p-4 rounded-2xl text-[10px] font-black uppercase text-center border border-red-100">
                  {error}
                </div>
              )}

              {step === 'reauth' ? (
                <>
                  <p className="text-[10px] font-black text-main/40 uppercase tracking-widest text-center">Confirm current password</p>
                  <input 
                    type="password" 
                    placeholder="Current Password" 
                    value={currentPassword} // Controlled component
                    className="w-full p-5 rounded-2xl bg-background border border-main/10 outline-accent text-sm font-medium"
                    onChange={(e) => setCurrentPassword(e.target.value)}
                  />
                  <button onClick={handleReauth} className="w-full bg-main text-white py-5 rounded-2xl font-bold shadow-xl active:scale-95 uppercase text-xs tracking-widest">Verify Identity</button>
                </>
              ) : (
                <>
                  <input 
                    type="password" 
                    placeholder="New Password" 
                    value={newPassword} // Controlled component
                    className="w-full p-5 rounded-2xl bg-background border border-main/10 outline-accent text-sm font-medium"
                    onChange={(e) => setNewPassword(e.target.value)}
                  />
                  <input 
                    type="password" 
                    placeholder="Confirm New Password" 
                    value={confirmPassword} // Controlled component
                    className="w-full p-5 rounded-2xl bg-background border border-main/10 outline-accent text-sm font-medium"
                    onChange={(e) => setConfirmPassword(e.target.value)}
                  />
                  <button onClick={handleUpdate} className="w-full bg-accent text-white py-5 rounded-2xl font-bold shadow-xl active:scale-95 uppercase text-xs tracking-widest">Update Password</button>
                </>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}