import Header from '../../components/header';
import Footer from '../../components/footer';

export default function AboutPage() {
  return (
    <div className="min-h-screen flex flex-col bg-background text-main">
      <Header />
      <main className="flex-grow max-w-4xl mx-auto px-8 py-20">
        <h2 className="text-4xl font-black italic uppercase tracking-widest mb-8 border-b border-main/10 pb-4">
          Our Grimoire
        </h2>
        <div className="space-y-6 text-lg leading-relaxed opacity-80">
          <p>
            Founded in a small kitchen under a full moon, **Precious Treats** isn't your average bakery. 
            We believe that every ingredient carries an energy, and every bake is an opportunity for intention.
          </p>
          <p>
            Our mission is to nourish both the body and the spirit. By combining traditional pastry 
            techniques with ancient herbal wisdom, we create "Baked Intentions" that help our 
            customers find love, protection, and peace in their daily lives.
          </p>
        </div>
        <div className="mt-12 p-8 bg-accent/5 rounded-[3rem] border border-accent/10">
          <h3 className="font-bold text-accent uppercase tracking-tighter mb-2">The Mission</h3>
          <p className="italic text-xl">"To enchant the world, one bite at a time."</p>
        </div>
      </main>
      <Footer />
    </div>
  );
}