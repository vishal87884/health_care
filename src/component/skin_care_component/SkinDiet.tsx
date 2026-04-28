import React from 'react';
import { GlassWater, Cherry, Sun, ShieldCheck, Coffee, Sparkles } from 'lucide-react';

const SkinDiet: React.FC = () => {
    const skinFoods = [
        {
            title: "Vitamin C (Lemon & Oranges)",
            desc: "Vitamin C collagen banane mein madad karta hai jo skin ko tight aur jhurriyon (wrinkles) se mukt rakhta hai. Subah gungune pani mein nimbu zaroor lein.",
            icon: <Sun className="text-yellow-500" />,
            nutrient: "Collagen"
        },
        {
            title: "Hydration (Water & Cucumber)",
            desc: "Pani skin ko detoxify karta hai. Office mein dehydration se bachne ke liye har ghante pani peeyein taaki skin naturally glowing dikhe.",
            icon: <GlassWater className="text-blue-400" />,
            nutrient: "Hydration"
        },
        {
            title: "Antioxidants (Berries & Green Tea)",
            desc: "Berries aur Green tea skin cells ko screen radiation aur pollution se hone wale damage se bachati hain. Inka intake anti-aging mein madad karta hai.",
            icon: <Cherry className="text-rose-500" />,
            nutrient: "Anti-Aging"
        },
        {
            title: "Healthy Fats (Walnuts & Seeds)",
            desc: "Omega-3 fatty acids skin ki natural oil barrier ko maintain rakhte hain, jisse skin dry nahi hoti. Desk par kuch nuts zaroor rakhein.",
            icon: <Sparkles className="text-amber-600" />,
            nutrient: "Elasticity"
        },
        {
            title: "Zinc (Seeds & Chickpeas)",
            desc: "Zinc skin ke repair process ko fast karta hai aur acne/pimples ko control karne mein madad karta hai. Kaddu ke beej (pumpkin seeds) best hain.",
            icon: <ShieldCheck className="text-emerald-500" />,
            nutrient: "Repair"
        },
        {
            title: "Avoid Refined Sugar",
            desc: "Zyada chini (sugar) skin mein inflammation badhati hai jisse breakouts hote hain. Meethai ki jagah dark chocolate ya fruits chunein.",
            icon: <Coffee className="text-red-400" />,
            nutrient: "Detox"
        }
    ];

    return (
        <section className="py-16 bg-white border-t border-rose-100">
            <div className="max-w-6xl mx-auto px-6">
                {/* Header Section */}
                <div className="text-center mb-12">
                    <h2 className="text-3xl font-bold text-slate-800 mb-4">
                        Skin Glow <span className="text-rose-500">Nutrition Plan</span>
                    </h2>
                    <p className="text-slate-500 max-w-2xl mx-auto italic">
                        "Clear aur glowing skin ke liye mehange products se zyada achhi diet kaam aati hai. In superfoods ko daily follow karein."
                    </p>
                </div>

                {/* Diet Cards Grid */}
                <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                    {skinFoods.map((food, index) => (
                        <div 
                            key={index} 
                            className="p-6 rounded-2xl bg-rose-50/20 hover:bg-rose-50 transition-all duration-300 border border-transparent hover:border-rose-100 group shadow-sm"
                        >
                            <div className="flex items-center gap-4 mb-4">
                                <div className="p-3 bg-white rounded-xl shadow-sm group-hover:scale-110 transition-transform">
                                    {food.icon}
                                </div>
                                <div>
                                    <h3 className="font-bold text-slate-800">{food.title}</h3>
                                    <span className="text-[10px] font-bold text-rose-500 uppercase tracking-widest">
                                        Focus: {food.nutrient}
                                    </span>
                                </div>
                            </div>
                            <p className="text-slate-600 text-sm leading-relaxed">
                                {food.desc}
                            </p>
                        </div>
                    ))}
                </div>

                {/* Glow Hack Callout */}
                <div className="mt-12 p-8 bg-rose-500 rounded-3xl text-white flex flex-col md:flex-row items-center gap-8 shadow-xl shadow-rose-100">
                    <div className="text-5xl">💧</div>
                    <div>
                        <h4 className="text-2xl font-bold mb-2 text-white">The 3-Litre Rule</h4>
                        <p className="text-rose-100 italic">
                            Agar aap din bhar mein 3-litre pani peete hain, toh aapki skin 50% problems se khud lad sakti hai. 
                            Ise ek task ki tarah nahi, lifestyle ki tarah apnayein!
                        </p>
                    </div>
                    <button className="bg-white text-rose-600 px-8 py-3 rounded-full font-bold hover:bg-rose-50 transition-colors whitespace-nowrap">
                        Track Water
                    </button>
                </div>
            </div>
        </section>
    );
};

export default SkinDiet;
