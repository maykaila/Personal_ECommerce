"use client";

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { auth, db } from '@/lib/firebase/clientApp';
import { doc, setDoc, arrayUnion } from 'firebase/firestore';
import Header from './components/header';
import Footer from './components/footer';
import Image from 'next/image';

const BASE_TREATS = [
  { id: "cake", image: "/assets/chococake.jpg", baseName: "Chocolate Cake" },
  { id: "crinkles", image: "/assets/crinkles.jpg", baseName: "Crinkles" },
  { id: "cupcake", image: "/assets/redvelvetcupcake.jpg", baseName: "Red Velvet Cupcake" },
];

const SPELLS: Record<string, { prefix: string; effect: string; price: number }> = {
  "classic": { prefix: "Classic", effect: "Pure, unadulterated sweetness", price: 10.00 },
  "love potion": { prefix: "Amore", effect: "Attracts soul-binding affection", price: 15.00 },
  "protection": { prefix: "Obsidian", effect: "Wards off psychic intrusions", price: 18.00 },
  "healing": { prefix: "Ethereal", effect: "Mends the weary spirit", price: 20.00 },
  "cleansing": { prefix: "Lunar", effect: "Purges stagnant energies", price: 12.00 },
};

const CATEGORIES = ["all", "classic", "love potion", "protection", "healing", "cleansing"];

export default function Home() {
  const [activeSpell, setActiveSpell] = useState("all");
  const router = useRouter();

  const addToTray = async (base: any, spell: any, spellKey: string) => {
    const newItem = {
      uniqueId: `${base.id}-${spellKey}-${Date.now()}`,
      name: `${spell.prefix} ${base.baseName}`,
      price: spell.price,
      image: base.image,
      intent: spellKey
    };

    if (!auth.currentUser) {
      localStorage.setItem('pending-enchantment', JSON.stringify(newItem));
      router.push('/auths/login');
      return;
    }

    try {
      const userTrayRef = doc(db, "trays", auth.currentUser.uid);
      await setDoc(userTrayRef, {
        items: arrayUnion(newItem)
      }, { merge: true });
    } catch (error) {
      console.error("Magic failed:", error);
    }
  };

  const renderSpellGroup = (spellKey: string) => {
    const spell = SPELLS[spellKey];
    if (!spell) return null;
    return (
      <div key={spellKey} className="mb-20 animate-in fade-in slide-in-from-bottom-6 duration-700">
        <div className="flex items-center gap-4 mb-8">
          <h3 className="text-xl font-black text-main uppercase tracking-[0.2em] italic">{spellKey}</h3>
          <div className="h-[1px] flex-grow bg-main/10"></div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {BASE_TREATS.map((base) => (
            <div key={`${base.id}-${spellKey}`} className="group">
              <div className="aspect-square relative bg-white rounded-[2rem] overflow-hidden border border-main/5 shadow-sm transition-all duration-500 group-hover:shadow-2xl group-hover:-translate-y-2">
                <Image src={base.image} alt={base.baseName} fill className="object-cover transition-transform duration-1000 group-hover:scale-110" />
                <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center p-8">
                  <button onClick={() => addToTray(base, spell, spellKey)} className="bg-white text-main px-6 py-3 rounded-full font-bold shadow-xl active:scale-95 transition-transform">Add to Tray</button>
                </div>
              </div>
              <div className="mt-5 text-center">
                <h4 className="text-lg font-bold text-main">{spell.prefix} {base.baseName}</h4>
                <p className="text-xs text-accent font-medium italic mt-1.5 opacity-80">{spell.effect}</p>
                <p className="mt-2.5 text-xl font-black text-main/90">${spell.price.toFixed(2)}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  };

  return (
    <div className="min-h-screen flex flex-col bg-background selection:bg-accent/20">
      <Header />
      <main className="flex-grow pt-16">
        
        {/* RE-ADDED CATEGORY FILTER SECTION */}
        <section className="max-w-6xl mx-auto px-6 mb-12">
          <div className="flex flex-wrap items-center justify-center gap-3">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveSpell(cat)}
                className={`px-8 py-2.5 rounded-full text-xs font-black uppercase tracking-widest transition-all duration-300 
                  ${activeSpell === cat 
                    ? "bg-accent text-white shadow-lg scale-105" 
                    : "bg-transparent border border-main/10 text-main/40 hover:text-accent hover:border-accent/30"}`}
              >
                {cat}
              </button>
            ))}
          </div>
        </section>

        <section className="max-w-6xl mx-auto p-8">
          {activeSpell === "all" ? Object.keys(SPELLS).map(renderSpellGroup) : renderSpellGroup(activeSpell)}
        </section>
      </main>
      <Footer />
    </div>
  );
}