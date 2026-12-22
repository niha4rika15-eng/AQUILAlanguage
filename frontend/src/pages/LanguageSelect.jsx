import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { fetchLanguages } from "../lib/api";
import { AquilaMascot } from "../components/AquilaMascot";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

export default function LanguageSelect({ progress, chooseLanguage }) {
    const [languages, setLanguages] = useState([]);
    const [loading, setLoading] = useState(true);
    const [selected, setSelected] = useState(progress.state.activeLanguage || null);
    const navigate = useNavigate();

    useEffect(() => {
        fetchLanguages()
            .then((data) => setLanguages(data))
            .catch(() => setLanguages([]))
            .finally(() => setLoading(false));
    }, []);

    const confirm = () => {
        if (!selected) return;
        chooseLanguage(selected);
        navigate("/dashboard");
    };

    return (
        <div data-testid="language-select-page" className="min-h-screen bg-background px-4 py-8">
            <div className="max-w-3xl mx-auto">
                <div className="flex items-center gap-4 mb-8">
                    <AquilaMascot size={80} mood="wave" />
                    <div>
                        <h1 className="text-3xl sm:text-4xl font-black text-navy-800">Pick your language</h1>
                        <p className="text-base font-bold text-navy-500">Which sounds do you want to master?</p>
                    </div>
                </div>

                {loading ? (
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                        {Array.from({ length: 6 }).map((_, i) => (
                            <div key={i} className="h-32 rounded-2xl bg-navy-100 border-4 border-navy-200 animate-pulse" />
                        ))}
                    </div>
                ) : (
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                        {languages.map((lang, idx) => {
                            const isSelected = selected === lang.code;
                            return (
                                <motion.button
                                    key={lang.code}
                                    data-testid={`lang-card-${lang.code}`}
                                    onClick={() => setSelected(lang.code)}
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: idx * 0.05 }}
                                    className={`chunky p-4 rounded-2xl text-left
                                        ${isSelected ? "bg-amber-500 text-white" : "bg-white text-navy-800"}`}
                                >
                                    <div className="text-5xl mb-2 leading-none">{lang.flag}</div>
                                    <div className="text-xl font-black">{lang.name}</div>
                                    <div className={`text-sm font-bold ${isSelected ? "text-amber-50" : "text-navy-500"}`}>
                                        {lang.greeting}
                                    </div>
                                </motion.button>
                            );
                        })}
                    </div>
                )}

                <button
                    data-testid="confirm-language-btn"
                    onClick={confirm}
                    disabled={!selected}
                    className="mt-8 chunky bg-emerald-500 text-white w-full py-4 rounded-2xl font-black uppercase tracking-widest text-lg flex items-center justify-center gap-3"
                >
                    Start Learning <ArrowRight className="w-6 h-6" strokeWidth={3} />
                </button>
            </div>
        </div>
    );
}
