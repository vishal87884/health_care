import React, { useState } from 'react';
import { Eye, Moon, Coffee, RefreshCcw, Sparkles, Zap, Droplets } from 'lucide-react';

const EyeWeeklyRoutine: React.FC = () => {
    const [selectedDay, setSelectedDay] = useState<number>(new Date().getDay());

    const eyeSchedule = [
        { 
            day: "Sunday", 
            title: "Cold Compress Detox", 
            morning: "Potato Slices (Aloo) Therapy.", 
            morningSteps: "Thande aloo ke slices 10 min aankhon par rakhein. Ye puffiness aur tan ko hatane mein best hai.",
            night: "Castor Oil (Arandi ka tel) on Lashes.", 
            nightSteps: "Ek drop oil ungli par lein aur lashes par halke se lagayein. Ise baalo ki growth aur strength badhti hai.",
            alt: "Gel Eye Mask", 
            color: "bg-red-50 text-red-600 border-red-200" 
        },
        { 
            day: "Monday", 
            title: "Hydration Focus", 
            morning: "Rose Water Soaked Pads.", 
            morningSteps: "Cotton pads ko rose water mein bhigokar 5 min aankhon par rakhein. Office screen time se pehle sukoon milega.",
            night: "Almond Oil Massage.", 
            nightSteps: "Ring finger se aankhon ke charo taraf circular motion mein 2 min massage karein. Dark circles kam honge.",
            alt: "Hyaluronic Eye Serum", 
            color: "bg-blue-50 text-blue-600 border-blue-200" 
        },
        { 
            day: "Tuesday", 
            title: "Muscle Strengthening", 
            morning: "Pencil Push-ups (Focus Exercise).", 
            morningSteps: "Ek pencil ko aankhon ke paas layein aur door le jayein. Isse focus badhta hai aur thakan kam hoti hai.",
            night: "Warm Ghee Application.", 
            nightSteps: "Ek boond shuddh ghee scalp aur aankhon ke bahr lagayein. Ye dryness aur burning sensation ko dur karta hai.",
            alt: "Blue Light Glasses", 
            color: "bg-emerald-50 text-emerald-600 border-emerald-200" 
        },
        { 
            day: "Wednesday", 
            title: "Anti-Fatigue Reset", 
            morning: "Cold Green Tea Bags.", 
            morningSteps: "Used tea bags ko freezer mein rakhein aur fir 5 min aankhon par rakhein. Caffeine se aankhein fresh ho jayengi.",
            night: "Trataka (Candle Gazing).", 
            nightSteps: "1-2 min ek jagah focus karein bina blink kiye. Isse vision aur concentration behtar hota hai.",
            alt: "Cooling Eye Drops", 
            color: "bg-purple-50 text-purple-600 border-purple-200" 
        },
        { 
            day: "Thursday", 
            title: "Blood Flow Boost", 
            morning: "Ice Water Splash (Morning).", 
            morningSteps: "Thande pani se 10 baar cheente marein. Ye circulation badhata hai aur 'Heavy Eyes' feel nahi hone deta.",
            night: "Eye Rolling + Palming.", 
            nightSteps: "Aankhon ko ghumayein, fir hatheliyon ko ragad kar garam karein aur aankhon par rakhein.",
            alt: "Eye Massage Device", 
            color: "bg-orange-50 text-orange-600 border-orange-200" 
        },
        { 
            day: "Friday", 
            title: "Brightening Day", 
            morning: "Cucumber (Kheera) Therapy.", 
            morningSteps: "Kheere ke ras mein cotton bhigo kar aankhon par lagayein. Ise 'Instant Glow' aur freshness milti hai.",
            night: "Honey & Milk Compress.", 
            nightSteps: "Thande doodh mein thoda honey milayein aur cotton se lagayein. 10 min baad dho lein.",
            alt: "Retinol Eye Cream", 
            color: "bg-rose-50 text-rose-600 border-rose-200" 
        },
        { 
            day: "Saturday", 
            title: "Deep Repair", 
            morning: "Aloe Vera Massage.", 
            morningSteps: "Fresh gel se 5 min massage karein. Ye week-long screen stress ko repair karta hai.",
            night: "Digital Detox Night.", 
            nightSteps: "Sone se 2 ghante pehle mobile band karein aur aankhon ko poora rest dein.",
            alt: "Silk Eye Mask", 
            color: "bg-slate-100 text-slate-700 border-slate-300" 
        },
    ];

    return (
        <section className="py-16 bg-white">
            <div className="max-w-6xl mx-auto px-6">
                <div className="mb-12 text-center md:text-left">
                    <h2 className="text-3xl font-bold text-slate-800 border-l-8 border-emerald-500 pl-4 mb-2">
                        Weekly Eye Wellness Cycle
                    </h2>
                    <p className="text-slate-500 ml-3 italic">Digital stress se bachne ke liye 7-day expert guide.</p>
                </div>

                {/* Day Selection Tabs */}
                <div className="flex gap-2 overflow-x-auto pb-6 no-scrollbar mb-8">
                    {eyeSchedule.map((item, index) => (
                        <button
                            key={index}
                            onClick={() => setSelectedDay(index)}
                            className={`flex-shrink-0 px-5 py-3 rounded-xl font-bold transition-all ${
                                selectedDay === index ? 'bg-emerald-600 text-white shadow-lg scale-105' : 'bg-slate-50 text-slate-500 hover:bg-slate-100'
                            }`}
                        >
                            {item.day}
                        </button>
                    ))}
                </div>

                {/* Main Content Grid */}
                <div className="grid lg:grid-cols-3 gap-8">
                    {/* Left: Instructions */}
                    <div className="lg:col-span-2">
                        <div className={`p-8 rounded-[2.5rem] border-2 border-dashed h-full ${eyeSchedule[selectedDay].color}`}>
                            <div className="flex justify-between items-start mb-10">
                                <h3 className="text-2xl font-black flex items-center gap-3">
                                    <Eye size={32} /> {eyeSchedule[selectedDay].title}
                                </h3>
                                <div className="bg-white/80 backdrop-blur px-4 py-1.5 rounded-full text-xs font-black shadow-sm tracking-widest border border-white">
                                    {eyeSchedule[selectedDay].day.toUpperCase()}
                                </div>
                            </div>
                            
                            <div className="space-y-12">
                                {/* Morning Ritual */}
                                <div className="relative pl-10 border-l-2 border-emerald-200">
                                    <div className="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-orange-400 shadow-sm" />
                                    <h4 className="font-bold text-slate-900 text-lg mb-3 flex items-center gap-2">
                                        <Coffee size={20} className="text-orange-500"/> Morning: {eyeSchedule[selectedDay].morning}
                                    </h4>
                                    <div className="bg-white/50 backdrop-blur-sm p-5 rounded-2xl border border-white shadow-sm">
                                        <p className="text-[10px] font-black text-emerald-600 uppercase mb-2 tracking-widest flex items-center gap-1">
                                            <Zap size={12}/> How to Apply:
                                        </p>
                                        <p className="text-slate-600 text-sm leading-relaxed italic">{eyeSchedule[selectedDay].morningSteps}</p>
                                    </div>
                                </div>

                                {/* Night Recovery */}
                                <div className="relative pl-10 border-l-2 border-emerald-200">
                                    <div className="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-indigo-500 shadow-sm" />
                                    <h4 className="font-bold text-slate-900 text-lg mb-3 flex items-center gap-2">
                                        <Moon size={20} className="text-indigo-600"/> Night: {eyeSchedule[selectedDay].night}
                                    </h4>
                                    <div className="bg-white/50 backdrop-blur-sm p-5 rounded-2xl border border-white shadow-sm">
                                        <p className="text-[10px] font-black text-emerald-600 uppercase mb-2 tracking-widest flex items-center gap-1">
                                            <Zap size={12}/> How to Apply:
                                        </p>
                                        <p className="text-slate-600 text-sm leading-relaxed italic">{eyeSchedule[selectedDay].nightSteps}</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Right: Alternatives & Tips */}
                    <div className="flex flex-col gap-6">
                        {/* Alternative Card */}
                        <div className="bg-slate-900 p-8 rounded-[2.5rem] text-white shadow-xl relative overflow-hidden group">
                            <div className="absolute -right-4 -top-4 opacity-10 group-hover:scale-110 transition-transform duration-500">
                                <RefreshCcw size={120} />
                            </div>
                            
                            <div className="relative z-10">
                                <div className="flex items-center gap-2 text-emerald-400 mb-6 font-bold uppercase text-xs tracking-widest">
                                    <RefreshCcw size={16} /> Quick Substitute
                                </div>
                                <h4 className="text-xl font-bold mb-4 italic text-emerald-50 text-balance">"No time for natural therapy?"</h4>
                                <p className="text-slate-400 text-sm mb-6 leading-relaxed">
                                    Agar aapke paas kitchen ingredients ka waqt nahi hai, toh ise use karein:
                                </p>
                                <div className="bg-slate-800/80 backdrop-blur p-5 rounded-2xl border border-slate-700 text-emerald-400 font-black text-center shadow-inner tracking-wide">
                                    {eyeSchedule[selectedDay].alt}
                                </div>
                            </div>
                        </div>
                        
                        {/* Instant Tip */}
                        <div className="bg-emerald-50 p-6 rounded-[2.5rem] border border-emerald-100 relative group cursor-help">
                            <h5 className="font-black text-emerald-800 mb-3 flex items-center gap-2 uppercase text-[10px] tracking-widest">
                                <Sparkles size={14} className="text-emerald-500"/> Office Desk Hack
                            </h5>
                            <p className="text-xs text-emerald-700 leading-relaxed font-medium italic">
                                "Har 20 minute screen time ke baad, 20 seconds tak 20 feet door dekhein (20-20-20 Rule). Aankhon ko relax karne ka best tarika!"
                            </p>
                            <Droplets className="absolute -right-2 -bottom-2 text-emerald-200/50 -rotate-12 group-hover:rotate-0 transition-all duration-300" size={60}/>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default EyeWeeklyRoutine;
