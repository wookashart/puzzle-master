# 🧩 Puzzle Master

A browser-based jigsaw puzzle game built for the whole family! Puzzle Master runs entirely in the browser (client-side) with no server uploads. It features randomly generated puzzle shapes, snap-to-fit mechanics, dynamic difficulty levels, and allows uploading your own images to play with. The in-game UI is in **Polish** (child-friendly copy).

## 🚀 Technologies

This project uses a modern front-end stack without the need for a backend:

- **Framework:** Next.js 16 (App Router)
- **Language:** TypeScript 
- **Game Engine:** `react-konva` & `konva` for a 60fps 2D canvas experience
- **Styling:** Tailwind CSS v4 via PostCSS (`postcss.config.mjs`), with `@import "tailwindcss"` in `src/styles/globals.css`, plus custom CSS and variables
- **State Persistence:** LocalStorage & SessionStorage API
- **Testing:** Playwright (E2E) & Vitest (Unit)
- **Animations:** `canvas-confetti` for win states

## 📐 Project conventions

Architecture, game mechanics, UI patterns, and contributor expectations are documented as **Cursor rules** in [`.cursor/rules/`](.cursor/rules/). Use them as the reference for AI-assisted work and for staying aligned with how the app is meant to behave.

## 📦 Installation & Setup

### Prerequisites
- Node.js `v22` or higher (An `.nvmrc` file is included in the project)
- npm or yarn

### 1. Configure Node Version
If you are using Node Version Manager (nvm), run the following in the project root to ensure you are using the correct Node.js version required by Next.js 16:
```bash
nvm use
```

### 2. Install Dependencies
Install all required NPM packages:
```bash
npm install
```

### 3. Start the Development Server
Run the local next.js development server to see Puzzle Master in action:
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) in your browser.

### 4. Build for Production
To create an optimized production build:
```bash
npm run build
npm start
```

## 🎮 How to Play
1. **Choose an Image:** Pick from the predefined gallery or upload your own image (it remains on your computer).
2. **Select Difficulty:** Choose from 25 pieces (Easy) up to 1000 pieces (Expert).
3. **Solve:** Drag and drop pieces onto the board. They will glow green and lock into place when dropped near their correct target position.
4. **Win:** Complete the puzzle to see the confetti animation and view your final time!
