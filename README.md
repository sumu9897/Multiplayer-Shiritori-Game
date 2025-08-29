# Multiplayer Shiritori Game

A **multiplayer Shiritori game** built with **React**, **Vite**, and **TailwindCSS**.  
Players take turns entering English words, where each new word must start with the last letter of the previous word. The game tracks scores, validates words using a dictionary API, and displays word history.

---

## Live Demo

Play the game online: [Shiritori Game Live](https://multiplayer-shiritori-game-black.vercel.app/)

## GitHub Repository

Source code: [GitHub - Multiplayer Shiritori Game](https://github.com/sumu9897/Multiplayer-Shiritori-Game)

---

## Features

- **Turn-based Gameplay:** Two players alternate turns automatically.
- **Word Validation:** Checks word validity using [DictionaryAPI](https://dictionaryapi.dev/).
- **Word Rules Enforcement:**
  - Minimum 4 letters
  - Cannot repeat previously used words
  - Must start with the last letter of the previous word
- **Countdown Timer:** 15 seconds per turn. Timeout reduces score.
- **Score Tracking:** +1 for valid words, -1 for invalid/repeated words or timeout.
- **Word History Display:** Shows all previously entered words.
- **Responsive UI:** Built with **TailwindCSS** for modern styling.
- **Inline Error Messages:** Invalid words show errors below the input.
- **Reset Game:** Start a new game anytime.

---

## Technology Stack

- **Frontend:** React 18 (Functional Components + Hooks)
- **Bundler:** Vite
- **Styling:** TailwindCSS
- **Notifications:** React-Toastify (for success only)
- **Word Validation API:** [DictionaryAPI](https://dictionaryapi.dev/)
- **Deployment:** Vercel

---

## ⚡ Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/sumu9897/Multiplayer-Shiritori-Game.git
cd Multiplayer-Shiritori-Game
```

### Project Structure
``` 
shiritori-game/
├─ src/
│  ├─ components/
│  │  ├─ PlayerCard.jsx
│  │  ├─ TimerCard.jsx
│  │  ├─ WordHistory.jsx
│  │  └─ GameRules.jsx
│  ├─ utils/
│  │  └─ validators.js
│  └─ ShiritoriGame.jsx
├─ index.html
├─ package.json
└─ tailwind.config.js
```
