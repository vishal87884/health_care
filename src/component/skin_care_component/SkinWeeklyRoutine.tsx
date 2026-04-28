import React, { useState } from 'react';
import { Calendar, Clock, Sparkles, RefreshCcw, Coffee, Moon, PlayCircle, ShieldCheck } from 'lucide-react';

const SkinWeeklyRoutine: React.FC = () => {
    const [selectedDay, setSelectedDay] = useState<number>(new Date().getDay());

    const schedule = [
        { 
            day: "Sunday", 
            title: "Deep Detox", 
            morning: "Skin: Besan + Haldi Scrub.", 
            morningSteps: "1 tbsp Besan mein chutki bhar Haldi aur Dahi milayein. Chehre par circular motion mein scrub karein aur 15 min baad dho lein.",
            night: "Full Body Oil Massage.", 
            nightSteps: "Coconut ya Olive oil se 10 min tak body aur face massage karein. Isse blood circulation aur skin repair behtar hota hai.",
            alt: "Coffee Body Scrub", 
            color: "bg-red-50 text-red-600 border-red-200" 
        },
        { 
            day: "Monday", 
            title: "Hydration", 
            morning: "Skin: Rose Water Mist.", 
            morningSteps: "Face wash ke baad Rose Water spray karein. Office screen radiation se hone wali dryness ko ye turant control karega.",
            night: "Almond Oil Recovery.", 
            nightSteps: "Sone se pehle 2 boond Almond oil se chehre ki massage karein. Ye glow aur hydration lock karne mein madad karega.",
            alt: "Hyaluronic Acid Serum", 
            color: "bg-blue-50 text-blue-600 border-blue-200" 
        },
        { 
            day: "Tuesday", 
            title: "Protection", 
            morning: "Skin: Raw Milk Cleansing.", 
            morningSteps: "Thande doodh mein cotton dubakar chehra saaf karein. Ye pores ko deeply clean karta hai bina skin ko dry kiye.",
            night: "Skin Soothing Aloe Gel.", 
            nightSteps: "Fresh Aloe Vera gel ki ek patli layer lagayein. Ise dhone ki zaroorat nahi hai, ye raat bhar skin ko heal karega.",
            alt: "SPF 30+ Sunscreen", 
            color: "bg-emerald-50 text-emerald-600 border-emerald-200" 
        },
        { 
            day: "Wednesday", 
            title: "Reset", 
            morning: "Skin: Rice Water Toner.", 
            morningSteps: "Chawal bhigone ke baad bache safed pani ko chehre par tap karein. Isse skin tight hoti hai aur 'Glass Skin' glow aata hai.",
            night: "Double Cleanse Ritual.", 
            nightSteps: "Pehle oil aur fir face wash se skin saaf karein taaki din bhar ka office makeup aur pollution poori tarah nikal jaye.",
            alt: "Vitamin C Face Mist", 
            color: "bg-purple-50 text-purple-600 border-purple-200" 
        },
        { 
            day: "Thursday", 
            title: "Anti-Pollution", 
            morning: "Skin: Tomato Juice Rub.", 
            morningSteps: "Tamatar ka slice chehre par 5 min ghumayein. Ye tan hatata hai aur skin ko bright banata hai.",
            night: "Neem Water Splash.", 
            nightSteps: "Neem ke patte ubal kar pani thanda karein. Pimples aur office stress wale breakouts se bachne ke liye face wash karein.",
            alt: "Niacinamide Serum", 
            color: "bg-orange-50 text-orange-600 border-orange-200" 
        },
        { 
            day: "Friday", 
            title: "Glow Boost", 
            morning: "Skin: Papaya/Honey massage.", 
            morningSteps: "Pake hue Papaya ko mash karke 5 min face par rub karein. Ye natural enzymes skin ko instant glow dete hain.",
            night: "Face Tapping massage.", 
            nightSteps: "Ungliyon se poore chehre par halke se 'Tap' karein jaise piano baja rahe hon. 2 min tak karein circulation badhane ke liye.",
            alt: "Brightening Sheet Mask", 
            color: "bg-rose-50 text-rose-600 border-rose-200" 
        },
        { 
            day: "Saturday", 
            title: "Barrier Repair", 
            morning: "Skin: Oatmeal + Milk Pack.", 
            morningSteps: "Pise hue oats aur doodh ka paste 10 min lagayein. Ye AC ki wajah se irritate hui skin ko thandak deta hai.",
            night: "Steam + Heavy Moisturizer.", 
            nightSteps: "5 min steam lein taaki pores khul jayein, fir turant moisturizer lagayein taaki skin andar se repair ho sake.",
            alt: "Ceramide Moisturizer", 
            color: "bg-slate-100 text-slate-700 border-slate-300" 
        },
    ];

    return (
        <section className="py-16 bg-white">
            <div className="max-w-6xl mx-auto px-6">
                <div className="mb-12">
                    <h2 className="text-3xl font-bold text-slate-800 border-l-8 border-rose-400 pl-4 mb-2 text-center md:text-left">
                        Weekly Skin Wellness Cycle
                    </h2>
                    <p className="text-slate-500 ml-3 italic">Step-by-step natural guide for a radiant corporate glow.</p>
                </div>

                {/* Day Selection */}
                <div className="flex gap-2 overflow-x-auto pb-6 no-scrollbar mb-8">
                    {schedule.map((item, index) => (
                        <button
                            key={index}
                            onClick={() => setSelectedDay(index)}
                            className={`flex-shrink-0 px-6 py-3 rounded-xl font-bold transition-all ${
                                selectedDay === index ? 'bg-rose-500 text-white shadow-lg scale-105' : 'bg-slate-50 text-slate-500 hover:bg-slate-100'
                            }`}
                        >
                            {item.day}
                        </button>
                    ))}
                </div>

                {/* Content Layout */}
                <div className="grid lg:grid-cols-3 gap-8">
                    <div className="lg:col-span-2">
                        <div className={`p-8 rounded-[2.5rem] border-2 border-dashed h-full ${schedule[selectedDay].color}`}>
                            <h3 className="text-2xl font-black mb-10 flex items-center gap-3">
                                <Sparkles size={28} /> {schedule[selectedDay].title} Strategy
                            </h3>
                            
                            <div className="space-y-12">
                                {/* Morning Step */}
                                <div className="relative pl-10 border-l-2 border-rose-200">
                                    <div className="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-orange-400 shadow-sm" />
                                    <h4 className="font-bold text-slate-900 text-lg mb-3 flex items-center gap-2">
                                        <Coffee size={20} className="text-orange-500"/> Morning: {schedule[selectedDay].morning}
                                    </h4>
                                    <div className="bg-white/60 backdrop-blur-sm p-5 rounded-2xl border border-white shadow-sm">
                                        <p className="text-[10px] font-black text-rose-500 uppercase mb-2 tracking-widest flex items-center gap-1">
                                            <PlayCircle size={14}/> How to apply:
                                        </p>
                                        <p className="text-slate-600 text-sm leading-relaxed italic">{schedule[selectedDay].morningSteps}</p>
                                    </div>
                                </div>

                                {/* Night Step */}
                                <div className="relative pl-10 border-l-2 border-rose-200">
                                    <div className="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-indigo-500 shadow-sm" />
                                    <h4 className="font-bold text-slate-900 text-lg mb-3 flex items-center gap-2">
                                        <Moon size={20} className="text-indigo-600"/> Night: {schedule[selectedDay].night}
                                    </h4>
                                    <div className="bg-white/60 backdrop-blur-sm p-5 rounded-2xl border border-white shadow-sm">
                                        <p className="text-[10px] font-black text-rose-500 uppercase mb-2 tracking-widest flex items-center gap-1">
                                            <PlayCircle size={14}/> How to apply:
                                        </p>
                                        <p className="text-slate-600 text-sm leading-relaxed italic">{schedule[selectedDay].nightSteps}</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Sidebar Alternative & Hack */}
                    <div className="flex flex-col gap-6">
                        <div className="bg-slate-900 p-8 rounded-[2.5rem] text-white shadow-xl relative overflow-hidden group">
                            <RefreshCcw className="absolute -right-4 -top-4 opacity-10 group-hover:rotate-45 transition-transform duration-700" size={120} />
                            
                            <div className="relative z-10">
                                <div className="flex items-center gap-2 text-rose-400 mb-6 font-bold uppercase text-[10px] tracking-widest">
                                    <RefreshCcw size={16} /> Quick Substitute
                                </div>
                                <h4 className="text-xl font-bold mb-4 italic text-rose-50">"Short on time today?"</h4>
                                <p className="text-slate-400 text-sm mb-6 leading-relaxed">
                                    Agar natural ingredients ready nahi hain, toh aaj ye skincare product chunein:
                                </p>
                                <div className="bg-slate-800/80 backdrop-blur p-5 rounded-2xl border border-slate-700 text-rose-300 font-black text-center shadow-inner tracking-wide">
                                    {schedule[selectedDay].alt}
                                </div>
                            </div>
                        </div>

                        <div className="bg-rose-50 p-6 rounded-[2.5rem] border border-rose-100 relative overflow-hidden group">
                            <h5 className="font-black text-rose-800 mb-3 flex items-center gap-2 uppercase text-[10px] tracking-widest relative z-10">
                                <ShieldCheck size={14} className="text-rose-500"/> Glow Tip
                            </h5>
                            <p className="text-xs text-rose-700 leading-relaxed font-medium italic relative z-10">
                                "Sone se pehle mobile ki blue light skin repair ko slow karti hai. Night mode on rakhein aur 8 ghante ki neend zaroor lein!"
                            </p>
                            <Sparkles className="absolute -right-2 -bottom-2 text-rose-200/50 group-hover:scale-125 transition-all duration-300" size={60}/>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default SkinWeeklyRoutine;
