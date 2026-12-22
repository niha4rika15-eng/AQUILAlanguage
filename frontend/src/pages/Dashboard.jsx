import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { fetchCurriculum, fetchLanguages } from "../lib/api";
import Sidebar, { TopBar } from "../components/Sidebar";
import SkillPath from "../components/SkillPath";
import { AquilaMascot } from "../components/AquilaMascot";
import { getUnitProgress } from "../lib/progress";
import { motion } from "framer-motion";

export default function Dashboard({ progress, chooseLanguage }) {
    const navigate = useNavigate();
    const [languages, setLanguages] = useState([]);
    const [units, setUnits] = useState([]);
    const [loading, setLoading] = useState(true);
    const activeLang = progress.state.activeLanguage;

    useEffect(() => {
        if (!activeLang) {
            navigate("/languages");
            return;
        }
        setLoading(true);
        Promise.all([fetchLanguages(), fetchCurriculum(activeLang)])
            .then(([langs, curr]) => {
                setLanguages(langs);
                setUnits(curr);
            })
            .catch(() => {})
            .finally(() => setLoading(false));
    }, [activeLang, navigate]);

    const currentLangMeta = languages.find((l) => l.code === activeLang);

    const progressByUnit = {};
    units.forEach((u) => {
        progressByUnit[u.id] = getUnitProgress(progress.state, activeLang, u.id);
    });

    const startUnit = (unit, idx) => {
        navigate(`/lesson/${activeLang}/${unit.id}`);
    };

    return (
        <div className="min-h-screen bg-background flex">
            <Sidebar
                hearts={progress.state.hearts}
                streak={progress.state.streak}
                xp={progress.state.xp}
                activeLanguage={activeLang}
                languages={languages}
                onSwitchLanguage={() => navigate("/languages")}
            />

            <main data-testid="dashboard-main" className="flex-1 min-w-0">
                <TopBar
                    hearts={progress.state.hearts}
                    streak={progress.state.streak}
                    xp={progress.state.xp}
                    activeLanguage={activeLang}
                    languages={languages}
                    onSwitchLanguage={() => navigate("/languages")}
                />

                <div className="max-w-2xl mx-auto px-4 sm:px-6 py-6">
                    {/* Section header */}
                    <motion.div
                        initial={{ y: -20, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        className="chunky bg-amber-500 text-white rounded-2xl p-5 flex items-center gap-4 mb-8"
                    >
                        <AquilaMascot size={72} mood="happy" />
                        <div className="flex-1">
                            <div className="text-xs font-black uppercase tracking-widest opacity-90">Section 1</div>
                            <div className="text-2xl font-black leading-tight">
                                {currentLangMeta ? `${currentLangMeta.name} Basics` : "Loading..."}
                            </div>
                            <div className="text-sm font-bold opacity-90">
                                Listen. Speak. Repeat. No typing allowed.
                            </div>
                        </div>
                    </motion.div>

                    {loading ? (
                        <div className="flex flex-col items-center gap-8 py-8">
                            {Array.from({ length: 5 }).map((_, i) => (
                                <div key={i} className="w-24 h-24 rounded-full bg-navy-100 border-4 border-navy-200 animate-pulse" />
                            ))}
                        </div>
                    ) : (
                        <SkillPath
                            units={units}
                            progressByUnit={progressByUnit}
                            onStartUnit={startUnit}
                        />
                    )}
                </div>
            </main>
        </div>
    );
}
