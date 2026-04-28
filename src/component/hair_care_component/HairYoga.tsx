import React from 'react';
import { Fingerprint, Zap, Moon, Wind, RotateCcw, Droplets } from 'lucide-react';

const HairYoga: React.FC = () => {
    const rituals = [
        {
            title: "Balayam (Nail Rubbing)",
            desc: "Dono hatho ke nakhuno (nails) ko aapas mein 5-10 minute ragadein. Ye purana yoga hair follicles ko activate karne mein madad karta hai.",
            icon: <Zap className="text-amber-500" />,
            category: "Yoga"
        },
        {
            title: "Scalp Kneading",
            desc: "Apni ungliyon ke poron (fingertips) se scalp par circular motion mein pressure dein. Isse blood circulation badhta hai aur stress kam hota hai.",
            icon: <Fingerprint className="text-blue-500" />,
            category: "Massage"
        },
        {
            title: "Inversion Method",
            desc: "Kursi par baithkar apne sar ko thoda niche ki taraf jhukayein (1 min). Isse hair roots tak fresh oxygen aur blood pahunchta hai.",
            icon: <RotateCcw className="text-indigo-500" />,
            category: "Exercise"
        },
        {
            title: "Cold Water Rinse",
            desc: "Baal dhote waqt aakhri rinse thande pani se karein. Ye hair cuticles ko seal karta hai aur baalo ko shiny banata hai.",
            icon: <Droplets className="text-cyan-500" />,
            category: "Ritual"
        },
        {
            title: "Loose Braid at Night",
            desc: "Sone se pehle baalo ko tight na bandhein. Ek loose choti (braid) banayein taaki friction kam ho aur baal na tootein.",
            icon: <Moon className="text-purple-500" />,
            category: "Sleep Habit"
        },
        {
            title: "Air Dry Strategy",
            desc: "Office jaane ki jaldi mein dryer ka use kam karein. Baalo ko natural hawa mein sukhne dein taaki heat damage se bacha ja sake.",
            icon: <Wind className="text-slate-500" />,
            category: "Protection"
        }
    ];

    return (
        <section className="py-16 bg-white border-t border-blue-50">
            <div className="max-w-6xl mx-auto px-6">
                {/* Header Section */}
                <div className="text-center mb-12">
                    <h2 className="text-3xl font-bold text-slate-800 mb-4">
                        Scalp Health <span className="text-blue-600">& Hair Yoga</span>
                    </h2>
                    <p className="text-slate-500 max-w-2xl mx-auto italic">
                        "Majboot aur ghane baalo ke liye scalp ko rejuvenate karna zaroori hai. In habits ko apne schedule mein shamil karein."
                    </p>
                </div>

                {/* Rituals Grid */}
                <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
                    {rituals.map((item, index) => (
                        <div 
                            key={index} 
                            className="group p-6 rounded-3xl bg-blue-50/20 hover:bg-blue-50 transition-all duration-300 border border-transparent hover:border-blue-200"
                        >
                            <div className="flex items-start justify-between mb-4">
                                <div className="p-3 bg-white rounded-2xl shadow-sm group-hover:-rotate-6 transition-transform">
                                    {item.icon}
                                </div>
                                <span className="text-[10px] uppercase tracking-widest font-bold px-2 py-1 bg-white rounded-full text-blue-500 border border-blue-100">
                                    {item.category}
                                </span>
                            </div>
                            
                            <h3 className="text-xl font-bold text-slate-800 mb-2">
                                {item.title}
                            </h3>
                            
                            <p className="text-slate-600 text-sm leading-relaxed">
                                {item.desc}
                            </p>
                        </div>
                    ))}
                </div>

                {/* Scalp Care Callout */}
                <div className="mt-12 p-8 bg-slate-900 rounded-3xl text-white flex flex-col md:flex-row items-center gap-8 overflow-hidden relative">
                    <div className="z-10">
                        <h4 className="text-2xl font-bold mb-2">10-Minute Oil Massage</h4>
                        <p className="text-slate-400">Weekend par halka garam (lukewarm) oil massage stress aur dryness dono ko khatam karta hai. It's a must-do!</p>
                    </div>
                    <div className="flex-shrink-0 z-10">
                        <button className="bg-blue-600 text-white px-8 py-3 rounded-full font-bold hover:bg-blue-500 transition-all shadow-lg shadow-blue-900">
                            View Routine
                        </button>
                    </div>
                    {/* Decorative Background Element */}
                    <div className="absolute top-0 right-0 w-64 h-64 bg-blue-600/10 rounded-full -mr-20 -mt-20 blur-3xl"></div>
                </div>
            </div>
        </section>
    );
};

export default HairYoga;
