import React from "react";
import { AnimatePresence, motion } from "framer-motion";
import { AquilaMascot } from "./AquilaMascot";
import { Check, X } from "lucide-react";

export const FeedbackSheet = ({ open, correct, targetPhrase, phonetic, translation, transcript, onContinue }) => {
    return (
        <AnimatePresence>
            {open && (
                <motion.div
                    key={`fb-${correct}`}
                    data-testid="feedback-sheet"
                    initial={{ y: "100%" }}
                    animate={{ y: 0 }}
                    exit={{ y: "100%" }}
                    transition={{ type: "spring", damping: 20, stiffness: 240 }}
                    className={`fixed bottom-0 left-0 right-0 z-50 border-t-4 border-navy-800
                        ${correct ? "bg-emerald-500" : "bg-red-500"} text-white`}
                >
                    <div className="max-w-3xl mx-auto px-6 pt-6 pb-8">
                        <div className="flex items-start gap-4">
                            <div className={`flex-shrink-0 ${correct ? "aquila-bounce" : ""}`}>
                                <AquilaMascot size={92} mood={correct ? "wave" : "sad"} />
                            </div>
                            <div className="flex-1">
                                <div className="flex items-center gap-2">
                                    <div className={`w-9 h-9 rounded-full border-4 border-navy-800 flex items-center justify-center
                                        ${correct ? "bg-white text-emerald-600" : "bg-white text-red-600"}`}>
                                        {correct ? <Check className="w-5 h-5" strokeWidth={4} /> : <X className="w-5 h-5" strokeWidth={4} />}
                                    </div>
                                    <h3 data-testid="feedback-title" className="text-2xl sm:text-3xl font-black">
                                        {correct ? "Nailed it!" : "Not quite — try again!"}
                                    </h3>
                                </div>

                                <div className="mt-3 space-y-2">
                                    <div>
                                        <div className="text-xs font-black uppercase tracking-widest opacity-80">Target</div>
                                        <div data-testid="feedback-target" className="text-xl font-black">{targetPhrase}</div>
                                        {phonetic && phonetic !== targetPhrase && (
                                            <div data-testid="feedback-phonetic" className="text-sm font-bold opacity-90 italic">
                                                /{phonetic}/
                                            </div>
                                        )}
                                        <div className="text-sm font-bold opacity-90">= {translation}</div>
                                    </div>

                                    {transcript && (
                                        <div>
                                            <div className="text-xs font-black uppercase tracking-widest opacity-80">You said</div>
                                            <div data-testid="feedback-transcript" className="text-lg font-black">
                                                {transcript}
                                            </div>
                                        </div>
                                    )}

                                    {!correct && phonetic && (
                                        <div className="mt-2 bg-white/20 border-2 border-white/40 rounded-xl p-3">
                                            <div className="text-xs font-black uppercase tracking-widest opacity-90">Phonetic breakdown</div>
                                            <div className="font-mono text-base font-bold tracking-wider">
                                                {phonetic.split(/(\s+|[-·])/).filter(Boolean).map((chunk, i) => (
                                                    <span key={i} className="inline-block mx-0.5 px-1.5 py-0.5 bg-white/15 rounded">
                                                        {chunk}
                                                    </span>
                                                ))}
                                            </div>
                                        </div>
                                    )}
                                </div>
                            </div>
                        </div>

                        <button
                            data-testid="feedback-continue-btn"
                            onClick={onContinue}
                            className={`mt-5 w-full py-4 rounded-2xl border-4 border-navy-800 font-black uppercase tracking-widest
                                ${correct ? "bg-white text-emerald-700" : "bg-white text-red-700"} shadow-[0_4px_0_0_#1e293b]
                                hover:translate-y-[2px] hover:shadow-[0_2px_0_0_#1e293b] transition-all`}
                        >
                            {correct ? "Continue" : "Got it"}
                        </button>
                    </div>
                </motion.div>
            )}
        </AnimatePresence>
    );
};

export default FeedbackSheet;
