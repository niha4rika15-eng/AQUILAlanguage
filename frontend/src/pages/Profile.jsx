import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Sidebar, { TopBar } from "../components/Sidebar";
import { AquilaMascot } from "../components/AquilaMascot";
import { fetchLanguages } from "../lib/api";
import { Flame, Zap, Heart, RotateCcw, Globe, Gauge, Rewind, Lock } from "lucide-react";
import { resetProgress } from "../lib/progress";
import { BADGES } from "../lib/achievements";

export default function Profile({ progress }) {
    const navigate = useNavigate();
    const [languages, setLanguages] = useState([]);

    useEffect(() => {
        fetchLanguages().then(setLanguages).catch(() => setLanguages([]));
    }, []);

    const stats = [
        { icon: Flame, label: "Day Streak", value: progress.state.streak, color: "bg-orange-500" },
        { icon: Zap, label: "Total XP", value: progress.state.xp, color: "bg-amber-500" },
        { icon: Heart, label: "Hearts", value: `${progress.state.hearts}/5`, color: "bg-red-500" },
    ];

    const audioSpeed = progress.state.audioSpeed || "normal";
    const earnedIds = new Set(progress.badges.map((b) => b.id));

    return (
        <div className="min-h-screen bg-background flex">
            <Sidebar
                hearts={progress.state.hearts}
                streak={progress.state.streak}
                xp={progress.state.xp}
                activeLanguage={progress.state.activeLanguage}
                languages={languages}
                onSwitchLanguage={() => navigate("/languages")}
            />
            <main data-testid="profile-page" className="flex-1 min-w-0">
                <TopBar
                    hearts={progress.state.hearts}
                    streak={progress.state.streak}
                    xp={progress.state.xp}
                    activeLanguage={progress.state.activeLanguage}
                    languages={languages}
                    onSwitchLanguage={() => navigate("/languages")}
                />

                <div className="max-w-2xl mx-auto px-4 py-8">
                    <div className="chunky bg-white rounded-2xl p-6 flex items-center gap-4 mb-6">
                        <div className="w-20 h-20 rounded-2xl bg-amber-500 border-4 border-navy-800 flex items-center justify-center">
                            <AquilaMascot size={64} mood="happy" />
                        </div>
                        <div>
                            <div className="text-xs font-black uppercase tracking-widest text-navy-500">Learner</div>
                            <div className="text-2xl font-black text-navy-800">Aquila Cadet</div>
                            <div className="text-sm font-bold text-navy-500">
                                Learning {languages.find((l) => l.code === progress.state.activeLanguage)?.name || "…"}
                            </div>
                        </div>
                    </div>

                    <div className="grid grid-cols-3 gap-3 mb-6">
                        {stats.map((s) => (
                            <div key={s.label} className="chunky bg-white rounded-2xl p-4 text-center">
                                <div className={`w-10 h-10 rounded-xl ${s.color} border-4 border-navy-800 flex items-center justify-center mx-auto`}>
                                    <s.icon className="w-5 h-5 text-white" strokeWidth={3} />
                                </div>
                                <div className="mt-2 text-2xl font-black text-navy-800">{s.value}</div>
                                <div className="text-xs font-black uppercase tracking-widest text-navy-500">{s.label}</div>
                            </div>
                        ))}
                    </div>

                    {/* Achievements */}
                    <div className="chunky bg-white rounded-2xl p-5 mb-6" data-testid="achievements-section">
                        <div className="flex items-center justify-between mb-4">
                            <h2 className="text-xl font-black text-navy-800">Achievements</h2>
                            <span data-testid="badge-count" className="text-sm font-black text-navy-500">
                                {earnedIds.size} / {BADGES.length}
                            </span>
                        </div>
                        <div className="grid grid-cols-3 sm:grid-cols-4 gap-3">
                            {BADGES.map((b) => {
                                const earned = earnedIds.has(b.id);
                                const Icon = b.icon;
                                return (
                                    <div
                                        key={b.id}
                                        data-testid={`badge-${b.id}${earned ? "-earned" : "-locked"}`}
                                        title={`${b.title} — ${b.description}`}
                                        className={`chunky rounded-2xl p-3 text-center ${earned ? b.color : "bg-navy-100"} ${earned ? "text-white" : "text-navy-400"}`}
                                    >
                                        <div className="w-10 h-10 mx-auto rounded-xl bg-white/25 border-4 border-navy-800 flex items-center justify-center">
                                            {earned ? <Icon className="w-5 h-5" strokeWidth={3} /> : <Lock className="w-5 h-5" strokeWidth={3} />}
                                        </div>
                                        <div className="mt-2 text-xs font-black uppercase tracking-wide leading-tight">{b.title}</div>
                                    </div>
                                );
                            })}
                        </div>
                    </div>

                    {/* Audio speed */}
                    <div className="chunky bg-white rounded-2xl p-4 mb-3 flex items-center gap-3" data-testid="audio-speed-section">
                        <div className="w-10 h-10 rounded-xl bg-sky-500 border-4 border-navy-800 flex items-center justify-center">
                            {audioSpeed === "slow" ? <Rewind className="w-5 h-5 text-white" strokeWidth={3} /> : <Gauge className="w-5 h-5 text-white" strokeWidth={3} />}
                        </div>
                        <div className="flex-1">
                            <div className="text-xs font-black uppercase tracking-widest text-navy-500">Audio Speed</div>
                            <div className="font-black text-navy-800">{audioSpeed === "slow" ? "Slow (0.55x)" : "Normal (0.9x)"}</div>
                        </div>
                        <div className="flex gap-2">
                            <button
                                data-testid="speed-normal-btn"
                                onClick={() => progress.setAudioSpeed("normal")}
                                className={`chunky rounded-xl px-3 py-2 font-black text-xs uppercase ${audioSpeed === "normal" ? "bg-amber-500 text-white" : "bg-white text-navy-800"}`}
                            >
                                Normal
                            </button>
                            <button
                                data-testid="speed-slow-btn"
                                onClick={() => progress.setAudioSpeed("slow")}
                                className={`chunky rounded-xl px-3 py-2 font-black text-xs uppercase ${audioSpeed === "slow" ? "bg-amber-500 text-white" : "bg-white text-navy-800"}`}
                            >
                                Slow
                            </button>
                        </div>
                    </div>

                    <button
                        data-testid="change-language-btn"
                        onClick={() => navigate("/languages")}
                        className="chunky bg-sky-500 text-white rounded-2xl w-full py-3 font-black uppercase tracking-widest flex items-center justify-center gap-3 mb-3"
                    >
                        <Globe className="w-5 h-5" strokeWidth={3} /> Change Language
                    </button>

                    <button
                        data-testid="reset-progress-btn"
                        onClick={() => {
                            if (window.confirm("Reset all progress? This cannot be undone.")) {
                                resetProgress();
                                window.location.href = "/";
                            }
                        }}
                        className="chunky bg-white text-red-600 rounded-2xl w-full py-3 font-black uppercase tracking-widest flex items-center justify-center gap-3"
                    >
                        <RotateCcw className="w-5 h-5" strokeWidth={3} /> Reset Progress
                    </button>
                </div>
            </main>
        </div>
    );
}
