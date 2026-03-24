import Header from '../../components/header';
import Footer from '../../components/footer';
import Image from 'next/image';

const TEAM = [
  { 
    name: "Joseph Precious Atillo", 
    role: "Grand Magus (CEO)", 
    bio: "Master of the secret recipes and brand vision.", 
    level: 1,
    image: "/assets/joseph.jpg" 
  },
  { 
    name: "Hyacinth Ramos", 
    role: "Coven Manager", 
    bio: "Handles the logistics, the ledger, and the digital scrolls.", 
    level: 2,
    image: "/assets/hya.jpeg"
  },
  { 
    name: "Glendy Satuita", 
    role: "Head Baker", 
    bio: "The hands behind the healing loaves and creative enchantments.", 
    level: 3,
    image: "/assets/glendy.jpg"
  },
];

export default function TeamPage() {
  return (
    <div className="min-h-screen flex flex-col bg-background text-main selection:bg-accent/20">
      <Header />
      
      <main className="flex-grow max-w-6xl mx-auto px-8 py-24 text-center">
        {/* Header Section */}
        <div className="mb-20">
          <h2 className="text-4xl font-black uppercase italic tracking-tighter mb-4 text-main">
            The Coven Hierarchy
          </h2>
          <p className="text-xs font-black uppercase tracking-[0.4em] text-accent opacity-60">
            Meet the Architects of Enchantment
          </p>
        </div>

        {/* Team Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch">
          {TEAM.map((member) => (
            <div 
              key={member.name} 
              className={`relative p-10 rounded-[4rem] border transition-all duration-500 flex flex-col group
                ${member.level === 1 
                  ? 'bg-white border-accent/30 shadow-2xl z-10' 
                  : 'bg-white/60 border-main/5 hover:border-main/10 hover:bg-white'
                }`}
            >
              {/* Image Circle Container */}
              <div className="relative w-32 h-32 mx-auto mb-8 shrink-0">
                {/* Spinning border only for level 1 or on group hover */}
                <div className={`absolute inset-0 rounded-full border-2 border-dashed border-accent/20 animate-[spin_10s_linear_infinite] group-hover:border-accent/50 ${member.level !== 1 && 'opacity-0 group-hover:opacity-100'}`}></div>
                
                <div className="relative w-full h-full rounded-full overflow-hidden border-4 border-white shadow-lg">
                  <Image 
                    src={member.image} 
                    alt={member.name} 
                    fill 
                    className="object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                </div>

                {member.level === 1 && (
                  <div className="absolute -top-2 -right-2 bg-accent text-white text-[10px] font-black px-3 py-1 rounded-full shadow-lg uppercase tracking-widest z-20">
                    Founder
                  </div>
                )}
              </div>

              {/* Text Content Container */}
              <div className="flex flex-col flex-grow items-center">
                {/* min-h keeps the names aligned even if one is 2 lines and others are 1 */}
                <h3 className="text-2xl font-black text-main tracking-tight min-h-[4rem] flex items-center justify-center text-center leading-tight">
                  {member.name}
                </h3>
                
                <p className="text-accent text-[10px] font-black uppercase tracking-[0.2em] mt-2 mb-6 shrink-0">
                  {member.role}
                </p>
                
                <div className="h-[1px] w-12 bg-main/10 mx-auto mb-6 shrink-0"></div>
                
                {/* flex-grow here pushes the bottom of the card down equally */}
                <p className="text-sm text-main/60 leading-relaxed italic px-4 flex-grow">
                  "{member.bio}"
                </p>
              </div>
            </div>
          ))}
        </div>
      </main>

      <Footer />
    </div>
  );
}