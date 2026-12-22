import React from "react";

/**
 * Stylized flat-vector Aquila eagle mascot.
 * mood: "happy" | "sad" | "listen" | "wave"
 */
export const AquilaMascot = ({ size = 140, mood = "happy", className = "" }) => {
    const isHappy = mood === "happy" || mood === "wave" || mood === "listen";
    const beakColor = "#F59E0B";
    const bodyDark = "#78350F";      // deep amber-brown feathers
    const bodyMain = "#F59E0B";      // golden amber
    const bodyLight = "#FDE68A";     // pale amber for chest
    const white = "#FFFFFF";
    const navy = "#1E293B";

    return (
        <svg
            viewBox="0 0 200 200"
            width={size}
            height={size}
            className={className}
            aria-label="Aquila the eagle mascot"
            role="img"
        >
            {/* Body */}
            <ellipse cx="100" cy="125" rx="60" ry="52" fill={bodyMain} stroke={navy} strokeWidth="5" />
            {/* Wings */}
            <path d="M45 120 Q20 100 30 150 Q40 165 65 155 Z" fill={bodyDark} stroke={navy} strokeWidth="5" strokeLinejoin="round" />
            <path d="M155 120 Q180 100 170 150 Q160 165 135 155 Z" fill={bodyDark} stroke={navy} strokeWidth="5" strokeLinejoin="round" />
            {/* Chest patch */}
            <ellipse cx="100" cy="140" rx="30" ry="26" fill={bodyLight} stroke={navy} strokeWidth="3" />

            {/* Head */}
            <circle cx="100" cy="72" r="46" fill={white} stroke={navy} strokeWidth="5" />
            {/* Head cap (feathers) */}
            <path d="M60 65 Q60 30 100 28 Q140 30 140 65 Q120 55 100 55 Q80 55 60 65 Z" fill={bodyDark} stroke={navy} strokeWidth="5" strokeLinejoin="round" />
            {/* Fluff spikes on top */}
            <path d="M78 34 L82 22 L88 32 Z" fill={bodyDark} stroke={navy} strokeWidth="3" strokeLinejoin="round" />
            <path d="M100 28 L100 14 L110 26 Z" fill={bodyDark} stroke={navy} strokeWidth="3" strokeLinejoin="round" />
            <path d="M118 32 L124 22 L128 34 Z" fill={bodyDark} stroke={navy} strokeWidth="3" strokeLinejoin="round" />

            {/* Eyes */}
            {isHappy ? (
                <>
                    <path d="M78 68 Q84 62 90 68" fill="none" stroke={navy} strokeWidth="5" strokeLinecap="round" />
                    <path d="M110 68 Q116 62 122 68" fill="none" stroke={navy} strokeWidth="5" strokeLinecap="round" />
                </>
            ) : (
                <>
                    <circle cx="84" cy="72" r="5.5" fill={navy} />
                    <circle cx="116" cy="72" r="5.5" fill={navy} />
                    {mood === "sad" && (
                        <>
                            <path d="M78 82 Q84 88 90 82" fill="none" stroke={navy} strokeWidth="3" strokeLinecap="round" />
                            <path d="M110 82 Q116 88 122 82" fill="none" stroke={navy} strokeWidth="3" strokeLinecap="round" />
                        </>
                    )}
                </>
            )}

            {/* Beak */}
            <path d="M92 82 L100 100 L108 82 Q100 78 92 82 Z" fill={beakColor} stroke={navy} strokeWidth="4" strokeLinejoin="round" />
            <line x1="92" y1="90" x2="108" y2="90" stroke={navy} strokeWidth="2" />

            {/* Cheek blush */}
            <circle cx="72" cy="88" r="6" fill="#FCA5A5" opacity="0.7" />
            <circle cx="128" cy="88" r="6" fill="#FCA5A5" opacity="0.7" />

            {/* Feet */}
            <path d="M85 175 L80 185 M85 175 L90 185 M85 175 L85 188" stroke={beakColor} strokeWidth="4" strokeLinecap="round" />
            <path d="M115 175 L110 185 M115 175 L120 185 M115 175 L115 188" stroke={beakColor} strokeWidth="4" strokeLinecap="round" />

            {/* Waving wing tip if mood is wave */}
            {mood === "wave" && (
                <path d="M155 120 Q195 90 180 60 Q170 80 165 100" fill={bodyMain} stroke={navy} strokeWidth="5" strokeLinejoin="round" />
            )}
        </svg>
    );
};

/** Compact eagle logo for headers / sidebar. */
export const AquilaLogo = ({ size = 36 }) => (
    <div
        style={{ width: size, height: size }}
        className="inline-flex items-center justify-center rounded-2xl bg-amber-500 border-4 border-navy-800"
    >
        <AquilaMascot size={size * 0.85} mood="happy" />
    </div>
);

export default AquilaMascot;
