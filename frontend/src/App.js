import React, { useEffect, useState } from "react";
import "@/App.css";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { Toaster } from "sonner";
import { useProgress } from "@/hooks/useProgress";
import Splash from "@/pages/Splash";
import LanguageSelect from "@/pages/LanguageSelect";
import Dashboard from "@/pages/Dashboard";
import Lesson from "@/pages/Lesson";
import LessonComplete from "@/pages/LessonComplete";
import Profile from "@/pages/Profile";
import Leaderboard from "@/pages/Leaderboard";

function App() {
    const progress = useProgress();
    const [ready, setReady] = useState(false);

    useEffect(() => {
        const t = setTimeout(() => setReady(true), 50);
        return () => clearTimeout(t);
    }, []);

    if (!ready) return null;

    return (
        <div className="App">
            <BrowserRouter>
                <Routes>
                    <Route path="/" element={<Splash />} />
                    <Route
                        path="/languages"
                        element={<LanguageSelect progress={progress} chooseLanguage={progress.chooseLanguage} />}
                    />
                    <Route
                        path="/dashboard"
                        element={<Dashboard progress={progress} chooseLanguage={progress.chooseLanguage} />}
                    />
                    <Route
                        path="/lesson/:lang/:unitId"
                        element={<Lesson progress={progress} recordCorrect={progress.recordCorrect} recordWrong={progress.recordWrong} />}
                    />
                    <Route
                        path="/lesson-complete/:lang/:unitId"
                        element={<LessonComplete progress={progress} />}
                    />
                    <Route path="/profile" element={<Profile progress={progress} />} />
                    <Route path="/leaderboard" element={<Leaderboard progress={progress} />} />
                    <Route path="*" element={<Navigate to="/" replace />} />
                </Routes>
            </BrowserRouter>
            <Toaster position="top-center" richColors />
        </div>
    );
}

export default App;
