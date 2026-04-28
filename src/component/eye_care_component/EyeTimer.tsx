import React, { useState, useEffect, useRef } from 'react';
import { Clock, Play, Pause, RotateCcw, Bell, BellOff, Settings2, Eye } from 'lucide-react';

const EyeTimer: React.FC = () => {
    // Phase 1: Work (User can select minutes) | Phase 2: Break (User can select seconds)
    const [workTime, setWorkTime] = useState(20); // Minutes
    const [breakTime, setBreakTime] = useState(20); // Seconds
    const [timeLeft, setTimeLeft] = useState(workTime * 60);
    
    const [isActive, setIsActive] = useState(false);
    const [phase, setPhase] = useState<'work' | 'break'>('work');
    const [useGap, setUseGap] = useState(true); // Option to have a gap/notification before break
    const [isMuted, setIsMuted] = useState(false);
    
    const audioRef = useRef<HTMLAudioElement | null>(null);

    // Initialise Audio
    useEffect(() => {
        audioRef.current = new Audio('https://mixkit.co');
    }, []);

    // Timer Logic
    useEffect(() => {
        let interval: any = null;
        if (isActive && timeLeft > 0) {
            interval = setInterval(() => {
                setTimeLeft((prev) => prev - 1);
            }, 100); // 1000 for real seconds
        } else if (timeLeft === 0) {
            handlePhaseEnd();
        }
        return () => clearInterval(interval);
    }, [isActive, timeLeft]);

    const handlePhaseEnd = () => {
        if (!isMuted && audioRef.current) audioRef.current.play();
        
        if (phase === 'work') {
            alert(useGap ? "Work finished! Start your 20-sec break?" : "Time to look away!");
            setPhase('break');
            setTimeLeft(breakTime);
        } else {
            alert("Break over! Back to work.");
            setPhase('work');
            setTimeLeft(workTime * 60);
        }
        setIsActive(false); // Pause at each phase end
    };

    const toggleTimer = () => setIsActive(!isActive);
    
    const resetTimer = () => {
        setIsActive(false);
        setPhase('work');
        setTimeLeft(workTime * 60);
    };

    const formatTime = (seconds: number) => {
        const mins = Math.floor(seconds / 60);
        const secs = seconds % 60;
        return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
    };

    return (
        <section className="py-12 bg-slate-50 border-t border-emerald-100">
            <div className="max-w-4xl mx-auto px-6">
                
                {/* Header */}
                <div className="text-center mb-8">
                    <h3 className="text-2xl font-black text-slate-800 flex items-center justify-center gap-2">
                        <Eye className="text-emerald-500" /> Eye Strain Reminder
                    </h3>
                    <p className="text-sm text-slate-500 mt-1 uppercase tracking-widest font-bold">The 20-20-20 Strategy</p>
                </div>

                <div className="grid md:grid-cols-2 gap-8 items-center bg-white p-8 rounded-[3rem] shadow-xl border border-emerald-50">
                    
                    {/* Left: Timer Display */}
                    <div className="text-center space-y-6">
                        <div className={`relative inline-flex items-center justify-center w-48 h-48 rounded-full border-8 transition-colors ${phase === 'work' ? 'border-emerald-500' : 'border-orange-500'}`}>
                            <div className="text-4xl font-black text-slate-800">
                                {formatTime(timeLeft)}
                            </div>
                            <span className="absolute -bottom-4 bg-slate-900 text-white text-[10px] px-3 py-1 rounded-full font-bold uppercase tracking-tighter">
                                {phase === 'work' ? '💻 Work Phase' : '👀 Look Away'}
                            </span>
                        </div>

                        <div className="flex justify-center gap-4">
                            <button onClick={toggleTimer} className={`p-4 rounded-2xl shadow-lg transition-all active:scale-90 ${isActive ? 'bg-amber-100 text-amber-600' : 'bg-emerald-600 text-white'}`}>
                                {isActive ? <Pause size={24} /> : <Play size={24} />}
                            </button>
                            <button onClick={resetTimer} className="p-4 bg-slate-100 text-slate-500 rounded-2xl hover:bg-slate-200"><RotateCcw size={24}/></button>
                            <button onClick={() => setIsMuted(!isMuted)} className="p-4 bg-slate-100 text-slate-500 rounded-2xl">
                                {isMuted ? <BellOff size={24}/> : <Bell size={24}/>}
                            </button>
                        </div>
                    </div>

                    {/* Right: Settings */}
                    <div className="space-y-6 bg-slate-50 p-6 rounded-[2rem]">
                        <div className="flex items-center gap-2 mb-4 text-emerald-700 font-bold text-sm uppercase">
                            <Settings2 size={16}/> Customise Routine
                        </div>

                        {/* Work Time Input */}
                        <div className="space-y-2">
                            <label className="text-xs font-black text-slate-400">WORK DURATION (MINS)</label>
                            <input 
                                type="number" 
                                value={workTime} 
                                onChange={(e) => {setWorkTime(Number(e.target.value)); setTimeLeft(Number(e.target.value)*60);}}
                                className="w-full p-3 rounded-xl border border-slate-200 outline-none focus:border-emerald-400 font-bold"
                            />
                        </div>

                        {/* Break Time Input */}
                        <div className="space-y-2">
                            <label className="text-xs font-black text-slate-400">BREAK DURATION (SECS)</label>
                            <input 
                                type="number" 
                                value={breakTime} 
                                onChange={(e) => setBreakTime(Number(e.target.value))}
                                className="w-full p-3 rounded-xl border border-slate-200 outline-none focus:border-orange-400 font-bold"
                            />
                        </div>

                        {/* Gap Option Toggle */}
                        <div className="flex items-center justify-between p-4 bg-white rounded-2xl border border-slate-100">
                            <div>
                                <h4 className="text-xs font-bold text-slate-800">Gap/Alert before break?</h4>
                                <p className="text-[10px] text-slate-400 italic">Phase change par confirm karega.</p>
                            </div>
                            <input 
                                type="checkbox" 
                                checked={useGap} 
                                onChange={() => setUseGap(!useGap)}
                                className="w-5 h-5 accent-emerald-500"
                            />
                        </div>
                    </div>

                </div>
            </div>
        </section>
    );
};

export default EyeTimer;
