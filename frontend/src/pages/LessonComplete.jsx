import React, { useEffect, useMemo } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { AquilaMascot } from "../components/AquilaMascot";
import { motion } from "framer-motion";
import { Zap, Flame, ArrowRight } from "lucide-react";
import confetti from "canvas-confetti";

function fireConfetti() {
    const duration = 2200;
    const end = Date.now() + duration;
    const colors = ["#F59E0B", "#38BDF8", "#10B981", "#EF4444", "#FDE68A"];
    (function frame() {
        confetti({
            particleCount: 4,
            angle: 60,
            spread: 55,
            origin: { x: 0, y: 0.7 },
            colors,
        });
        confetti({
            particleCount: 4,
            angle: 120,
            spread: 55,
            origin: { x: 1, y: 0.7 },
            colors,
        });
        if (Date.now() < end) requestAnimationFrame(frame);
    })();
    // Center burst
    confetti({
        particleCount: 120,
        spread: 100,
        origin: { y: 0.55 },
        colors,
    });
}

export default function LessonComplete({ progress }) {
    const { lang, unitId } = useParams();
    const navigate = useNavigate();

    const stats = useMemo(() => ({
        xp: progress.state.xp,
        streak: progress.state.streak,
    }), [progress]);

    useEffect(() => {
        // Fire confetti once on mount
        fireConfetti();
    }, []);

    return (
        <div data-testid="lesson-complete-page" className="min-h-screen bg-background flex flex-col items-center justify-center px-6 py-10 relative overflow-hidden">
            <motion.div
                initial={{ scale: 0.5, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ type: "spring", damping: 12, stiffness: 140 }}
            >
                <div className="aquila-bounce">
                    <AquilaMascot size={200} mood="wave" />
                </div>
            </motion.div>

            <h1 className="mt-6 text-4xl sm:text-5xl font-black text-navy-800 text-center">
                Lesson Complete!
            </h1>
            <p className="mt-2 text-lg font-bold text-navy-500 text-center max-w-md">
                Aquila is soaring. Keep the streak alive tomorrow!
            </p>

            <div className="mt-8 grid grid-cols-2 gap-4 max-w-md w-full">
                <div className="chunky bg-amber-500 text-white rounded-2xl p-4 text-center">
                    <Zap className="w-8 h-8 mx-auto" strokeWidth={3} />
                    <div className="text-3xl font-black mt-1">{stats.xp}</div>
                    <div className="text-xs font-black uppercase tracking-widest">Total XP</div>
                </div>
                <div className="chunky bg-orange-500 text-white rounded-2xl p-4 text-center">
                    <Flame className="w-8 h-8 mx-auto" strokeWidth={3} />
                    <div className="text-3xl font-black mt-1">{stats.streak}</div>
                    <div className="text-xs font-black uppercase tracking-widest">Day Streak</div>
                </div>
            </div>

            <div className="mt-8 flex flex-col sm:flex-row gap-3 max-w-md w-full">
                <button
                    data-testid="back-to-map-btn"
                    onClick={() => navigate("/dashboard")}
                    className="chunky bg-emerald-500 text-white rounded-2xl px-6 py-3 font-black uppercase tracking-widest flex-1 flex items-center justify-center gap-2"
                >
                    Back to Map <ArrowRight className="w-5 h-5" strokeWidth={3} />
                </button>
                <button
                    data-testid="practice-again-btn"
                    onClick={() => navigate(`/lesson/${lang}/${unitId}`)}
                    className="chunky bg-white text-navy-800 rounded-2xl px-6 py-3 font-black uppercase tracking-widest flex-1"
                >
                    Practice again
                </button>
            </div>
        </div>
    );
}
