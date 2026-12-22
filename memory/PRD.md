# Aquila — Audio-Only Language Learning App

## Original Problem Statement
Build a highly interactive, mobile-responsive web app cloned after Duolingo's iconic gamified interface layout, but modified to focus entirely on auditory and vocal learning. Replace owl mascot with an Eagle mascot named "Aquila". Remove all keyboard-based typing/writing exercises. All interactions must be exclusively via listening (audio playback) or speaking (voice recording/speech recognition).

**Core features:** Gamified dashboard with vertical skills map, sticky sidebar (streak/XP/5 hearts), audio-only lessons (listening comprehension + pronunciation via Web Speech API), sliding bottom-sheet feedback modals with Aquila eagle.

## User Choices
- Languages: Italian, Spanish, German, French, Chinese, Japanese, Marathi (7 total)
- Audio source: Browser SpeechSynthesis (built-in TTS)
- Auth: None (local progress via localStorage)
- Content: Pre-seeded
- Theme: Bright & playful

## Architecture
- **Backend**: FastAPI serves curriculum data (`/api/languages`, `/api/curriculum/{lang}`) + optional progress logging
- **Frontend**: React with routes /, /languages, /dashboard, /lesson/:lang/:unitId, /lesson-complete/:lang/:unitId, /profile, /leaderboard
- **Speech**: `window.speechSynthesis` (TTS), `window.SpeechRecognition` (STT)
- **Progress**: localStorage-backed (`aquila_progress_v1`) with heart regen (30 min/heart), streak tracking, XP

## What's Implemented (Feb 2026)
- Splash screen with Aquila mascot & Listen/Speak cards
- Language selector (7 languages)
- Dashboard: sticky sidebar (streak/XP/5 hearts/nav), vertical meandering skills path with 5 units (Basics, Greetings, Food, Travel, Family)
- Lesson interface: Listen (audio playback + 4-option word grid) and Speak (target phrase + mic button + live transcript with fuzzy match)
- Feedback bottom sheet: green success (bouncing eagle) / red failure (phonetic breakdown + sad eagle)
- Lesson complete celebration screen
- Profile page (stats + reset progress + change language)
- Leaderboard with weekly league mock ranking
- Hearts auto-regenerate every 30 minutes
- Streak auto-bumps once per day
- Custom SVG Aquila eagle mascot (moods: happy/sad/listen/wave)

## Prioritized Backlog
### P1 (Post-MVP)
- More units per language (currently 5 units × 5 exercises)
- Multiple-word "phrase builder" listen exercises (drag word blocks in order)
- Achievement badges & unlock notifications
- Confetti / rich celebration animations on unit completion
- Audio speed toggle (slow / normal)

### P2
- Cross-device sync (auth + persistent backend progress)
- Voice-print progress over time analytics
- Practice mode / spaced repetition
- Native-speaker recorded audio (optional fallback to TTS)

## Next Tasks
- Run E2E testing on backend endpoints + frontend flows
- Add more curriculum variety after user feedback
