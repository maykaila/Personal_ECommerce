import Header from '../../components/header';
import Footer from '../../components/footer';

export default function AboutPage() {
  return (
    <div className="min-h-screen flex flex-col bg-background text-main selection:bg-accent/20">
      <Header />
      
      <main className="flex-grow flex items-center justify-center py-24">
        <div className="max-w-5xl mx-auto px-8 w-full">
          
          {/* Vision & Mission Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-stretch">

            {/* Mission Box */}
            <div className="p-12 bg-main text-white rounded-[3rem] shadow-2xl flex flex-col justify-between transform md:scale-105 z-10 relative overflow-hidden">
              {/* Subtle background glow effect */}
              <div className="absolute -top-24 -right-24 w-48 h-48 bg-accent/20 rounded-full blur-3xl"></div>
              
              <div className="relative z-10">
                <div className="flex items-center gap-3 mb-6">
                  <div className="h-[1px] w-8 bg-white/20"></div>
                  <p className="text-[10px] font-black uppercase tracking-[0.4em] text-accent">The Mission</p>
                </div>
                <h3 className="text-3xl font-black leading-tight mb-8">
                  “To craft meaningful baked goods using quality ingredients and mindful techniques, bringing comfort, joy, and intention to every bite.”
                </h3>
              </div>
              
              <div className="relative z-10 pt-8 border-t border-white/10">
                <p className="text-sm font-bold opacity-70 uppercase tracking-widest italic">
                  “To enchant the world, one bite at a time.”
                </p>
              </div>
            </div>
            
            {/* Vision Box */}
            <div className="p-12 bg-white rounded-[3rem] border border-main/5 shadow-sm hover:shadow-2xl transition-all duration-700 flex flex-col justify-between group">
              <div>
                <div className="flex items-center gap-3 mb-6">
                  <div className="h-[1px] w-8 bg-accent/30"></div>
                  <p className="text-[10px] font-black uppercase tracking-[0.4em] text-accent">The Vision</p>
                </div>
                <h3 className="text-3xl font-black text-main leading-tight mb-8 italic group-hover:text-accent transition-colors duration-500">
                  “To become a beloved bakery where every creation inspires warmth, connection, and a touch of magic in everyday life.”
                </h3>
              </div>
              <div className="pt-8 border-t border-main/5">
                <p className="text-sm font-bold opacity-40 uppercase tracking-widest italic">
                  “Where every bite tells a story of magic and meaning.”
                </p>
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}