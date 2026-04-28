import React from 'react';
import { Apple, Leaf, Fish, Droplets, Utensils, Zap } from 'lucide-react';

const EyeDiet: React.FC = () => {
    const eyeFoods = [
        {
            title: "Carrots & Sweet Potatoes",
            desc: "Inme Beta-carotene aur Vitamin A hota hai jo retina ko healthy rakhta hai aur raat ki vision (night vision) ko behtar banata hai.",
            icon: <Apple className="text-orange-500" />,
            nutrient: "Vitamin A"
        },
        {
            title: "Green Leafy Veggies",
            desc: "Palak (Spinach) aur Kale mein Lutein hota hai jo aankhon ko harmful blue light aur sun rays se protect karne ke liye 'natural sunblock' ka kaam karta hai.",
            icon: <Leaf className="text-emerald-600" />,
            nutrient: "Lutein"
        },
        {
            title: "Citrus Fruits (Amla/Oranges)",
            desc: "Vitamin C aankhon ki blood vessels ko healthy rakhta hai aur cataracts (motiyabind) ke risk ko kam karta hai. Rozana ek amla best hai.",
            icon: <Zap className="text-yellow-500" />,
            nutrient: "Vitamin C"
        },
        {
            title: "Omega-3 (Fish or Flaxseeds)",
            desc: "Omega-3 fatty acids 'Dry Eyes' ki samasya ko door karte hain aur tear film ki quality ko improve karte hain.",
            icon: <Fish className="text-blue-500" />,
            nutrient: "Omega-3"
        },
        {
            title: "Nuts & Sunflower Seeds",
            desc: "Inme Vitamin E hota hai jo aankhon ke cells ko unstable molecules (free radicals) se hone wale damage se bachata hai.",
            icon: <Utensils className="text-amber-700" />,
            nutrient: "Vitamin E"
        },
        {
            title: "Hydration for Moisture",
            desc: "Aankhon mein dryness aur itching se bachne ke liye hydration zaroori hai. Pani peene se aankhon mein natural nami bani rehti hai.",
            icon: <Droplets className="text-cyan-400" />,
            nutrient: "Hydration"
        }
    ];

    return (
        <section className="py-16 bg-white border-t border-emerald-50">
            <div className="max-w-6xl mx-auto px-6">
                {/* Header */}
                <div className="text-center mb-12">
                    <h2 className="text-3xl font-bold text-slate-800 mb-4">
                        Vision Boost <span className="text-emerald-600">Diet Plan</span>
                    </h2>
                    <p className="text-slate-500 max-w-2xl mx-auto italic">
                        "Screens ka asar kam karne ke liye apni plate ko rang-birangi sabziyon aur fruits se bharein."
                    </p>
                </div>

                {/* Diet Cards Grid */}
                <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                    {eyeFoods.map((food, index) => (
                        <div 
                            key={index} 
                            className="p-6 rounded-2xl bg-emerald-50/30 hover:bg-emerald-50 transition-all duration-300 border border-transparent hover:border-emerald-100 group"
                        >
                            <div className="flex items-center gap-4 mb-4">
                                <div className="p-3 bg-white rounded-xl shadow-sm group-hover:rotate-12 transition-transform">
                                    {food.icon}
                                </div>
                                <div>
                                    <h3 className="font-bold text-slate-800">{food.title}</h3>
                                    <span className="text-[10px] font-bold text-emerald-600 uppercase tracking-widest">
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

                {/* Corporate Drink Tip */}
                <div className="mt-12 p-8 bg-emerald-600 rounded-3xl text-white flex flex-col md:flex-row items-center gap-6 shadow-xl shadow-emerald-100">
                    <div className="text-4xl">🍵</div>
                    <div>
                        <h4 className="text-xl font-bold mb-1">Office Desk Drink: Green Tea</h4>
                        <p className="opacity-90">
                            Green tea mein antioxidants hote hain jo aankhon ko stress se bachate hain. Coffee ki jagah ek cup Green tea switch karke dekhein!
                        </p>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default EyeDiet;
