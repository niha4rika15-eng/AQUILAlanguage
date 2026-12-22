import { useCallback, useEffect, useRef, useState } from "react";

/** Speak text via browser SpeechSynthesis. `defaultRate` is used when `speak()` is called without a rate. */
export function useTTS(defaultRate = 0.85) {
    const [speaking, setSpeaking] = useState(false);

    const speak = useCallback((text, bcp47 = "en-US", rate) => {
        if (typeof window === "undefined" || !window.speechSynthesis) return;
        window.speechSynthesis.cancel();
        const utter = new SpeechSynthesisUtterance(text);
        utter.lang = bcp47;
        utter.rate = typeof rate === "number" ? rate : defaultRate;
        utter.pitch = 1.0;

        // Try to pick a matching voice if available
        const voices = window.speechSynthesis.getVoices();
        const match = voices.find((v) => v.lang?.toLowerCase() === bcp47.toLowerCase())
                   || voices.find((v) => v.lang?.toLowerCase().startsWith(bcp47.split("-")[0].toLowerCase()));
        if (match) utter.voice = match;

        utter.onstart = () => setSpeaking(true);
        utter.onend = () => setSpeaking(false);
        utter.onerror = () => setSpeaking(false);
        window.speechSynthesis.speak(utter);
    }, []);

    const stop = useCallback(() => {
        if (window.speechSynthesis) window.speechSynthesis.cancel();
        setSpeaking(false);
    }, []);

    // Warm up voices list
    useEffect(() => {
        if (typeof window !== "undefined" && window.speechSynthesis) {
            window.speechSynthesis.getVoices();
            window.speechSynthesis.onvoiceschanged = () => window.speechSynthesis.getVoices();
        }
    }, []);

    return { speak, stop, speaking };
}

/** Simple normalizer: lowercase, strip punctuation & diacritics. */
function normalize(text) {
    return (text || "")
        .toLowerCase()
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .replace(/[^\p{L}\p{N}\s]/gu, "")
        .replace(/\s+/g, " ")
        .trim();
}

/** Match transcript against accepted answers with fuzzy tolerance. */
export function matchTranscript(transcript, accepted) {
    const t = normalize(transcript);
    if (!t) return false;
    for (const a of accepted || []) {
        const na = normalize(a);
        if (!na) continue;
        if (t === na || t.includes(na) || na.includes(t)) return true;
        // Jaccard-ish similarity on words
        const tw = new Set(t.split(" "));
        const aw = new Set(na.split(" "));
        const inter = [...tw].filter((w) => aw.has(w)).length;
        const union = new Set([...tw, ...aw]).size;
        if (union > 0 && inter / union >= 0.6) return true;
    }
    return false;
}

/** Browser SpeechRecognition hook. */
export function useSTT() {
    const [listening, setListening] = useState(false);
    const [transcript, setTranscript] = useState("");
    const [interim, setInterim] = useState("");
    const [supported, setSupported] = useState(true);
    const [error, setError] = useState(null);
    const recognitionRef = useRef(null);

    useEffect(() => {
        if (typeof window === "undefined") return;
        const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
        if (!SR) {
            setSupported(false);
            return;
        }
    }, []);

    const start = useCallback((bcp47 = "en-US") => {
        setError(null);
        setTranscript("");
        setInterim("");
        const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
        if (!SR) {
            setSupported(false);
            setError("Speech recognition is not supported in this browser. Try Chrome or Edge.");
            return;
        }
        const rec = new SR();
        rec.lang = bcp47;
        rec.interimResults = true;
        rec.maxAlternatives = 3;
        rec.continuous = false;

        rec.onstart = () => setListening(true);
        rec.onend = () => setListening(false);
        rec.onerror = (e) => {
            setError(e.error || "recognition-error");
            setListening(false);
        };
        rec.onresult = (event) => {
            let finalText = "";
            let interimText = "";
            for (let i = event.resultIndex; i < event.results.length; ++i) {
                const chunk = event.results[i][0].transcript;
                if (event.results[i].isFinal) finalText += chunk + " ";
                else interimText += chunk;
            }
            if (finalText) setTranscript((prev) => (prev + " " + finalText).trim());
            setInterim(interimText);
        };

        try {
            rec.start();
            recognitionRef.current = rec;
        } catch (err) {
            setError(String(err));
        }
    }, []);

    const stop = useCallback(() => {
        try { recognitionRef.current?.stop(); } catch { /* ignore */ }
    }, []);

    const reset = useCallback(() => {
        setTranscript("");
        setInterim("");
        setError(null);
    }, []);

    return { start, stop, reset, listening, transcript, interim, supported, error };
}
