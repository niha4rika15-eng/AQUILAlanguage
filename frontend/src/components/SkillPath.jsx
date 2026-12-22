import React from "react";
import { Sparkles, Hand, Utensils, Plane, Users, Star, Lock, Check, Hash, Palette } from "lucide-react";
import { motion } from "framer-motion";

const ICONS = {
    sparkles: Sparkles,
    hand: Hand,
    utensils: Utensils,
    plane: Plane,
    users: Users,
    hash: Hash,
    palette: Palette,
};

const NODE_COLORS = [
    { bg: "bg-amber-500", ring: "ring-amber-300" },
    { bg: "bg-sky-500", ring: "ring-sky-300" },
    { bg: "bg-emerald-500", ring: "ring-emerald-300" },
    { bg: "bg-fuchsia-500", ring: "ring-fuchsia-300" },
    { bg: "bg-rose-500", ring: "ring-rose-300" },
    { bg: "bg-indigo-500", ring: "ring-indigo-300" },
    { bg: "bg-teal-500", ring: "ring-teal-300" },
];

// Sine-wave-like horizontal offsets to make the path meander
const OFFSETS = ["ml-0", "ml-24", "ml-16", "-ml-16", "-ml-24", "ml-20", "-ml-20"];

export const SkillNode = ({ unit, index, completedCount, isUnlocked, isActive, onClick }) => {
    const Icon = ICONS[unit.icon] || Sparkles;
    const color = NODE_COLORS[index % NODE_COLORS.length];
    const offset = OFFSETS[index % OFFSETS.length];
    const total = unit.exercises.length;
    const isCompleted = completedCount >= total;
    const progressPct = Math.min(100, Math.round((completedCount / total) * 100));

    return (
        <div className={`flex flex-col items-center relative ${offset}`}>
            {/* Ring showing progress */}
            <div className="relative">
                {isActive && !isCompleted && (
                    <motion.div
                        className={`absolute inset-0 rounded-full ${color.ring} ring-8 opacity-40`}
                        animate={{ scale: [1, 1.2, 1] }}
                        transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                    />
                )}
                <button
                    data-testid={`skill-node-${index}`}
                    onClick={() => isUnlocked && onClick(unit, index)}
                    disabled={!isUnlocked}
                    className={`chunky wobble-on-hover relative w-24 h-24 rounded-full border-4 border-navy-800
                        ${isUnlocked ? color.bg : "bg-navy-200"} 
                        flex items-center justify-center text-white
                        ${!isUnlocked ? "cursor-not-allowed" : ""}`}
                    aria-label={`Unit ${unit.title}`}
                >
                    {isCompleted ? (
                        <Check className="w-10 h-10" strokeWidth={4} />
                    ) : !isUnlocked ? (
                        <Lock className="w-8 h-8 text-navy-500" strokeWidth={3} />
                    ) : (
                        <Icon className="w-10 h-10" strokeWidth={3} />
                    )}

                    {isCompleted && (
                        <div className="absolute -top-2 -right-2 w-9 h-9 rounded-full bg-amber-400 border-4 border-navy-800 flex items-center justify-center">
                            <Star className="w-4 h-4 text-white fill-white" strokeWidth={3} />
                        </div>
                    )}
                </button>
            </div>

            {/* Label */}
            <div className="mt-3 text-center">
                <div className="font-black text-navy-800 text-sm uppercase tracking-wide">{unit.title}</div>
                <div className="text-xs font-bold text-navy-500">
                    {completedCount}/{total} · {progressPct}%
                </div>
            </div>
        </div>
    );
};

export const SkillPath = ({ units, progressByUnit, onStartUnit }) => {
    // Determine first non-completed unit as "active"
    const activeIdx = units.findIndex((u) => (progressByUnit[u.id] || 0) < u.exercises.length);

    return (
        <div className="relative flex flex-col items-center gap-10 py-8">
            {/* Vertical dashed connector behind nodes */}
            <div
                className="absolute top-6 bottom-6 left-1/2 -translate-x-1/2 w-1 path-connector"
                aria-hidden="true"
            />

            {units.map((unit, idx) => {
                const completed = progressByUnit[unit.id] || 0;
                const prevCompleted = idx === 0 || (progressByUnit[units[idx - 1].id] || 0) >= units[idx - 1].exercises.length;
                const isUnlocked = prevCompleted;
                return (
                    <SkillNode
                        key={unit.id}
                        unit={unit}
                        index={idx}
                        completedCount={completed}
                        isUnlocked={isUnlocked}
                        isActive={idx === (activeIdx === -1 ? units.length - 1 : activeIdx)}
                        onClick={onStartUnit}
                    />
                );
            })}
        </div>
    );
};

export default SkillPath;
