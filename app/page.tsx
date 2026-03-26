"use client";

import { useState, useRef } from 'react';
import { useRouter } from 'next/navigation';
import { auth, db } from '@/lib/firebase/clientApp';
import { doc, setDoc, arrayUnion } from 'firebase/firestore';
import Header from './components/header';
import Footer from './components/footer';
import Image from 'next/image';

const BASE_TREATS = [
  { 
    id: "cake", 
    baseName: "Chocolate Cake",
    images: {
      "classic": "/assets/chococake.jpg",
      "love potion": "/assets/lpcake.jpg",
      "protection": "/assets/procake.jpg",
      "healing": "/assets/healcake.jpg",
      "cleansing": "/assets/cleansecake.jpeg"
    }
  },
  { 
    id: "crinkles", 
    baseName: "Crinkles",
    images: {
      "classic": "/assets/crinkles.jpg",
      "love potion": "/assets/lpcrinkles.jpg",
      "protection": "/assets/procrinkles.jpeg",
      "healing": "/assets/healcrinkles.jpg",
      "cleansing": "/assets/cleansecookie.jpeg" 
    }
  },
  { 
    id: "cupcake", 
    baseName: "Red Velvet Cupcake",
    images: {
      "classic": "/assets/redvelvetcupcake.jpg",
      "love potion": "/assets/lpcupcake.jpg",
      "protection": "/assets/procupcake.jpg",
      "healing": "/assets/healcupcake.jpg",
      "cleansing": "/assets/cleansecupcake.jpeg"
    }
  },
];

const SPELLS: Record<string, { prefix: string; effect: string; price: number }> = {
  "classic": { prefix: "Classic", effect: "Pure, unadulterated sweetness", price: 250 },
  "love potion": { prefix: "Amore", effect: "Attracts soul-binding affection", price: 380 },
  "protection": { prefix: "Obsidian", effect: "Wards off psychic intrusions", price: 450 },
  "healing": { prefix: "Ethereal", effect: "Mends the weary spirit", price: 520 },
  "cleansing": { prefix: "Lunar", effect: "Purges stagnant energies", price: 320 },
};

const CATEGORIES = ["all", "classic", "love potion", "protection", "healing", "cleansing"];

export default function Home() {
  const [activeSpell, setActiveSpell] = useState("all");
  const router = useRouter();
  const shopSectionRef = useRef<HTMLDivElement>(null);

  const scrollToShop = () => {
    shopSectionRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const addToTray = async (base: any, spell: any, spellKey: string) => {
    const newItem = {
      uniqueId: `${base.id}-${spellKey}-${Date.now()}`,
      name: `${spell.prefix} ${base.baseName}`,
      price: spell.price,
      image: base.images[spellKey],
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
        <div className="flex items-center gap-4 mb-8 px-4">
          <h3 className="text-xl font-abril text-main uppercase italic">{spellKey}</h3>
          <div className="h-[1px] flex-grow bg-main/10"></div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 px-4">
          {BASE_TREATS.map((base) => {
            const spellImage = base.images[spellKey as keyof typeof base.images];
            return (
              <div key={`${base.id}-${spellKey}`} className="group">
                <div className="aspect-square relative bg-white rounded-[2.5rem] overflow-hidden border border-main/5 shadow-sm transition-all duration-500 group-hover:shadow-2xl group-hover:-translate-y-2">
                  <Image src={spellImage} alt={`${spell.prefix} ${base.baseName}`} fill className="object-cover transition-transform duration-1000 group-hover:scale-110" />
                  <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center p-8">
                    <button onClick={() => addToTray(base, spell, spellKey)} className="bg-background text-main px-8 py-3 rounded-full font-black text-[10px] uppercase tracking-widest shadow-xl active:scale-95 transition-all hover:bg-main hover:text-background">
                      Add to Tray
                    </button>
                  </div>
                </div>
                <div className="mt-6 text-center">
                  <h4 className="text-lg font-black text-main leading-tight">{spell.prefix} {base.baseName}</h4>
                  <p className="text-[10px] text-accent font-black uppercase tracking-widest mt-2 opacity-60 italic">{spell.effect}</p>
                  <p className="mt-3 text-xl font-black text-main/90">₱{spell.price.toLocaleString('en-PH', { minimumFractionDigits: 2 })}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    );
  };

  return (
    <div className="min-h-screen flex flex-col bg-background selection:bg-accent/20">
      <Header />
      
      <main className="flex-grow">
        <section className="relative h-[65vh] flex items-center justify-center bg-main overflow-hidden">
          <div className="relative z-20 text-center px-6 max-w-4xl">
            <div className="animate-in fade-in slide-in-from-top-4 duration-1000">
              <h1 className="font-abril text-5xl md:text-7xl text-background italic uppercase leading-[0.9] mb-10 tracking-normal">
                Every bite tells <br /> a story of magic.
              </h1>
              <button 
                onClick={scrollToShop}
                className="bg-accent text-background px-12 py-5 rounded-full font-black text-[11px] uppercase tracking-[0.25em] shadow-xl hover:brightness-110 transition-all duration-500 transform active:scale-95"
              >
                Start Shopping
              </button>
            </div>
          </div>
        </section>

        <div ref={shopSectionRef} className="pt-20">
          <section className="max-w-6xl mx-auto px-6 mb-16">
            <div className="flex flex-wrap items-center justify-center gap-3">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveSpell(cat)}
                  className={`px-8 py-3 rounded-full text-[13px] font-abril uppercase tracking-normal transition-all duration-300 isolate
                    ${activeSpell === cat 
                      ? "bg-main text-background shadow-lg scale-105" 
                      : "bg-white/40 border border-main/10 text-main/60 hover:text-accent"}`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </section>

          <section className="max-w-6xl mx-auto pb-20">
            {activeSpell === "all" ? Object.keys(SPELLS).map(renderSpellGroup) : renderSpellGroup(activeSpell)}
          </section>
        </div>
      </main>
      
      <Footer />
    </div>
  );
}