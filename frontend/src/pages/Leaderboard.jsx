import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Sidebar, { TopBar } from "../components/Sidebar";
import { fetchLanguages } from "../lib/api";
import { AquilaMascot } from "../components/AquilaMascot";
import { Trophy, Crown } from "lucide-react";

// Simple mock leaderboard — the "You" row uses actual XP from progress.
const MOCK = [
    { name: "Skye Falcon", xp: 4820, flag: "🇮🇹" },
    { name: "Talon Ridge", xp: 3970, flag: "🇪🇸" },
    { name: "Feather Yuki", xp: 3510, flag: "🇯🇵" },
    { name: "Nimbus Chen", xp: 2880, flag: "🇨🇳" },
    { name: "Alba Blau", xp: 2210, flag: "🇩🇪" },
    { name: "Étoile Dupont", xp: 1780, flag: "🇫🇷" },
    { name: "Rani Deshmukh", xp: 1240, flag: "🇮🇳" },
];

export default function Leaderboard({ progress }) {
    const navigate = useNavigate();
    const [languages, setLanguages] = useState([]);
    useEffect(() => { fetchLanguages().then(setLanguages).catch(() => setLanguages([])); }, []);

    const rows = [...MOCK, { name: "You", xp: progress.state.xp, flag: "⭐", isYou: true }]
        .sort((a, b) => b.xp - a.xp);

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
            <main className="flex-1 min-w-0" data-testid="leaderboard-page">
                <TopBar
                    hearts={progress.state.hearts}
                    streak={progress.state.streak}
                    xp={progress.state.xp}
                    activeLanguage={progress.state.activeLanguage}
                    languages={languages}
                    onSwitchLanguage={() => navigate("/languages")}
                />

                <div className="max-w-2xl mx-auto px-4 py-8">
                    <div className="chunky bg-sky-500 text-white rounded-2xl p-5 flex items-center gap-4 mb-6">
                        <AquilaMascot size={72} mood="wave" />
                        <div>
                            <div className="text-xs font-black uppercase tracking-widest opacity-90">This Week</div>
                            <div className="text-2xl font-black">Golden Feather League</div>
                            <div className="text-sm font-bold opacity-90">Climb the ranks — every XP counts.</div>
                        </div>
                    </div>

                    <ul className="space-y-2">
                        {rows.map((r, i) => {
                            const isTop = i === 0;
                            return (
                                <li
                                    key={r.name + i}
                                    data-testid={`leaderboard-row-${i}`}
                                    className={`chunky rounded-2xl px-4 py-3 flex items-center gap-3
                                        ${r.isYou ? "bg-amber-500 text-white" : "bg-white text-navy-800"}`}
                                >
                                    <div className={`w-9 h-9 rounded-xl border-4 border-navy-800 flex items-center justify-center font-black
                                        ${isTop ? "bg-yellow-300 text-navy-800" : r.isYou ? "bg-white text-amber-600" : "bg-navy-100"}`}>
                                        {isTop ? <Crown className="w-5 h-5" strokeWidth={3} /> : i + 1}
                                    </div>
                                    <div className="text-2xl">{r.flag}</div>
                                    <div className="flex-1 font-black">{r.name}</div>
                                    <div className="flex items-center gap-1 font-black">
                                        <Trophy className="w-4 h-4" strokeWidth={3} /> {r.xp}
                                    </div>
                                </li>
                            );
                        })}
                    </ul>
                </div>
            </main>
        </div>
    );
}
