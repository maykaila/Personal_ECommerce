import Header from '../../components/header';
import Footer from '../../components/footer';

export default function ContactPage() {
  return (
    <div className="min-h-screen flex flex-col bg-background text-main">
      <Header />
      <main className="flex-grow max-w-4xl mx-auto px-8 py-20 w-full">
        <h2 className="text-3xl font-black uppercase tracking-widest mb-8 text-center">Send a Message</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          <div className="space-y-6">
            <h3 className="font-bold text-lg">Reach Out</h3>
            <p className="opacity-70 text-sm">Email: spells@precioustreats.com</p>
            <p className="opacity-70 text-sm">Phone: +1 (555) MAGICK</p>
            <p className="opacity-70 text-sm">Location: The Midnight Forest, Shop 3</p>
          </div>
          <form className="space-y-4">
            <input type="text" placeholder="Name" className="w-full p-4 rounded-2xl bg-white border border-main/10 outline-none focus:border-accent" />
            <input type="email" placeholder="Email" className="w-full p-4 rounded-2xl bg-white border border-main/10 outline-none focus:border-accent" />
            <textarea placeholder="Your Request" className="w-full p-4 rounded-2xl bg-white border border-main/10 h-32 outline-none focus:border-accent"></textarea>
            <button className="w-full bg-main text-white py-4 rounded-2xl font-bold hover:bg-accent transition">Cast Message</button>
          </form>
        </div>
      </main>
      <Footer />
    </div>
  );
}