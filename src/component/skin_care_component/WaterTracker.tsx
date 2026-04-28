import React, { useState, useEffect } from 'react';
import { Droplets, Trophy, RotateCcw, Plus, Minus, GlassWater, Settings, User, Edit3 } from 'lucide-react';

const WaterTracker: React.FC = () => {
    // 1. State management with Local Storage
    const [glasses, setGlasses] = useState<number>(() => {
        const saved = localStorage.getItem('water_glasses');
        return saved ? JSON.parse(saved) : 0;
    });

    const [glassSize, setGlassSize] = useState<number>(() => {
        const saved = localStorage.getItem('glass_size');
        return saved ? JSON.parse(saved) : 250;
    });

    const [targetLitre, setTargetLitre] = useState<number>(() => {
        const saved = localStorage.getItem('water_target_litre');
        return saved ? JSON.parse(saved) : 2.5; // Default 2.5L
    });

    // 2. Recommendations logic (Sirf suggestions ke liye)
    const handleGenderSuggest = (gender: 'male' | 'female') => {
        const suggested = gender === 'male' ? 3.0 : 2.2;
        setTargetLitre(suggested);
    };

    // 3. Sync with Local Storage
    useEffect(() => {
        localStorage.setItem('water_glasses', JSON.stringify(glasses));
        localStorage.setItem('glass_size', JSON.stringify(glassSize));
        localStorage.setItem('water_target_litre', JSON.stringify(targetLitre));
    }, [glasses, glassSize, targetLitre]);

    const totalDrunkMl = glasses * glassSize;
    const targetMl = targetLitre * 1000;
    const progress = Math.min((totalDrunkMl / targetMl) * 100, 100);

    return (
        <section className="py-12 bg-white">
            <div className="max-w-4xl mx-auto px-6">
                
                {/* --- Configuration Panel --- */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8 bg-slate-50 p-6 rounded-[2rem] border border-slate-100 shadow-sm">
                    {/* Suggestion */}
                    <div className="space-y-2">
                        <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Suggestions</label>
                        <div className="flex gap-2">
                            <button onClick={() => handleGenderSuggest('male')} className="flex-1 py-2 bg-white border border-slate-200 rounded-xl text-xs font-bold hover:bg-blue-50 hover:border-blue-200 transition-all">Male (3L)</button>
                            <button onClick={() => handleGenderSuggest('female')} className="flex-1 py-2 bg-white border border-slate-200 rounded-xl text-xs font-bold hover:bg-rose-50 hover:border-rose-200 transition-all">Female (2.2L)</button>
                        </div>
                    </div>

                    {/* Manual Target Set */}
                    <div className="space-y-2">
                        <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Daily Target (Litres)</label>
                        <div className="relative">
                            <input 
                                type="number" 
                                step="0.1"
                                value={targetLitre}
                                onChange={(e) => setTargetLitre(Number(e.target.value))}
                                className="w-full px-4 py-2 rounded-xl border border-slate-200 bg-white text-sm font-bold text-blue-600 outline-none focus:border-blue-400"
                            />
                            <Edit3 size={14} className="absolute right-3 top-3 text-slate-300" />
                        </div>
                    </div>

                    {/* Glass Size */}
                    <div className="space-y-2">
                        <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Glass Size (ml)</label>
                        <select 
                            value={glassSize}
                            onChange={(e) => setGlassSize(Number(e.target.value))}
                            className="w-full px-4 py-2 rounded-xl border border-slate-200 bg-white text-sm font-bold text-slate-700 outline-none"
                        >
                            {[150, 200, 250, 300, 500].map(size => (
                                <option key={size} value={size}>{size} ml</option>
                            ))}
                        </select>
                    </div>
                </div>

                {/* --- Tracker Card --- */}
                <div className="bg-gradient-to-br from-blue-600 to-blue-800 rounded-[3rem] p-12 text-white shadow-2xl relative overflow-hidden text-center">
                    <div className="relative z-10">
                        <p className="text-xs font-bold uppercase tracking-[0.2em] opacity-70 mb-4">Hydration Progress</p>
                        
                        <div className="flex items-baseline justify-center gap-2 mb-2">
                            <span className="text-7xl font-black">{(totalDrunkMl / 1000).toFixed(1)}</span>
                            <span className="text-2xl opacity-50 font-bold">/ {targetLitre.toFixed(1)} L</span>
                        </div>
                        
                        <p className="text-blue-200 text-sm mb-10">You've had {glasses} glasses today</p>

                        {/* Animated Progress Bar */}
                        <div className="w-full bg-blue-900/40 h-5 rounded-full mb-12 overflow-hidden p-1 border border-white/10 shadow-inner">
                            <div 
                                className="bg-white h-full rounded-full transition-all duration-1000 ease-out shadow-[0_0_20px_rgba(255,255,255,0.6)]"
                                style={{ width: `${progress}%` }}
                            />
                        </div>

                        {/* Controls */}
                        <div className="flex justify-center items-center gap-10">
                            <button onClick={() => setGlasses(p => Math.max(0, p - 1))} className="p-4 bg-white/10 hover:bg-white/20 rounded-2xl transition-all"><Minus/></button>
                            <button onClick={() => setGlasses(p => p + 1)} className="bg-white text-blue-700 px-10 py-5 rounded-[2rem] font-black shadow-xl hover:scale-105 active:scale-95 transition-all flex items-center gap-2">
                                <Plus size={24}/> DRINK WATER
                            </button>
                            <button onClick={() => window.confirm("Reset?") && setGlasses(0)} className="p-4 bg-white/10 hover:bg-red-500/30 rounded-2xl transition-all"><RotateCcw/></button>
                        </div>
                    </div>

                    {/* BG Icon */}
                    <GlassWater size={280} className="absolute -right-16 -bottom-16 text-white/5 -rotate-12 pointer-events-none" />
                </div>

                {/* Goal Achieved Message */}
                {progress >= 100 && (
                    <div className="mt-8 p-5 bg-emerald-500 text-white rounded-3xl flex items-center justify-center gap-4 animate-bounce shadow-lg">
                        <Trophy size={24} />
                        <span className="font-bold uppercase tracking-widest text-sm">Target Met! Stay Healthy.</span>
                    </div>
                )}
            </div>
        </section>
    );
};

export default WaterTracker;
