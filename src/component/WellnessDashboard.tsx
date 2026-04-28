import React, { useState } from 'react';
// Components import (Paths verified)
import HairCare from './hair_care_component/HairCare'
import HairYoga from './hair_care_component/HairYoga';
import HairDiet from './hair_care_component/HairDiet';
import HairWeeklyRoutine from './hair_care_component/HairWeeklyRoutine';

import EyeCare from './eye_care_component/EyeCare';
import EyeExercises from './eye_care_component/EyeExercises';
import EyeDiet from './eye_care_component/EyeDiet';
import EyeWeeklyRoutine from './eye_care_component/EyeWeeklyRoutine';

import SkinCare from './skin_care_component/SkinCare';
import SkinYoga from './skin_care_component/SkinYoga';
import SkinDiet from './skin_care_component/SkinDiet';
import SkinWeeklyRoutine from './skin_care_component/SkinWeeklyRoutine';

import { Scissors, Eye, Sparkles, Download } from 'lucide-react';

const WellnessDashboard: React.FC = () => {
    const [activeTab, setActiveTab] = useState<'hair' | 'eye' | 'skin'>('hair');

    const tabs = [
        { 
            id: 'hair' as const, 
            label: 'Hair Care', 
            icon: <Scissors size={20} />, 
            activeClass: 'text-blue-600 border-blue-600 bg-blue-50/50 shadow-sm' 
        },
        { 
            id: 'eye' as const, 
            label: 'Eye Care', 
            icon: <Eye size={20} />, 
            activeClass: 'text-emerald-600 border-emerald-600 bg-emerald-50/50 shadow-sm' 
        },
        { 
            id: 'skin' as const, 
            label: 'Skin Care', 
            icon: <Sparkles size={20} />, 
            activeClass: 'text-rose-600 border-rose-600 bg-rose-50/50 shadow-sm' 
        },
    ];

    return (
        // Background color consistency
        <div className="min-h-screen bg-white"> 
            {/* --- Sticky Navigation --- */}
            <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-slate-100">
                <div className="max-w-6xl mx-auto px-4">
                    <div className="flex justify-around items-center h-24">
                        {tabs.map((tab) => (
                            <button
                                key={tab.id}
                                onClick={() => setActiveTab(tab.id)}
                                className={`flex flex-col sm:flex-row items-center gap-3 px-8 py-3 rounded-2xl border-b-4 transition-all duration-300 font-bold text-xs sm:text-base ${
                                    activeTab === tab.id
                                        ? tab.activeClass
                                        : 'text-slate-400 border-transparent hover:text-slate-600 hover:bg-slate-50'
                                }`}
                            >
                                {tab.icon}
                                <span>{tab.label}</span>
                            </button>
                        ))}
                    </div>
                </div>
            </nav>

            {/* --- Main Content Container --- */}
            <main className="pb-40 max-w-[1400px] mx-auto">
                <div key={activeTab} className="animate-in fade-in slide-in-from-bottom-2 duration-700">
                    {activeTab === 'hair' && (
                        <>
                            <HairCare />
                            <HairYoga />
                            <HairDiet />
                            <HairWeeklyRoutine />
                        </>
                    )}

                    {activeTab === 'eye' && (
                        <>
                            <EyeCare />
                            <EyeExercises />
                            <EyeDiet />
                            <EyeWeeklyRoutine />
                        </>
                    )}

                    {activeTab === 'skin' && (
                        <>
                            <SkinCare />
                            <SkinYoga />
                            <SkinDiet />
                            <SkinWeeklyRoutine />
                        </>
                    )}
                </div>
            </main>

            {/* --- Action Footer --- */}
            <footer className="fixed bottom-8 left-1/2 -translate-x-1/2 bg-slate-900 text-white px-8 py-4 rounded-full shadow-[0_20px_50px_rgba(0,0,0,0.3)] z-50 flex items-center gap-6 border border-white/10 w-max max-w-[95vw]">
                <div className="flex items-center gap-3">
                    <div className="w-2.5 h-2.5 bg-emerald-400 rounded-full animate-pulse shadow-[0_0_10px_#34d399]"></div>
                    <span className="text-sm font-semibold hidden md:block text-slate-200">
                        {activeTab.charAt(0).toUpperCase() + activeTab.slice(1)} Wellness Plan is ready
                    </span>
                </div>
                
                <div className="h-6 w-[1px] bg-slate-700 hidden md:block"></div>
                
                <button 
                    onClick={() => window.print()} 
                    className="bg-blue-600 hover:bg-blue-500 text-white px-6 py-2 rounded-full text-xs sm:text-sm font-bold transition-all flex items-center gap-2 active:scale-95 hover:shadow-lg hover:shadow-blue-900/20"
                >
                    <Download size={18} />
                    <span>Save My Plan</span>
                </button>
            </footer>
        </div>
    );
};

export default WellnessDashboard;
