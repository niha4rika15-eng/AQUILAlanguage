import { Zap, Flame, Trophy, Star, Award, Sparkles, Mic, Volume2, Crown, Rocket, Bird } from "lucide-react";

/**
 * Aquila achievement definitions.
 * Each badge has a stable `id`, display metadata, and an `unlocked(state)` predicate
 * that returns true when the badge should be granted.
 */
export const BADGES = [
    {
        id: "first-steps",
        title: "First Steps",
        description: "Answer your first exercise correctly.",
        icon: Sparkles,
        color: "bg-amber-500",
        unlocked: (s) => s.xp >= 10,
    },
    {
        id: "xp-100",
        title: "XP Cadet",
        description: "Earn 100 XP.",
        icon: Zap,
        color: "bg-yellow-500",
        unlocked: (s) => s.xp >= 100,
    },
    {
        id: "xp-500",
        title: "XP Ace",
        description: "Earn 500 XP.",
        icon: Rocket,
        color: "bg-orange-500",
        unlocked: (s) => s.xp >= 500,
    },
    {
        id: "xp-1000",
        title: "Golden Feather",
        description: "Earn 1,000 XP.",
        icon: Crown,
        color: "bg-amber-600",
        unlocked: (s) => s.xp >= 1000,
    },
    {
        id: "streak-3",
        title: "3-Day Blaze",
        description: "Maintain a 3-day streak.",
        icon: Flame,
        color: "bg-orange-500",
        unlocked: (s) => s.streak >= 3,
    },
    {
        id: "streak-7",
        title: "Weeklong Flame",
        description: "Maintain a 7-day streak.",
        icon: Flame,
        color: "bg-red-500",
        unlocked: (s) => s.streak >= 7,
    },
    {
        id: "first-unit",
        title: "First Unit Cleared",
        description: "Complete any full unit.",
        icon: Trophy,
        color: "bg-emerald-500",
        unlocked: (s) => Object.values(s.completed || {}).some(
            (units) => Object.values(units || {}).some((n) => n >= 6),
        ),
    },
    {
        id: "polyglot-2",
        title: "Bilingual Beak",
        description: "Practice in 2 different languages.",
        icon: Bird,
        color: "bg-sky-500",
        unlocked: (s) => Object.keys(s.completed || {}).length >= 2,
    },
    {
        id: "polyglot-3",
        title: "Polyglot Wings",
        description: "Practice in 3 different languages.",
        icon: Award,
        color: "bg-fuchsia-500",
        unlocked: (s) => Object.keys(s.completed || {}).length >= 3,
    },
    {
        id: "no-heartbreak",
        title: "Flawless Feather",
        description: "Keep all 5 hearts full while earning 50 XP.",
        icon: Star,
        color: "bg-emerald-600",
        unlocked: (s) => s.xp >= 50 && s.hearts === 5,
    },
];

export function getEarnedBadges(state) {
    return BADGES.filter((b) => b.unlocked(state));
}

export function getNewlyEarnedBadges(prevState, nextState) {
    const prev = new Set(getEarnedBadges(prevState).map((b) => b.id));
    return getEarnedBadges(nextState).filter((b) => !prev.has(b.id));
}
