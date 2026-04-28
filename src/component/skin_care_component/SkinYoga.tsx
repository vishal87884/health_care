import React from 'react';
import { Sparkles, Smile, Wind, Hand, Moon, Thermometer } from 'lucide-react';
import WaterTracker from './WaterTracker'; // Ensure the path is correct

const SkinYoga: React.FC = () => {
    const rituals = [
        {
            title: "Face Tapping (Circulation)",
            desc: "Apni ungliyon se poore chehre par halke se tap karein. Isse blood flow badhta hai aur skin par natural glow aata hai.",
            icon: <Hand className="text-rose-500" />,
            category: "Yoga"
        },
        {
            title: "Jawline Release",
            desc: "Stress ki wajah se hum jaw tight rakhte hain. 'O' shape mein muh kholein aur jaw muscles ko relax karein taaki wrinkles na padein.",
            icon: <Smile className="text-pink-500" />,
            category: "Exercise"
        },
        {
            title: "Ice Water Splash",
            desc: "Subah ya office se aakar thande pani se muh dhone se pores tight hote hain aur puffiness kam hoti hai.",
            icon: <Thermometer className="text-blue-400" />,
            category: "Ritual"
        },
        {
            title: "Deep Breathing (Oxygen)",
            desc: "Skin cells ko oxygen ki zaroorat hoti hai. Har 2 ghante mein 5 baar gehri saans lein taaki toxins bahar nikal sakein.",
            icon: <Wind className="text-cyan-500" />,
            category: "Habit"
        },
        {
            title: "Silk Pillowcase",
            desc: "Raat ko cotton ki jagah silk pillowcase use karein. Ye skin par friction kam karta hai aur moisture barkarar rakhta hai.",
            icon: <Moon className="text-purple-500" />,
            category: "Tip"
        },
        {
            title: "Gua Sha / Massage",
            desc: "Hafte mein 2 baar upar ki taraf (upward strokes) facial massage karein. Ye lymphatic drainage mein madad karta hai.",
            icon: <Sparkles className="text-amber-500" />,
            category: "Massage"
        }
    ];

    return (
        <section className="py-16 bg-white border-t border-rose-50">
            <div className="max-w-6xl mx-auto px-6">
                {/* Header */}
                <div className="text-center mb-12">
                    <h2 className="text-3xl font-bold text-slate-800 mb-4">
                        Skin Care <span className="text-rose-500">Yoga & Daily Rituals</span>
                    </h2>
                    <p className="text-slate-500 max-w-2xl mx-auto italic">
                        "Sirf products kafi nahi, skin ko andar se heal karne ke liye ye aadatain apnayein."
                    </p>
                </div>

                {/* Rituals Grid */}
                <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3 mb-16">
                    {rituals.map((item, index) => (
                        <div 
                            key={index} 
                            className="group p-6 rounded-3xl bg-rose-50/30 hover:bg-rose-50 transition-all duration-300 border border-transparent hover:border-rose-200"
                        >
                            <div className="flex items-start justify-between mb-4">
                                <div className="p-3 bg-white rounded-2xl shadow-sm group-hover:rotate-6 transition-transform">
                                    {item.icon}
                                </div>
                                <span className="text-[10px] uppercase tracking-widest font-bold px-2 py-1 bg-white rounded-full text-rose-400 border border-rose-100">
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

                {/* --- Water Tracker Integration --- */}
                <div className="my-20">
                    <div className="text-center mb-8">
                        <h3 className="text-2xl font-bold text-slate-800 italic">"Hydrated skin is glowing skin"</h3>
                        <p className="text-slate-400 text-sm">Track your intake while you perform your rituals.</p>
                    </div>
                    <WaterTracker />
                </div>

                {/* Highlight Box */}
                <div className="mt-12 p-8 bg-gradient-to-r from-rose-400 to-pink-500 rounded-3xl text-white shadow-lg shadow-rose-100">
                    <div className="flex flex-col md:flex-row items-center gap-6 text-center md:text-left">
                        <div className="text-4xl">✨</div>
                        <div>
                            <h4 className="text-xl font-bold mb-1">Night Routine Magic</h4>
                            <p className="opacity-90">Sone se pehle hamesha chehra dhona aur hydration apply karna aapki skin ko 2x speed se repair karta hai.</p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default SkinYoga;
