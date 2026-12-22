import React, { useEffect, useMemo, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { fetchCurriculum, fetchLanguages } from "../lib/api";
import { AquilaMascot } from "../components/AquilaMascot";
import { FeedbackSheet } from "../components/FeedbackSheet";
import { useTTS, useSTT, matchTranscript } from "../hooks/useSpeech";
import { X, Volume2, Mic, MicOff, Heart, Gauge, Rewind } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const XP_PER_EXERCISE = 10;
const SPEED_RATE = { slow: 0.55, normal: 0.9 };

function ProgressBar({ value }) {
    return (
        <div className="flex-1 h-4 rounded-full bg-navy-100 border-4 border-navy-800 overflow-hidden">
            <motion.div
                data-testid="lesson-progress-bar"
                className="h-full bg-emerald-500 relative"
                initial={{ width: 0 }}
                animate={{ width: `${value}%` }}
                transition={{ type: "spring", damping: 24, stiffness: 200 }}
            >
                <div className="absolute inset-0 shimmer" />
            </motion.div>
        </div>
    );
}

function ListenTask({ exercise, bcp47, rate, onAnswer, disabled }) {
    const { speak, speaking } = useTTS(rate);
    const [chosen, setChosen] = useState(null);

    useEffect(() => {
        setChosen(null);
        // auto-play once when new exercise appears
        const t = setTimeout(() => speak(exercise.phrase, bcp47), 350);
        return () => clearTimeout(t);
    }, [exercise, bcp47, speak]);

    const pick = (opt) => {
        if (disabled || chosen) return;
        setChosen(opt);
        onAnswer(opt === exercise.translation, opt);
    };

    return (
        <div className="flex flex-col items-center gap-6" data-testid="listen-task">
            <div className="flex items-center gap-4">
                <AquilaMascot size={100} mood="listen" />
                <div className="chunky bg-white rounded-2xl px-5 py-4 max-w-xs">
                    <div className="text-xs font-black uppercase tracking-widest text-navy-500">Tap to hear</div>
                    <div className="text-lg font-black text-navy-800">Which one means…?</div>
                </div>
            </div>

            <button
                data-testid="play-audio-btn"
                onClick={() => speak(exercise.phrase, bcp47)}
                className={`chunky bg-sky-500 text-white rounded-full w-28 h-28 flex items-center justify-center relative
                    ${speaking ? "sound-ring" : ""}`}
                aria-label="Play audio"
            >
                <Volume2 className="w-14 h-14" strokeWidth={3} />
            </button>

            {exercise.phonetic && (
                <div className="text-sm font-bold text-navy-500 italic">
                    /{exercise.phonetic}/
                </div>
            )}

            <div className="grid grid-cols-2 gap-3 w-full max-w-md">
                {exercise.options.map((opt, i) => {
                    const isChosen = chosen === opt;
                    const isCorrect = opt === exercise.translation;
                    const showResult = chosen !== null;
                    const cls = showResult
                        ? isChosen
                            ? isCorrect ? "bg-emerald-500 text-white" : "bg-red-500 text-white"
                            : isCorrect ? "bg-emerald-100 text-emerald-800" : "bg-white text-navy-800"
                        : "bg-white text-navy-800 hover:bg-amber-50";
                    return (
                        <button
                            key={i}
                            data-testid={`word-block-${i}`}
                            onClick={() => pick(opt)}
                            disabled={disabled || chosen !== null}
                            className={`chunky rounded-2xl py-4 px-3 font-black text-base ${cls}`}
                        >
                            {opt}
                        </button>
                    );
                })}
            </div>
        </div>
    );
}

function SpeakTask({ exercise, bcp47, rate, onAnswer, disabled }) {
    const { speak } = useTTS(rate);
    const { start, stop, listening, transcript, interim, supported, error, reset } = useSTT();
    const [submitted, setSubmitted] = useState(false);

    useEffect(() => {
        reset();
        setSubmitted(false);
    }, [exercise, reset]);

    const toggleListen = () => {
        if (submitted || disabled) return;
        if (listening) {
            stop();
        } else {
            reset();
            start(bcp47);
        }
    };

    const submit = () => {
        if (!transcript && !interim) return;
        setSubmitted(true);
        stop();
        const heard = (transcript || interim).trim();
        const ok = matchTranscript(heard, exercise.accepted);
        onAnswer(ok, heard);
    };

    const skipUnsupported = () => {
        // If browser doesn't support STT, allow "I said it" fallback
        setSubmitted(true);
        onAnswer(true, "(speech recognition unsupported — auto-passed)");
    };

    const displayText = (transcript + " " + interim).trim();

    return (
        <div className="flex flex-col items-center gap-6" data-testid="speak-task">
            <div className="flex items-center gap-4">
                <AquilaMascot size={100} mood={listening ? "listen" : "happy"} />
                <div className="chunky bg-white rounded-2xl px-5 py-4 max-w-xs">
                    <div className="text-xs font-black uppercase tracking-widest text-navy-500">Say this out loud</div>
                    <div className="text-lg font-black text-navy-800">Tap the mic when ready.</div>
                </div>
            </div>

            <button
                onClick={() => speak(exercise.phrase, bcp47)}
                data-testid="hear-target-btn"
                className="chunky bg-sky-500 text-white rounded-2xl px-4 py-2 font-black flex items-center gap-2"
            >
                <Volume2 className="w-5 h-5" strokeWidth={3} /> Hear it
            </button>

            <div data-testid="target-phrase" className="chunky bg-amber-50 rounded-2xl px-5 py-4 max-w-md text-center">
                <div className="text-2xl sm:text-3xl font-black text-navy-800 break-words">
                    {exercise.phrase}
                </div>
                {exercise.phonetic && exercise.phonetic !== exercise.phrase && (
                    <div className="mt-1 text-sm font-bold text-navy-500 italic">/{exercise.phonetic}/</div>
                )}
                <div className="mt-1 text-sm font-bold text-navy-500">{exercise.translation}</div>
            </div>

            {!supported ? (
                <div className="chunky bg-red-100 text-red-800 rounded-2xl px-4 py-3 max-w-md text-center">
                    <div className="font-black">Speech recognition not supported</div>
                    <div className="text-sm font-bold">Try Chrome or Edge for full experience. You can still continue.</div>
                    <button
                        data-testid="skip-speak-btn"
                        onClick={skipUnsupported}
                        className="mt-3 chunky bg-white text-navy-800 rounded-xl px-4 py-2 font-black"
                    >
                        Continue
                    </button>
                </div>
            ) : (
                <>
                    <button
                        data-testid="mic-btn"
                        onClick={toggleListen}
                        disabled={submitted}
                        className={`chunky rounded-full w-32 h-32 flex items-center justify-center text-white
                            ${listening ? "bg-red-500 mic-listening" : "bg-amber-500"}`}
                        aria-label={listening ? "Stop recording" : "Start recording"}
                    >
                        {listening ? <MicOff className="w-14 h-14" strokeWidth={3} /> : <Mic className="w-14 h-14" strokeWidth={3} />}
                    </button>

                    <div data-testid="live-transcript" className="min-h-[64px] w-full max-w-md text-center">
                        {displayText ? (
                            <div className="chunky bg-white rounded-2xl px-4 py-3">
                                <div className="text-xs font-black uppercase tracking-widest text-navy-500">You said</div>
                                <div className="font-black text-navy-800 text-lg">{displayText}</div>
                            </div>
                        ) : (
                            <div className="text-navy-400 font-bold text-sm">
                                {listening ? "Listening…" : "Tap the microphone to speak."}
                            </div>
                        )}
                    </div>

                    {error && (
                        <div className="text-red-600 text-sm font-bold">Error: {error}</div>
                    )}

                    <button
                        data-testid="submit-speak-btn"
                        onClick={submit}
                        disabled={submitted || (!transcript && !interim)}
                        className="chunky bg-emerald-500 text-white rounded-2xl px-8 py-3 font-black uppercase tracking-widest"
                    >
                        Check
                    </button>
                </>
            )}
        </div>
    );
}

function BuildTask({ exercise, bcp47, rate, onAnswer, disabled }) {
    const { speak, speaking } = useTTS(rate);
    const target = exercise.target_words || [];
    const distractors = exercise.distractors || [];

    // Shuffle target + distractors ONCE per exercise render
    const [bank, setBank] = useState([]);
    const [chosen, setChosen] = useState([]); // array of indexes into `bank`
    const [submitted, setSubmitted] = useState(false);

    useEffect(() => {
        const pool = [...target, ...distractors]
            .map((w, i) => ({ w, id: `${w}-${i}` }))
            .sort(() => Math.random() - 0.5);
        setBank(pool);
        setChosen([]);
        setSubmitted(false);
        const t = setTimeout(() => speak(exercise.phrase, bcp47), 350);
        return () => clearTimeout(t);
    }, [exercise]);

    const pickChip = (idx) => {
        if (disabled || submitted || chosen.includes(idx)) return;
        setChosen([...chosen, idx]);
    };
    const removeChip = (position) => {
        if (disabled || submitted) return;
        setChosen(chosen.filter((_, i) => i !== position));
    };
    const submit = () => {
        if (submitted) return;
        const assembled = chosen.map((i) => bank[i].w);
        const ok = JSON.stringify(assembled) === JSON.stringify(target);
        setSubmitted(true);
        onAnswer(ok, assembled.join(" "));
    };

    return (
        <div className="flex flex-col items-center gap-5" data-testid="build-task">
            <div className="flex items-center gap-4">
                <AquilaMascot size={92} mood="listen" />
                <div className="chunky bg-white rounded-2xl px-5 py-4 max-w-xs">
                    <div className="text-xs font-black uppercase tracking-widest text-navy-500">Tap the words in order</div>
                    <div className="text-lg font-black text-navy-800">Build the translation.</div>
                </div>
            </div>

            <button
                data-testid="build-play-btn"
                onClick={() => speak(exercise.phrase, bcp47)}
                className={`chunky bg-sky-500 text-white rounded-full w-24 h-24 flex items-center justify-center relative ${speaking ? "sound-ring" : ""}`}
                aria-label="Play phrase"
            >
                <Volume2 className="w-12 h-12" strokeWidth={3} />
            </button>

            {exercise.phonetic && exercise.phonetic !== exercise.phrase && (
                <div className="text-sm font-bold text-navy-500 italic">/{exercise.phonetic}/</div>
            )}

            {/* Assembled row */}
            <div
                data-testid="build-assembled"
                className="w-full max-w-md min-h-[68px] chunky bg-amber-50 rounded-2xl px-3 py-3 flex flex-wrap gap-2 items-center"
            >
                {chosen.length === 0 ? (
                    <span className="text-navy-400 font-bold text-sm mx-auto">Your sentence appears here…</span>
                ) : (
                    chosen.map((i, pos) => (
                        <button
                            key={`chosen-${i}`}
                            data-testid={`build-chosen-${pos}`}
                            onClick={() => removeChip(pos)}
                            disabled={submitted}
                            className="chunky bg-white text-navy-800 rounded-xl px-3 py-2 font-black text-sm"
                        >
                            {bank[i]?.w}
                        </button>
                    ))
                )}
            </div>

            {/* Word bank */}
            <div className="w-full max-w-md flex flex-wrap gap-2 justify-center">
                {bank.map((chip, i) => {
                    const used = chosen.includes(i);
                    return (
                        <button
                            key={chip.id}
                            data-testid={`build-word-${i}`}
                            onClick={() => pickChip(i)}
                            disabled={disabled || submitted || used}
                            className={`chunky rounded-xl px-3 py-2 font-black text-sm ${used ? "bg-navy-100 text-navy-300" : "bg-white text-navy-800 hover:bg-amber-50"}`}
                        >
                            {chip.w}
                        </button>
                    );
                })}
            </div>

            <button
                data-testid="build-submit-btn"
                onClick={submit}
                disabled={submitted || chosen.length === 0}
                className="chunky bg-emerald-500 text-white rounded-2xl px-8 py-3 font-black uppercase tracking-widest"
            >
                Check
            </button>
        </div>
    );
}

export default function Lesson({ progress, recordCorrect, recordWrong }) {
    const { lang, unitId } = useParams();
    const navigate = useNavigate();
    const [units, setUnits] = useState([]);
    const [languageMeta, setLanguageMeta] = useState(null);
    const [loading, setLoading] = useState(true);
    const [idx, setIdx] = useState(0);
    const [feedback, setFeedback] = useState({ open: false, correct: false, transcript: "" });

    useEffect(() => {
        setLoading(true);
        Promise.all([fetchCurriculum(lang), fetchLanguages()])
            .then(([curr, langs]) => {
                setUnits(curr);
                setLanguageMeta(langs.find((l) => l.code === lang));
            })
            .catch(() => {})
            .finally(() => setLoading(false));
    }, [lang]);

    const unit = useMemo(() => units.find((u) => u.id === unitId), [units, unitId]);
    const exercises = unit?.exercises || [];
    const total = exercises.length;
    const current = exercises[idx];

    const handleAnswer = (correct, transcript) => {
        if (correct) {
            recordCorrect(lang, unitId, idx, XP_PER_EXERCISE);
        } else {
            recordWrong();
        }
        setFeedback({ open: true, correct, transcript });
    };

    const nextOrFinish = () => {
        setFeedback({ open: false, correct: false, transcript: "" });
        if (idx + 1 >= total) {
            navigate(`/lesson-complete/${lang}/${unitId}`);
        } else {
            setIdx(idx + 1);
        }
    };

    if (loading || !unit) {
        return (
            <div className="min-h-screen bg-background flex items-center justify-center">
                <div className="animate-pulse font-black text-navy-500">Loading lesson…</div>
            </div>
        );
    }

    const progressPct = (idx / total) * 100;
    const bcp47 = languageMeta?.bcp47 || "en-US";
    const audioSpeed = progress.state.audioSpeed || "normal";
    const rate = SPEED_RATE[audioSpeed];

    return (
        <div data-testid="lesson-page" className="min-h-screen bg-background flex flex-col">
            {/* Header */}
            <div className="sticky top-0 z-30 bg-white/95 backdrop-blur border-b-4 border-navy-800 px-4 py-3">
                <div className="max-w-3xl mx-auto flex items-center gap-3">
                    <button
                        data-testid="close-lesson-btn"
                        onClick={() => navigate("/dashboard")}
                        className="chunky bg-white text-navy-800 rounded-xl p-2"
                        aria-label="Close lesson"
                    >
                        <X className="w-5 h-5" strokeWidth={3} />
                    </button>
                    <ProgressBar value={progressPct} />
                    <button
                        data-testid="audio-speed-toggle"
                        onClick={() => progress.setAudioSpeed(audioSpeed === "normal" ? "slow" : "normal")}
                        className="chunky bg-white text-navy-800 rounded-xl px-2 py-1 flex items-center gap-1"
                        aria-label={`Audio speed: ${audioSpeed}`}
                        title="Toggle audio speed"
                    >
                        {audioSpeed === "slow" ? <Rewind className="w-4 h-4" strokeWidth={3} /> : <Gauge className="w-4 h-4" strokeWidth={3} />}
                        <span className="text-xs font-black uppercase tracking-widest">{audioSpeed === "slow" ? "Slow" : "1x"}</span>
                    </button>
                    <div data-testid="lesson-hearts" className="flex items-center gap-1 chunky bg-white rounded-xl px-2 py-1">
                        <Heart className="w-4 h-4 text-red-500 fill-red-500" strokeWidth={3} />
                        <span className="font-black text-navy-800 tabular-nums">{progress.state.hearts}</span>
                    </div>
                </div>
            </div>

            <div className="flex-1 max-w-3xl mx-auto w-full px-4 py-8">
                <div className="text-center mb-6">
                    <div className="text-xs font-black uppercase tracking-widest text-navy-500">
                        {unit.title} · {idx + 1} / {total}
                    </div>
                    <h2 className="text-2xl sm:text-3xl font-black text-navy-800 mt-1">
                        {current.type === "listen" ? "Listen & Choose"
                            : current.type === "speak" ? "Speak It Out"
                            : "Build the Sentence"}
                    </h2>
                </div>

                <AnimatePresence mode="wait">
                    <motion.div
                        key={idx}
                        initial={{ x: 40, opacity: 0 }}
                        animate={{ x: 0, opacity: 1 }}
                        exit={{ x: -40, opacity: 0 }}
                        transition={{ duration: 0.25 }}
                    >
                        {current.type === "listen" ? (
                            <ListenTask exercise={current} bcp47={bcp47} rate={rate} onAnswer={handleAnswer} disabled={feedback.open} />
                        ) : current.type === "speak" ? (
                            <SpeakTask exercise={current} bcp47={bcp47} rate={rate} onAnswer={handleAnswer} disabled={feedback.open} />
                        ) : (
                            <BuildTask exercise={current} bcp47={bcp47} rate={rate} onAnswer={handleAnswer} disabled={feedback.open} />
                        )}
                    </motion.div>
                </AnimatePresence>
            </div>

            <FeedbackSheet
                open={feedback.open}
                correct={feedback.correct}
                targetPhrase={current.phrase}
                phonetic={current.phonetic}
                translation={current.translation}
                transcript={current.type === "speak" || current.type === "build" ? feedback.transcript : ""}
                onContinue={nextOrFinish}
            />
        </div>
    );
}
