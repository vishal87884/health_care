import React from 'react';
// Constants se points ko import kiya
import { EYE_CARE_POINTS } from '../../utils/Constants';

const EyeCare: React.FC = () => {
    return (
        <section className="py-16 bg-slate-50">
            <div className="max-w-6xl mx-auto px-6">
                {/* Heading Section */}
                <div className="mb-12">
                    <h2 className="text-3xl font-bold text-slate-800 border-l-8 border-emerald-500 pl-4 mb-2">
                        Digital Eye Wellness
                    </h2>
                    <p className="text-slate-500 ml-3">
                        Corporate life mein apni vision ko safe rakhne ke zaroori tarike.
                    </p>
                </div>
                
                {/* Grid Layout */}
                <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                    {EYE_CARE_POINTS.map((p, i) => (
                        <div 
                            key={i} 
                            className="p-6 rounded-2xl bg-white hover:bg-emerald-50 hover:shadow-md transition-all duration-300 border border-slate-100 hover:border-emerald-100"
                        >
                            {/* Icon Container - Standardized for Eye Care */}
                            <div className="mb-4 p-3 bg-slate-50 w-fit rounded-lg shadow-sm text-emerald-600">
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

export default EyeCare;
