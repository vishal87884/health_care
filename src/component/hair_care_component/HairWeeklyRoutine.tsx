import React, { useState } from 'react';
import { Scissors, Moon, Coffee, RefreshCcw, Sparkles, Zap, Droplets } from 'lucide-react';

const HairWeeklyRoutine: React.FC = () => {
    const [selectedDay, setSelectedDay] = useState<number>(new Date().getDay());

    const hairSchedule = [
        { 
            day: "Sunday", 
            title: "Deep Conditioning", 
            morning: "Egg or Dahi Mask.", 
            morningSteps: "1 Anda ya katori dahi mein 1 tbsp honey milayein. Scalp se tips tak lagayein aur 30 min baad mild shampoo se dho lein.",
            night: "Hot Oil Treatment (Abhyanga).", 
            nightSteps: "Coconut ya Almond oil ko gunguna karein. 10 min scalp massage karein aur raat bhar chhodein.",
            alt: "Any Hair Spa Cream", 
            color: "bg-red-50 text-red-600 border-red-200" 
        },
        { 
            day: "Monday", 
            title: "Follicle Activation", 
            morning: "Nail Rubbing (Balayam).", 
            morningSteps: "Office commute ke waqt 5-10 minute dono hatho ke nails aapas mein ragadein. Ye hair growth trigger karta hai.",
            night: "Aloe Vera Scalp Soothing.", 
            nightSteps: "Fresh Aloe gel scalp par lagayein. Ise dhone ki zaroorat nahi, ye baalo ko hydrate rakhega.",
            alt: "Hair Growth Serum", 
            color: "bg-blue-50 text-blue-600 border-blue-200" 
        },
        { 
            day: "Tuesday", 
            title: "Dandruff Protection", 
            morning: "Lemon & Honey Rinse.", 
            morningSteps: "Adha nimbu 1 cup pani mein milayein. Nahane ke baad scalp par apply karein aur 2 min baad plain water se rinse karein.",
            night: "Inversion Method (1 Min).", 
            nightSteps: "Apne sar ko thoda niche jhukakar 1 min tak baalo mein halke se kanghi (comb) karein. Circulation badhega.",
            alt: "Ketoconazole Shampoo", 
            color: "bg-emerald-50 text-emerald-600 border-emerald-200" 
        },
        { 
            day: "Wednesday", 
            title: "Mid-Week Repair", 
            morning: "Rice Water Spray.", 
            morningSteps: "Chawal bhigone ke baad bache pani ko baalo par spray karein. Ye protein boost deta hai aur shiny banata hai.",
            night: "Wooden Comb Therapy.", 
            nightSteps: "Sone se pehle lakdi ki kanghi se 20-30 baar baal banayein. Ise scalp ke natural oils distribute hote hain.",
            alt: "Leave-in Conditioner", 
            color: "bg-purple-50 text-purple-600 border-purple-200" 
        },
        { 
            day: "Thursday", 
            title: "Scalp Detox", 
            morning: "Green Tea Rinse.", 
            morningSteps: "Thandi Green tea se scalp dhoyein. Isme maujood antioxidants baalo ko pollution se bachate hain.",
            night: "Neem Water Splash.", 
            nightSteps: "Agar scalp mein itching hai toh neem ke pani se dhoyein. Ye fungal infections ko dur rakhta hai.",
            alt: "Scalp Scrub", 
            color: "bg-orange-50 text-orange-600 border-orange-200" 
        },
        { 
            day: "Friday", 
            title: "Shine & Luster", 
            morning: "Methi Water Spray.", 
            morningSteps: "Raat bhar bhigoye hue methi ke pani ko subah baalo mein spray karein. Ye hair fall rokne ke liye best hai.",
            night: "Loose Braid/Silk Cap.", 
            nightSteps: "Baalo ko tight na bandhein. Ek loose choti banayein taaki friction kam ho aur baal na tootein.",
            alt: "Argan Oil Serum", 
            color: "bg-rose-50 text-rose-600 border-rose-200" 
        },
        { 
            day: "Saturday", 
            title: "Strength Building", 
            morning: "Onion Juice (Pyaj ka Ras).", 
            morningSteps: "Pyaj ka ras nikaal kar cotton se scalp par lagayein. 15 min baad dho lein. (Best for Hair Thinning).",
            night: "Deep Steam Session.", 
            nightSteps: "Garam pani mein towel bhigokar baalo par 5 min lapetein taaki weekend oiling ka asar gehrayi tak jaye.",
            alt: "Biotin Supplements", 
            color: "bg-slate-100 text-slate-700 border-slate-300" 
        },
    ];

    return (
        <section className="py-16 bg-white">
            <div className="max-w-6xl mx-auto px-6">
                <div className="mb-12">
                    <h2 className="text-3xl font-bold text-slate-800 border-l-8 border-blue-500 pl-4 mb-2">
                        Weekly Hair Growth Cycle
                    </h2>
                    <p className="text-slate-500 ml-3 italic">Thick aur majboot baalo ke liye step-by-step natural guide.</p>
                </div>

                {/* Day Selection Tabs */}
                <div className="flex gap-2 overflow-x-auto pb-6 no-scrollbar mb-8">
                    {hairSchedule.map((item, index) => (
                        <button
                            key={index}
                            onClick={() => setSelectedDay(index)}
                            className={`flex-shrink-0 px-6 py-3 rounded-xl font-bold transition-all ${
                                selectedDay === index ? 'bg-blue-600 text-white shadow-lg scale-105' : 'bg-slate-50 text-slate-500 hover:bg-slate-100'
                            }`}
                        >
                            {item.day}
                        </button>
                    ))}
                </div>

                {/* Details Container */}
                <div className="grid lg:grid-cols-3 gap-8">
                    {/* Left Side: Morning & Night Instructions */}
                    <div className="lg:col-span-2">
                        <div className={`p-8 rounded-[2.5rem] border-2 border-dashed h-full ${hairSchedule[selectedDay].color}`}>
                            <div className="flex justify-between items-center mb-10">
                                <h3 className="text-2xl font-black flex items-center gap-3 text-slate-800">
                                    <Scissors size={28} /> {hairSchedule[selectedDay].title}
                                </h3>
                                <div className="p-3 bg-white rounded-2xl shadow-sm border border-white/50">
                                    <Zap className="text-blue-500" />
                                </div>
                            </div>
                            
                            <div className="space-y-12">
                                {/* Morning Ritual */}
                                <div className="relative pl-10 border-l-2 border-blue-200">
                                    <div className="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-orange-400 shadow-sm" />
                                    <h4 className="font-bold text-slate-900 text-lg mb-3 flex items-center gap-2">
                                        <Coffee size={20} className="text-orange-500"/> Morning: {hairSchedule[selectedDay].morning}
                                    </h4>
                                    <div className="bg-white/60 backdrop-blur-sm p-5 rounded-2xl border border-white shadow-sm">
                                        <p className="text-[10px] font-black text-blue-600 uppercase mb-2 tracking-widest flex items-center gap-1">
                                            <Droplets size={12}/> How to Apply:
                                        </p>
                                        <p className="text-slate-600 text-sm leading-relaxed italic">{hairSchedule[selectedDay].morningSteps}</p>
                                    </div>
                                </div>

                                {/* Night Recovery */}
                                <div className="relative pl-10 border-l-2 border-blue-200">
                                    <div className="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-slate-800 shadow-sm" />
                                    <h4 className="font-bold text-slate-900 text-lg mb-3 flex items-center gap-2">
                                        <Moon size={20} className="text-slate-600"/> Night: {hairSchedule[selectedDay].night}
                                    </h4>
                                    <div className="bg-white/60 backdrop-blur-sm p-5 rounded-2xl border border-white shadow-sm">
                                        <p className="text-[10px] font-black text-blue-600 uppercase mb-2 tracking-widest flex items-center gap-1">
                                            <Moon size={12}/> How to Apply:
                                        </p>
                                        <p className="text-slate-600 text-sm leading-relaxed italic">{hairSchedule[selectedDay].nightSteps}</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Right Side: Sidebar for Alternatives */}
                    <div className="flex flex-col gap-6">
                        {/* Alternative Option Card */}
                        <div className="bg-slate-900 p-8 rounded-[2.5rem] text-white shadow-xl relative overflow-hidden group">
                            <div className="absolute -right-4 -top-4 opacity-10 group-hover:rotate-12 transition-transform duration-500">
                                <RefreshCcw size={120} />
                            </div>
                            
                            <div className="relative z-10">
                                <div className="flex items-center gap-2 text-blue-400 mb-6 font-bold uppercase text-[10px] tracking-widest">
                                    <RefreshCcw size={16} /> Fast Substitute
                                </div>
                                <h4 className="text-xl font-bold mb-4 italic text-blue-50">"Short on time today?"</h4>
                                <p className="text-slate-400 text-sm mb-6 leading-relaxed">
                                    Agar natural ingredients ready nahi hain, toh aaj ye option chunein:
                                </p>
                                <div className="bg-slate-800/80 backdrop-blur p-5 rounded-2xl border border-slate-700 text-blue-400 font-black text-center shadow-inner tracking-wide">
                                    {hairSchedule[selectedDay].alt}
                                </div>
                            </div>
                        </div>
                        
                        {/* Instant Tip Card */}
                        <div className="bg-blue-50 p-6 rounded-[2.5rem] border border-blue-100 relative group overflow-hidden">
                            <h5 className="font-black text-blue-800 mb-3 flex items-center gap-2 uppercase text-[10px] tracking-widest relative z-10">
                                <Sparkles size={14} className="text-blue-500"/> Growth Fact
                            </h5>
                            <p className="text-xs text-blue-700 leading-relaxed font-medium italic relative z-10">
                                "Corporate stress cortisol badhata hai jo hair thinning ka karan hai. Din mein 5 min deep breathing baalo ke liye zaroori hai!"
                            </p>
                            <Droplets className="absolute -right-4 -bottom-4 text-blue-100/50 -rotate-12 group-hover:rotate-0 transition-all duration-300" size={80}/>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default HairWeeklyRoutine;
