import React from "react";
import { motion } from "framer-motion";
import { AquilaMascot } from "../components/AquilaMascot";
import { useNavigate } from "react-router-dom";
import { Volume2, Mic } from "lucide-react";

export default function Splash() {
    const navigate = useNavigate();
    return (
        <div data-testid="splash-screen" className="min-h-screen w-full bg-background flex flex-col items-center justify-center px-6 py-10">
            <motion.div
                initial={{ y: -30, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ type: "spring", damping: 12, stiffness: 120 }}
                className="flex flex-col items-center"
            >
                <div className="aquila-bounce">
                    <AquilaMascot size={200} mood="wave" />
                </div>
                <h1 className="mt-6 text-5xl sm:text-6xl font-black tracking-tight text-navy-800">
                    Aquila
                </h1>
                <p className="mt-2 text-lg font-bold text-navy-500 uppercase tracking-widest">
                    Learn languages by ear & voice
                </p>
            </motion.div>

            <motion.div
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.3 }}
                className="mt-10 grid grid-cols-2 gap-4 max-w-md w-full"
            >
                <div className="chunky bg-white rounded-2xl p-4 text-center">
                    <div className="w-12 h-12 mx-auto rounded-xl bg-sky-500 border-4 border-navy-800 flex items-center justify-center">
                        <Volume2 className="w-6 h-6 text-white" strokeWidth={3} />
                    </div>
                    <div className="mt-2 font-black text-navy-800">Listen</div>
                    <div className="text-xs font-bold text-navy-500">Train your ear</div>
                </div>
                <div className="chunky bg-white rounded-2xl p-4 text-center">
                    <div className="w-12 h-12 mx-auto rounded-xl bg-red-500 border-4 border-navy-800 flex items-center justify-center">
                        <Mic className="w-6 h-6 text-white" strokeWidth={3} />
                    </div>
                    <div className="mt-2 font-black text-navy-800">Speak</div>
                    <div className="text-xs font-bold text-navy-500">Find your voice</div>
                </div>
            </motion.div>

            <motion.button
                data-testid="get-started-btn"
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.6 }}
                onClick={() => navigate("/languages")}
                className="mt-10 chunky bg-amber-500 text-white font-black uppercase tracking-widest text-lg rounded-2xl px-10 py-4 hover:brightness-110"
            >
                Get Started
            </motion.button>

            <p className="mt-6 text-xs font-bold text-navy-400 max-w-md text-center">
                No typing, ever. Every exercise uses your ears or your voice.
                Best experienced in Chrome or Edge for full speech recognition.
            </p>
        </div>
    );
}
