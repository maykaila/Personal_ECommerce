import Header from '../../components/header';
import Footer from '../../components/footer';

export default function ContactPage() {
  return (
    <div className="min-h-screen flex flex-col bg-background text-main">
      <Header />
      <main className="flex-grow max-w-4xl mx-auto px-8 py-20 w-full">
        <h2 className="text-4xl font-abril italic mb-12 text-center text-main">Send us a crow</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
          <div className="space-y-8">
            <h3 className="font-abril text-2xl text-accent">Reach Out</h3>
            <div className="space-y-4">
               <p className="text-main/40 text-[10px] font-black uppercase tracking-widest">Email</p>
               <p className="font-bold text-main">spells@precioustreats.com</p>
               <p className="text-main/40 text-[10px] font-black uppercase tracking-widest pt-4">Location</p>
               <p className="font-bold text-main">The Midnight Forest, Shop 3</p>
            </div>
          </div>
          <form className="space-y-4">
            <input type="text" placeholder="Name" className="w-full p-4 rounded-2xl bg-white/50 border border-main/5 outline-none focus:border-accent transition-colors" />
            <input type="email" placeholder="Email" className="w-full p-4 rounded-2xl bg-white/50 border border-main/5 outline-none focus:border-accent transition-colors" />
            <textarea placeholder="Your Request" className="w-full p-4 rounded-2xl bg-white/50 border border-main/5 h-32 outline-none focus:border-accent transition-colors"></textarea>
            <button className="w-full bg-main text-background py-5 rounded-2xl font-black uppercase text-xs tracking-widest hover:bg-accent transition-all shadow-xl active:scale-95">Cast Message</button>
          </form>
        </div>
      </main>
      <Footer />
    </div>
  );
}