import { useState, useEffect, useCallback, useRef } from "react";
import { toast } from "sonner";
import {
    loadProgress, saveProgress, regenHearts, loseHeart, bumpStreak,
    addXP, setActiveLanguage, setUnitProgress,
} from "../lib/progress";
import { getEarnedBadges, BADGES } from "../lib/achievements";

export function useProgress() {
    const [state, setState] = useState(() => regenHearts(loadProgress()));
    const notifiedBadgesRef = useRef(new Set(state.unlockedBadges || []));

    useEffect(() => {
        saveProgress(state);
    }, [state]);

    // Periodic heart regen check every minute
    useEffect(() => {
        const t = setInterval(() => {
            setState((s) => {
                const updated = regenHearts(s);
                return updated === s ? s : updated;
            });
        }, 60_000);
        return () => clearInterval(t);
    }, []);

    // Notify on newly earned badges
    useEffect(() => {
        const earned = getEarnedBadges(state);
        const known = notifiedBadgesRef.current;
        const fresh = earned.filter((b) => !known.has(b.id));
        if (fresh.length > 0) {
            fresh.forEach((b) => {
                toast.success(`🏆 ${b.title}`, {
                    description: b.description,
                    duration: 4500,
                });
                known.add(b.id);
            });
            // persist unlocked badge ids so we don't re-notify after reload
            setState((s) => ({ ...s, unlockedBadges: [...known] }));
        }
    }, [state.xp, state.streak, state.hearts, state.completed]);

    const chooseLanguage = useCallback((code) => {
        setState((s) => setActiveLanguage(s, code));
    }, []);

    const recordCorrect = useCallback((lang, unitId, exerciseIdx, xpPerExercise = 10) => {
        setState((s) => {
            let next = bumpStreak(s);
            next = addXP(next, xpPerExercise);
            next = setUnitProgress(next, lang, unitId, exerciseIdx + 1);
            return next;
        });
    }, []);

    const recordWrong = useCallback(() => {
        setState((s) => loseHeart(s));
    }, []);

    const refillHearts = useCallback(() => {
        setState((s) => ({ ...s, hearts: 5, lastHeartLostAt: null }));
    }, []);

    const setAudioSpeed = useCallback((speed) => {
        setState((s) => ({ ...s, audioSpeed: speed }));
    }, []);

    return {
        state,
        setState,
        chooseLanguage,
        recordCorrect,
        recordWrong,
        refillHearts,
        setAudioSpeed,
        badges: getEarnedBadges(state),
        allBadges: BADGES,
    };
}
