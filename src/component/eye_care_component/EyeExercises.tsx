import React, { useState, useEffect, useRef } from 'react';
import { Clock, Play, Pause, RotateCcw, Bell, BellOff, X, Sparkles, Monitor, Eye } from 'lucide-react';

const EyeTimer: React.FC = () => {
    const [showTimer, setShowTimer] = useState(false);

    // Durations
    const [workMin, setWorkMin] = useState(20);
    const [workSec, setWorkSec] = useState(0);
    const [breakMin, setBreakMin] = useState(0);
    const [breakSec, setBreakSec] = useState(20);

    // Timer state
    const [timeLeft, setTimeLeft] = useState(20 * 60);
    const [isActive, setIsActive] = useState(false);
    const [phase, setPhase] = useState<'work' | 'break'>('work');
    const [isMuted, setIsMuted] = useState(false);
    const [showPhasePopup, setShowPhasePopup] = useState(false);
    const [sessions, setSessions] = useState(0);

    const audioRef = useRef<HTMLAudioElement | null>(null);
    const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);
    const endTimeRef = useRef<number>(0);

    // Load saved settings
    useEffect(() => {
        const saved = localStorage.getItem("eyeTimer");
        if (saved) {
            const data = JSON.parse(saved);
            setWorkMin(data.workMin);
            setWorkSec(data.workSec);
            setBreakMin(data.breakMin);
            setBreakSec(data.breakSec);
        }
    }, []);

    // Save settings
    useEffect(() => {
        localStorage.setItem("eyeTimer", JSON.stringify({
            workMin, workSec, breakMin, breakSec
        }));
    }, [workMin, workSec, breakMin, breakSec]);

    // Init audio
    useEffect(() => {
      audioRef.current = new Audio('/mixkit-bell-notification-933.wav');
        audioRef.current.loop = false;
    }, []);

    // Sync time when paused
    useEffect(() => {
        if (!isActive) {
            const duration =
                phase === 'work'
                    ? workMin * 60 + workSec
                    : breakMin * 60 + breakSec;

            setTimeLeft(duration);
        }
    }, [workMin, workSec, breakMin, breakSec, phase, isActive]);

    // Stable timer
    useEffect(() => {
        if (isActive) {
            endTimeRef.current = Date.now() + timeLeft * 1000;

            intervalRef.current = setInterval(() => {
                const remaining = Math.max(0, Math.round((endTimeRef.current - Date.now()) / 1000));
                setTimeLeft(remaining);

                if (remaining === 0) {
                    clearInterval(intervalRef.current!);
                    handlePhaseEnd();
                }
            }, 1000);
        }

        return () => clearInterval(intervalRef.current!);
    }, [isActive]);

    const triggerAlarm = () => {
        if (isMuted || !audioRef.current) return;

        audioRef.current.currentTime = 0;
        audioRef.current.play().catch(() => {});

        navigator.vibrate?.(200);

        setTimeout(() => {
            audioRef.current?.pause();
        }, 5000);
    };

    const handlePhaseEnd = () => {
        setIsActive(false);
        triggerAlarm();

        if (phase === 'work') {
            setSessions(s => s + 1);
        }

        setShowPhasePopup(true);

        if (Notification.permission === "granted") {
            new Notification(
                phase === 'work' ? "Break Time!" : "Work Time!",
                {
                    body: phase === 'work'
                        ? "Look 20 feet away 👀"
                        : "Focus again 💻"
                }
            );
        }
    };

    const handleReset = () => {
        setIsActive(false);
        const duration =
            phase === 'work'
                ? workMin * 60 + workSec
                : breakMin * 60 + breakSec;

        setTimeLeft(duration);
    };

    const formatTime = (s: number) => {
        const m = Math.floor(s / 60);
        const sec = s % 60;
        return `${m.toString().padStart(2, '0')}:${sec.toString().padStart(2, '0')}`;
    };

    const totalTime =
        phase === 'work'
            ? workMin * 60 + workSec
            : breakMin * 60 + breakSec;

    const progress = (timeLeft / totalTime) * 100;

    const requestPermission = async () => {
        if ("Notification" in window) await Notification.requestPermission();
        setShowTimer(true);
    };

    return (
        <section className="py-20 bg-slate-50">
            <div className="max-w-6xl mx-auto px-6">

                {/* Main Card */}
                <div className="bg-white rounded-[3rem] p-10 shadow-xl flex justify-between items-center">
                    <div>
                        <h2 className="text-3xl font-black mb-2">Eye Care Timer</h2>
                        <p className="text-slate-500">Follow 20-20-20 rule</p>
                        <button
                            onClick={requestPermission}
                            className="mt-4 bg-black text-white px-6 py-3 rounded-xl flex gap-2 items-center"
                        >
                            <Clock size={18}/> Start
                        </button>
                    </div>

                    <Eye size={80} className="text-emerald-500 animate-pulse" />
                </div>

                {/* Modal */}
                {showTimer && (
                    <div className="fixed inset-0 flex items-center justify-center bg-black/40 backdrop-blur">
                        <div className="bg-white p-8 rounded-3xl w-full max-w-md relative">

                            <button
                                onClick={() => { setShowTimer(false); setIsActive(false); }}
                                className="absolute right-5 top-5"
                            >
                                <X />
                            </button>

                            <h3 className="text-xl font-bold text-center mb-4">
                                {phase === 'work' ? 'Work' : 'Break'}
                            </h3>

                            {/* Progress Circle */}
                            <div className="flex justify-center mb-6">
                                <div
                                    className="w-52 h-52 rounded-full flex items-center justify-center"
                                    style={{
                                        background: `conic-gradient(${phase === 'work' ? '#10b981' : '#f97316'} ${progress}%, #e5e7eb ${progress}%)`
                                    }}
                                >
                                    <div className="bg-white w-40 h-40 rounded-full flex flex-col items-center justify-center">
                                        <span className="text-3xl font-bold">{formatTime(timeLeft)}</span>
                                        <span className="text-xs text-gray-400">Sessions: {sessions}</span>
                                    </div>
                                </div>
                            </div>

                            {/* Controls */}
                            <div className="flex justify-center gap-4 mb-6">
                                <button onClick={() => setIsMuted(!isMuted)}>
                                    {isMuted ? <BellOff /> : <Bell />}
                                </button>

                                <button
                                    onClick={() => setIsActive(!isActive)}
                                    className="bg-black text-white px-6 py-2 rounded-xl"
                                >
                                    {isActive ? <Pause /> : <Play />}
                                </button>

                                <button onClick={handleReset}>
                                    <RotateCcw />
                                </button>
                            </div>

                            {/* Settings */}
                            <div className="space-y-4 text-sm">
                                <div>
                                    <p>Work</p>
                                    <input disabled={isActive} type="number" value={workMin} onChange={e => setWorkMin(+e.target.value)} />
                                    <input disabled={isActive} type="number" value={workSec} onChange={e => setWorkSec(+e.target.value)} />
                                </div>

                                <div>
                                    <p>Break</p>
                                    <input disabled={isActive} type="number" value={breakMin} onChange={e => setBreakMin(+e.target.value)} />
                                    <input disabled={isActive} type="number" value={breakSec} onChange={e => setBreakSec(+e.target.value)} />
                                </div>
                            </div>

                            {/* Phase Popup */}
                            {showPhasePopup && (
                                <div className="absolute inset-0 flex items-center justify-center bg-black/50 rounded-3xl">
                                    <div className="bg-white p-6 rounded-xl text-center">
                                        <p className="mb-4 font-bold">
                                            {phase === 'work' ? 'Start Break?' : 'Back to Work?'}
                                        </p>
                                        <button
                                            onClick={() => {
                                                setPhase(phase === 'work' ? 'break' : 'work');
                                                setShowPhasePopup(false);
                                                setIsActive(true);
                                            }}
                                            className="bg-green-500 text-white px-4 py-2 rounded"
                                        >
                                            Continue
                                        </button>
                                    </div>
                                </div>
                            )}

                        </div>
                    </div>
                )}
            </div>
        </section>
    );
};

export default EyeTimer;