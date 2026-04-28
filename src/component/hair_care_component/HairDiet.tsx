import React from 'react';
import { Egg, Leaf, Nut, Coffee, Wheat, FlaskConical } from 'lucide-react';

const HairDiet: React.FC = () => {
    const foods = [
        {
            title: "Protein Power (Eggs & Lentils)",
            desc: "Baal 'Keratin' (protein) se bane hote hain. Rozana ek anda ya ek katori dal lene se baalo ki growth tez hoti hai aur breakage kam hota hai.",
            icon: <Egg className="text-orange-500" />,
            nutrient: "Protein"
        },
        {
            title: "Spinach & Greens",
            desc: "Palak mein Iron aur Vitamin A, C hota hai jo scalp ko hydrate rakhta hai aur hair fall rokta hai. Lunch mein green veggies zaroor shamil karein.",
            icon: <Leaf className="text-emerald-500" />,
            nutrient: "Iron"
        },
        {
            title: "Nuts & Seeds",
            desc: "Almonds aur Walnuts mein Biotin aur Omega-3 hota hai jo baalo mein chamak lata hai. Office desk par inka ek dabba hamesha rakhein.",
            icon: <Nut className="text-amber-700" />,
            nutrient: "Biotin"
        },
        {
            title: "Whole Grains",
            desc: "Oats aur Brown Rice mein Zinc aur B-Vitamins hote hain jo hair follicles ko andar se majboot banate hain.",
            icon: <Wheat className="text-yellow-600" />,
            nutrient: "Zinc"
        },
        {
            title: "Hydration Ritual",
            desc: "Din bhar kam se kam 3-4 litre pani peeyein. Dehydrated scalp se baal rukhe aur bejaan ho jate hain.",
            icon: <FlaskConical className="text-blue-500" />,
            nutrient: "Water"
        },
        {
            title: "Avoid Excess Caffeine",
            desc: "Zyada coffee body se nutrients sokh leti hai. Din mein 2 cup se zyada tea/coffee na peeyein, iski jagah Coconut water try karein.",
            icon: <Coffee className="text-red-500" />,
            nutrient: "Caution"
        }
    ];

    return (
        <section className="py-16 bg-slate-50 border-t border-blue-100">
            <div className="max-w-6xl mx-auto px-6">
                {/* Header */}
                <div className="text-center mb-12">
                    <h2 className="text-3xl font-bold text-slate-800 mb-4">
                        Hair Growth <span className="text-orange-600">Diet Plan</span>
                    </h2>
                    <p className="text-slate-500 max-w-2xl mx-auto italic">
                        "Healthy baal sirf product se nahi, balki plate se shuru hote hain. In superfoods ko apni diet ka hissa banayein."
                    </p>
                </div>

                {/* Diet Cards */}
                <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                    {foods.map((food, index) => (
                        <div 
                            key={index} 
                            className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 hover:shadow-lg transition-all duration-300 group"
                        >
                            <div className="flex items-center gap-4 mb-4">
                                <div className="p-3 bg-slate-50 rounded-xl group-hover:scale-110 transition-transform">
                                    {food.icon}
                                </div>
                                <div>
                                    <h3 className="font-bold text-slate-800">{food.title}</h3>
                                    <span className="text-[10px] font-bold text-orange-500 uppercase tracking-widest">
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

                {/* Office Snack Tip */}
                <div className="mt-12 bg-white p-8 rounded-3xl border-2 border-dashed border-orange-200 flex flex-col md:flex-row items-center gap-8">
                    <div className="text-4xl">🥜</div>
                    <div>
                        <h4 className="text-xl font-bold text-slate-800 mb-2">Corporate Desk Snack Box</h4>
                        <p className="text-slate-600">
                            Ek dabba banayein jisme **Roasted Makhana, Walnuts, aur Pumpkin Seeds** hon. Junk food ki jagah ise munch karein, aapke baal aapko thank you bolenge!
                        </p>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default HairDiet;
