import Header from '../../components/header';
import Footer from '../../components/footer';

export default function AboutPage() {
  return (
    <div className="min-h-screen flex flex-col bg-background text-main selection:bg-accent/20">
      <Header />
      
      <main className="flex-grow py-24 px-8">
        <div className="max-w-5xl mx-auto w-full">
          
          {/* About Us Narrative Section */}
          <section className="mb-24 text-center max-w-3xl mx-auto animate-in fade-in slide-in-from-top-4 duration-1000">
            <p className="text-[10px] font-black uppercase tracking-[0.5em] text-accent mb-8">About Us</p>
            <div className="space-y-8 text-xl md:text-2xl leading-relaxed text-main/80 font-medium italic">
              <p>
                Founded in a small kitchen under a full moon, <span className="text-main font-black not-italic">"Precious Treats"</span> isn't your average bakery. 
                We believe that every ingredient carries an energy, and every bake is an opportunity for intention.
              </p>
              <p className="text-main font-black not-italic leading-tight">
                Our bakery stands as a hallowed monument to the timeless elegance of the hearth, 
                where every sun-kissed creation is forged into a majestic testament of artisanal 
                devotion and culinary opulence.
              </p>
            </div>
            <div className="mt-12 h-[1px] w-24 bg-main/10 mx-auto"></div>
          </section>

          {/* Vision & Mission Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-stretch">
            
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

            {/* Mission Box */}
            <div className="p-12 bg-main text-white rounded-[3rem] shadow-2xl flex flex-col justify-between transform md:scale-105 z-10 relative overflow-hidden">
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

          </div>

          {/* Minimalist Brand Footer */}
          {/* <div className="mt-24 text-center">
            <p className="text-[10px] font-black uppercase tracking-[0.6em] text-main/20">
              Precious Treats • Established MMXXVI
            </p>
          </div> */}
        </div>
      </main>

      <Footer />
    </div>
  );
}