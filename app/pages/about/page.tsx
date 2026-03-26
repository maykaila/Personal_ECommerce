import Header from '../../components/header';
import Footer from '../../components/footer';

export default function AboutPage() {
  return (
    <div className="min-h-screen flex flex-col bg-background text-main selection:bg-accent/20 font-sans">
      <Header />
      
      <main className="flex-grow py-24 px-8">
        <div className="max-w-5xl mx-auto w-full">
          
          <section className="mb-24 text-center max-w-3xl mx-auto animate-in fade-in slide-in-from-top-4 duration-1000">
            <p className="text-[10px] font-black uppercase tracking-[0.5em] text-accent mb-8">About Us</p>
            <div className="space-y-8 text-xl md:text-3xl leading-tight text-main font-abril">
              <p>
                Founded in a small kitchen under a full moon, <span className="text-accent italic">"Precious Treats"</span> isn't your average bakery. 
              </p>
              <p className="opacity-80">
                Every ingredient carries an energy, and every bake is an opportunity for intention.
              </p>
            </div>
            <div className="mt-12 h-[1px] w-24 bg-main/10 mx-auto"></div>
          </section>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-stretch">
            {/* Vision Box */}
            <div className="p-12 bg-white/50 rounded-[3rem] border border-main/5 shadow-sm hover:shadow-2xl transition-all duration-700 flex flex-col justify-between group">
              <div>
                <p className="text-[10px] font-black uppercase tracking-[0.4em] text-accent mb-6">The Vision</p>
                <h3 className="text-2xl font-abril text-main leading-relaxed mb-8">
                  “To inspire warmth, connection, and a touch of magic in everyday life through the art of the hearth.”
                </h3>
              </div>
              <div className="pt-8 border-t border-main/5">
                <p className="text-[10px] font-black text-main/30 uppercase tracking-widest italic">Where every bite tells a story.</p>
              </div>
            </div>

            {/* Mission Box */}
            <div className="p-12 bg-main text-background rounded-[3rem] shadow-2xl flex flex-col justify-between transform md:scale-105 relative overflow-hidden">
              <div className="relative z-10">
                <p className="text-[10px] font-black uppercase tracking-[0.4em] text-accent mb-6">The Mission</p>
                <h3 className="text-2xl font-abril leading-relaxed mb-8">
                  “To craft meaningful baked goods using mindful techniques, bringing comfort and joy to every soul we touch.”
                </h3>
              </div>
              <div className="relative z-10 pt-8 border-t border-background/10">
                <p className="text-[10px] font-black text-background/50 uppercase tracking-widest italic">Enchanting the world, one bite at a time.</p>
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}