import React from "react";
import { Flame, Zap, Heart, Bird, Trophy, Home, User } from "lucide-react";
import { AquilaMascot } from "./AquilaMascot";
import { Link, useLocation } from "react-router-dom";

const StatPill = ({ icon: Icon, value, color, testId, label }) => (
    <div
        data-testid={testId}
        className="flex items-center gap-2 bg-white border-4 border-navy-800 rounded-2xl px-3 py-2 shadow-[0_4px_0_0_#1e293b]"
        aria-label={label}
    >
        <Icon className={`w-5 h-5 ${color}`} strokeWidth={3} />
        <span className="font-black text-navy-800 tabular-nums">{value}</span>
    </div>
);

const HeartRow = ({ hearts, compact = false }) => (
    <div className="flex items-center gap-1" data-testid="hearts-container">
        {compact ? (
            <>
                <Heart className="w-5 h-5 text-red-500 fill-red-500" strokeWidth={3} />
                <span className="font-black text-navy-800 tabular-nums text-sm">{hearts}</span>
            </>
        ) : (
            [0, 1, 2, 3, 4].map((i) => (
                <Heart
                    key={i}
                    data-testid={`heart-${i}`}
                    className={`w-6 h-6 ${i < hearts ? "text-red-500 fill-red-500" : "text-navy-200"}`}
                    strokeWidth={3}
                />
            ))
        )}
    </div>
);

export const TopBar = ({ hearts, streak, xp, activeLanguage, languages, onSwitchLanguage }) => {
    const activeLang = languages.find((l) => l.code === activeLanguage);
    return (
        <div className="lg:hidden sticky top-0 z-40 bg-white/95 backdrop-blur border-b-4 border-navy-800 px-3 py-2">
            <div className="flex items-center justify-between gap-2">
                <button
                    data-testid="switch-language-btn-mobile"
                    onClick={onSwitchLanguage}
                    className="flex items-center gap-1.5 chunky bg-white rounded-xl px-2 py-1.5"
                >
                    <span className="text-xl leading-none">{activeLang?.flag || "🌐"}</span>
                    <span className="font-black text-navy-800 text-xs hidden xs:inline">{activeLang?.name || "Pick"}</span>
                </button>
                <div className="flex items-center gap-1.5">
                    <div data-testid="streak-mobile" className="flex items-center gap-1 chunky bg-white rounded-xl px-2 py-1.5">
                        <Flame className="w-4 h-4 text-orange-500" strokeWidth={3} />
                        <span className="font-black text-navy-800 text-sm tabular-nums">{streak}</span>
                    </div>
                    <div data-testid="xp-mobile" className="flex items-center gap-1 chunky bg-white rounded-xl px-2 py-1.5">
                        <Zap className="w-4 h-4 text-amber-500" strokeWidth={3} />
                        <span className="font-black text-navy-800 text-sm tabular-nums">{xp}</span>
                    </div>
                    <div className="chunky bg-white rounded-xl px-2 py-1.5">
                        <HeartRow hearts={hearts} compact />
                    </div>
                </div>
            </div>
        </div>
    );
};

const NavLink = ({ to, icon: Icon, label, testId, active }) => (
    <Link
        to={to}
        data-testid={testId}
        className={`flex items-center gap-3 px-4 py-3 rounded-2xl border-4 border-navy-800 font-black uppercase tracking-wider text-sm transition
            ${active ? "bg-amber-500 text-white shadow-[0_4px_0_0_#1e293b]" : "bg-white text-navy-800 hover:bg-amber-50"}`}
    >
        <Icon className="w-5 h-5" strokeWidth={3} />
        {label}
    </Link>
);

export const Sidebar = ({ hearts, streak, xp, activeLanguage, languages, onSwitchLanguage }) => {
    const location = useLocation();
    const activeLang = languages.find((l) => l.code === activeLanguage);

    return (
        <aside
            data-testid="app-sidebar"
            className="hidden lg:flex flex-col gap-5 sticky top-0 h-screen w-[300px] p-6 border-r-4 border-navy-800 bg-white"
        >
            {/* Brand */}
            <Link to="/dashboard" className="flex items-center gap-3">
                <div className="w-14 h-14 rounded-2xl bg-amber-500 border-4 border-navy-800 flex items-center justify-center shadow-[0_4px_0_0_#1e293b]">
                    <AquilaMascot size={44} />
                </div>
                <div>
                    <div className="text-2xl font-black text-navy-800 leading-none">Aquila</div>
                    <div className="text-xs font-bold uppercase tracking-widest text-navy-500">Soar & Speak</div>
                </div>
            </Link>

            {/* Language switcher */}
            <button
                data-testid="switch-language-btn"
                onClick={onSwitchLanguage}
                className="chunky bg-white rounded-2xl px-4 py-3 flex items-center gap-3 text-left"
            >
                <span className="text-3xl">{activeLang?.flag || "🌐"}</span>
                <div className="flex-1">
                    <div className="text-xs font-bold uppercase tracking-widest text-navy-500">Learning</div>
                    <div className="font-black text-navy-800">{activeLang?.name || "Pick a language"}</div>
                </div>
                <Bird className="w-5 h-5 text-amber-500" strokeWidth={3} />
            </button>

            {/* Stats */}
            <div className="space-y-3">
                <div className="chunky bg-orange-50 rounded-2xl px-4 py-3 flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-orange-500 border-4 border-navy-800 flex items-center justify-center">
                        <Flame className="w-5 h-5 text-white" strokeWidth={3} />
                    </div>
                    <div>
                        <div className="text-xs font-bold uppercase tracking-widest text-navy-500">Day streak</div>
                        <div data-testid="streak-count" className="text-2xl font-black text-navy-800">{streak}</div>
                    </div>
                </div>

                <div className="chunky bg-amber-50 rounded-2xl px-4 py-3 flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-amber-500 border-4 border-navy-800 flex items-center justify-center">
                        <Zap className="w-5 h-5 text-white" strokeWidth={3} />
                    </div>
                    <div>
                        <div className="text-xs font-bold uppercase tracking-widest text-navy-500">Total XP</div>
                        <div data-testid="xp-count" className="text-2xl font-black text-navy-800">{xp}</div>
                    </div>
                </div>

                <div className="chunky bg-red-50 rounded-2xl px-4 py-3 flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-red-500 border-4 border-navy-800 flex items-center justify-center">
                        <Heart className="w-5 h-5 text-white fill-white" strokeWidth={3} />
                    </div>
                    <div className="flex-1">
                        <div className="text-xs font-bold uppercase tracking-widest text-navy-500">Hearts</div>
                        <HeartRow hearts={hearts} />
                    </div>
                </div>
            </div>

            {/* Nav */}
            <nav className="space-y-2 mt-2">
                <NavLink to="/dashboard" icon={Home} label="Learn" testId="nav-learn" active={location.pathname === "/dashboard"} />
                <NavLink to="/profile" icon={User} label="Profile" testId="nav-profile" active={location.pathname === "/profile"} />
                <NavLink to="/leaderboard" icon={Trophy} label="Leaderboard" testId="nav-leaderboard" active={location.pathname === "/leaderboard"} />
            </nav>

            <div className="mt-auto text-xs font-bold text-navy-400 text-center">
                Built for ears & voice — never keys.
            </div>
        </aside>
    );
};

export default Sidebar;
