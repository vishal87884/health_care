import React from 'react';
// Constants se skin care points ko import kiya
import { SKIN_CARE_POINTS } from '../../utils/Constants';

const SkinCare: React.FC = () => {
    return (
        <section className="py-16 bg-[#FFF5F5]">
            <div className="max-w-6xl mx-auto px-6">
                {/* Heading Section with Rose Accent */}
                <div className="mb-12">
                    <h2 className="text-3xl font-bold text-slate-800 border-l-8 border-rose-400 pl-4 mb-2">
                        Corporate Skin Wellness
                    </h2>
                    <p className="text-slate-500 ml-3">
                        Office environment mein apni skin ka natural glow barkarar rakhein.
                    </p>
                </div>
                
                {/* Grid Layout for Skin Care Cards */}
                <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                    {SKIN_CARE_POINTS.map((p, i) => (
                        <div 
                            key={i} 
                            className="p-6 rounded-2xl bg-white hover:bg-rose-50 hover:shadow-md transition-all duration-300 border border-rose-100 hover:border-rose-200"
                        >
                            {/* Icon Container with Rose Theme */}
                            <div className="mb-4 p-3 bg-rose-50 w-fit rounded-lg shadow-sm text-rose-500">
                                {p.icon}
                            </div>
                            
                            <h3 className="font-bold text-slate-800 mb-2 text-lg">
                                {p.title}
                            </h3>
                            
                            <p className="text-sm text-slate-600 leading-relaxed">
                                {p.desc}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default SkinCare;
