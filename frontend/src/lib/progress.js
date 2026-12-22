// LocalStorage-backed progress store for Aquila

const STORAGE_KEY = "aquila_progress_v1";
const HEART_REGEN_MS = 30 * 60 * 1000; // 30 minutes per heart

const defaultState = () => ({
    activeLanguage: null,
    xp: 0,
    streak: 0,
    lastActive: null, // ISO date string YYYY-MM-DD
    hearts: 5,
    lastHeartLostAt: null, // ISO timestamp
    audioSpeed: "normal", // "slow" | "normal"
    unlockedBadges: [], // computed on the fly but persisted to avoid re-notify
    // completed[lang][unitId] = number of completed exercises
    completed: {},
});

export function loadProgress() {
    try {
        const raw = localStorage.getItem(STORAGE_KEY);
        if (!raw) return defaultState();
        const parsed = JSON.parse(raw);
        return { ...defaultState(), ...parsed };
    } catch {
        return defaultState();
    }
}

export function saveProgress(state) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

export function resetProgress() {
    const s = defaultState();
    saveProgress(s);
    return s;
}

/** Regenerate hearts based on elapsed time. Returns updated state. */
export function regenHearts(state) {
    if (state.hearts >= 5) return state;
    if (!state.lastHeartLostAt) return { ...state, hearts: 5 };
    const elapsed = Date.now() - new Date(state.lastHeartLostAt).getTime();
    const regen = Math.floor(elapsed / HEART_REGEN_MS);
    if (regen <= 0) return state;
    const newHearts = Math.min(5, state.hearts + regen);
    const remaining = elapsed - regen * HEART_REGEN_MS;
    return {
        ...state,
        hearts: newHearts,
        lastHeartLostAt: newHearts >= 5 ? null : new Date(Date.now() - remaining).toISOString(),
    };
}

export function loseHeart(state) {
    const hearts = Math.max(0, state.hearts - 1);
    return {
        ...state,
        hearts,
        lastHeartLostAt: state.lastHeartLostAt || new Date().toISOString(),
    };
}

export function todayISO() {
    return new Date().toISOString().slice(0, 10);
}

/** Bump streak if this is the first activity of a new day. */
export function bumpStreak(state) {
    const today = todayISO();
    if (state.lastActive === today) return state;
    const yesterday = new Date(Date.now() - 86400000).toISOString().slice(0, 10);
    const newStreak = state.lastActive === yesterday ? state.streak + 1 : 1;
    return { ...state, streak: newStreak, lastActive: today };
}

export function addXP(state, amount) {
    return { ...state, xp: state.xp + amount };
}

export function setActiveLanguage(state, code) {
    return { ...state, activeLanguage: code };
}

export function getUnitProgress(state, lang, unitId) {
    return state.completed?.[lang]?.[unitId] || 0;
}

export function setUnitProgress(state, lang, unitId, count) {
    const langProg = state.completed?.[lang] || {};
    return {
        ...state,
        completed: {
            ...state.completed,
            [lang]: { ...langProg, [unitId]: Math.max(langProg[unitId] || 0, count) },
        },
    };
}
