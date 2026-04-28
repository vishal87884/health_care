import React from 'react';
// Constants import karein (Ensure HAIR_CARE_POINTS is exported from Constants)
import { HAIR_CARE_POINTS, WellnessPoint } from '../../utils/Constants';

interface HairCareProps {
    data?: WellnessPoint[]; // Optional prop agar aap bahar se data bhejna chahein
    title?: string;
    accentColor?: string;
}

const HairCare: React.FC<HairCareProps> = ({ 
    data = HAIR_CARE_POINTS, 
    title = "Corporate Hair Wellness", 
    accentColor = "border-blue-600" 
}) => {
    return (
        <section className="py-16 bg-white">
            <div className="max-w-6xl mx-auto px-6">
                <div className="mb-12">
                    <h2 className={`text-3xl font-bold text-slate-800 border-l-8 ${accentColor} pl-4 mb-2`}>
                        {title}
                    </h2>
                    <p className="text-slate-500 ml-3">
                        Professional life ke saath health maintain rakhne ke zaroori tips.
                    </p>
                </div>
                
                <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                    {data.map((p, i) => (
                        <div key={i} className="p-6 rounded-2xl bg-slate-50 hover:bg-blue-50 hover:shadow-md transition-all duration-300 border border-transparent hover:border-blue-100">
                            <div className="mb-4 p-3 bg-white w-fit rounded-lg shadow-sm">
                                {p.icon}
                            </div>
                            <h3 className="font-bold text-slate-800 mb-2 text-lg">{p.title}</h3>
                            <p className="text-sm text-slate-600 leading-relaxed italic">
                                "{p.desc}"
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default HairCare;
