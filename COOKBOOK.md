# 🧩 Puzzle Master — Agent Cookbook

> Complete reference document for the agent building this application.
> All design and technical decisions are confirmed here.

---

## 1. Project Vision

**Puzzle Master** is a browser-based jigsaw puzzle game for the whole family (primarily for children), built with Next.js. It runs in the browser with no registration and no backend — zero image uploads to any server. Optimized for large screens: 1080p/1440p monitors and 4K TVs.

**Core gameplay loop:**
```
Start screen → Image selection → Difficulty selection → Puzzle solving → Win screen
```

---

## 2. Tech Stack

| Layer | Technology |
|---|---|
| Framework | Next.js 16+ (App Router) |
| Language | TypeScript (strict mode) |
| Puzzle engine | `react-konva` + `konva` |
| Linting | ESLint + Prettier |
| Testing | Vitest + React Testing Library + Playwright (e2e) |
| Styling | CSS Modules |
| CI/CD | GitHub Actions |
| Hosting | Netlify |

### Why react-konva?
- 2D Canvas with a React-friendly API
- Built-in drag & drop, hit detection, transformations
- Smooth handling of 1000+ pieces
- `window.devicePixelRatio` support for crisp rendering on 4K/Retina

---

## 3. Difficulty Levels

| Level | Piece Count | Grid |
|---|---|---|
| Easy | 25 | 5 × 5 |
| Medium | 100 | 10 × 10 |
| Hard | 500 | ~22 × 23 |
| Expert | 1000 | ~31 × 32 |

> The grid is calculated dynamically so that puzzle pieces are as close to square as possible regardless of the image orientation.

---

## 4. Image Management

### Predefined images
- Stored in `/public/puzzles/` as `.webp`
- Metadata in `/src/data/puzzles.ts`: `{ id, title, category, orientation, width, height }`
- Orientations: **landscape**, **portrait**, **square**

### User-provided images (client-side only)
- From file: `<input type="file" accept="image/*">` → `FileReader` → `createObjectURL()`
- From URL: `fetch()` → `Blob` → `createObjectURL()`
- Stored only in browser memory (`useRef` / `sessionStorage`)
- **No data is ever uploaded to a server**
- Rescaled client-side before being split into pieces

---

## 5. Game Mechanics

### Game start
- Puzzle pieces are **randomly scattered chaotically across the entire board**
- The player must move them around to clear space and start assembling
- No automatic sorting or piece tray

### Piece shape generation
- **Puzzle piece shapes (connector tabs/blanks) MUST always be generated randomly** — each new game produces a unique set of interlocking silhouettes
- Shapes are generated via seeded randomness at game start so they can be reproduced from a saved game state
- Each shared edge between two adjacent pieces gets one random connector style: **tab** (convex bump) or **blank** (concave notch)
- The seed is stored in `GameConfig` and `SavedGame` so that resumed games restore the exact same piece shapes

### Drag & Drop
- Implemented via `react-konva` (Konva `DragEvent`)
- The dragged piece is brought to the top of the z-order
- No snap hint shown while holding a piece

### Snap mechanic
- **Snap only triggers on release** (`onDragEnd`) — not while dragging
- Tolerance: a piece "snaps" if dropped within **15–20% of one piece's size** from its target position
- No visual hint of the target position while dragging (by design — keeps the challenge)
- After snapping: short **pulse/glow** in accent color (`#4ade80`)
- After snapping: piece is **locked** and can no longer be moved

### Win detection
- After every snap, `placedCount === totalPieces` is checked
- If true → win screen is shown + confetti/fireworks animation fires

---

## 6. In-Game HUD

Panel visible throughout the entire game session:

| Element | Description |
|---|---|
| **Stopwatch** | Time since game start, counting up (`MM:SS`) |
| **Piece counter** | `X / N placed` (e.g. `47 / 100`) |
| **Mini preview** | Fixed in the bottom-right corner (~120×90px) |
| **"Give Up" button** | Returns to start screen (with confirmation dialog) |

### Image mini-preview
- Persistent small thumbnail of the target image in the corner
- **Click** opens a full-screen modal with the target image
- Modal closed by clicking the backdrop or `✕` button

### "Give Up" button
- Click triggers a confirmation modal: *"Are you sure you want to give up? Your progress will be lost."*
- Modal options: **"Yes, give up"** | **"Back to game"**
- On confirmation: game resets and returns to the start screen

---

## 7. Progress Persistence (localStorage)

Game state is continuously saved to `localStorage`:

```typescript
interface SavedGame {
  config: GameConfig          // image, difficulty, grid
  pieces: PuzzlePiece[]       // positions of all pieces
  elapsedSeconds: number      // stopwatch value
  savedAt: string             // ISO timestamp
}
```

- Key: `puzzle-master:saved-game`
- On app load: if a save exists → prompt "Resume previous game?"
- On completion or giving up: save is deleted from localStorage
- User-uploaded images: `ObjectURL` is not persisted — games with user images cannot be resumed after a page refresh; predefined image games can

---

## 8. Win Screen

Displayed when all pieces are placed:

- 🎉 **Confetti or fireworks animation** (e.g. `canvas-confetti` library)
- 🖼️ **Preview of the completed puzzle** (full width)
- ⏱️ **Completion time** (format `MM:SS`)
- 🔁 **"Play again" button** → returns to the image selection screen
- localStorage save is cleared after the win screen is shown

---

## 9. Core Data Models

```typescript
// Image to puzzle
interface PuzzleImage {
  id: string
  src: string                 // URL or ObjectURL (session only)
  title: string
  isUserProvided: boolean
  orientation: 'landscape' | 'portrait' | 'square'
}

// Game configuration
interface GameConfig {
  image: PuzzleImage
  difficulty: 'easy' | 'medium' | 'hard' | 'expert'
  pieceCount: number          // 25 | 100 | 500 | 1000
  gridCols: number
  gridRows: number
  shapeSeed: number           // random seed for piece shape generation (stored for save/resume)
}

// Single puzzle piece
interface PuzzlePiece {
  id: string
  index: number               // target position (0..N-1)
  currentX: number
  currentY: number
  targetX: number
  targetY: number
  isPlaced: boolean
  isLocked: boolean           // true after snap — cannot be moved
}

// Game state
interface GameState {
  config: GameConfig
  pieces: PuzzlePiece[]
  elapsedSeconds: number      // stopwatch
  isComplete: boolean
  savedAt?: string
}
```

---

## 10. Design System

### Color Palette

| Token | Value | Usage |
|---|---|---|
| `--bg-app` | `#0d0f0d` | App background |
| `--bg-surface` | `#141a14` | Cards, panels, modals |
| `--bg-game` | `#1a211a` | Game board area |
| `--accent` | `#4ade80` | Primary accent (green) |
| `--accent-hover` | `#6ee7a0` | Hover state |
| `--text-primary` | `#e8f0e8` | Primary text |
| `--text-muted` | `#7a8e7a` | Secondary/helper text |
| `--success-glow` | `#4ade80` + `box-shadow` | Snap & win effects |
| `--danger` | `#f87171` | "Give Up" button |

### Typography

- **Font:** `Bitcount Grid Single` (Google Fonts)
- **Fallback:** `monospace`
- **Sizes:** scaled with `clamp()` for 1080p → 4K adaptation
- Example: `font-size: clamp(1rem, 1.5vw, 2rem)`

### Game board background
- Subtle dot-pattern or grid on `#1a211a` background
- No distracting gradients or textures

### Animations

| Event | Animation |
|---|---|
| Game start | Pieces "scatter" randomly onto the board |
| Piece snap | Short pulse + glow (`#4ade80`) |
| Game completion | Confetti / fireworks (`canvas-confetti`) + image fade-in |
| Button hover | Scale `1.02` + subtle glow |

### UX Principles

- Screen priority: 1080p+, 4K TV
- Large buttons and interactive elements (TV-friendly + child-friendly)
- No registration or login — instant play
- Language: **English (EN)**

---

## 11. Responsiveness and 4K TV

- Canvas uses `vw`/`vh` units to fill the screen
- `window.devicePixelRatio` applied when drawing on canvas (sharp on 4K/Retina)
- Game layout:
  - **Desktop 1080p:** central game board, HUD in corner
  - **4K TV:** fullscreen mode via `Fullscreen API`, HUD scaled up
- CSS breakpoints: `1024px`, `1440px`, `2560px`, `3840px`

---

## 12. Project Structure

```
puzzle-master/
├── .eslintignore                 # ESLint ignore rules
├── .eslintrc.js                  # ESLint configuration
├── .gitignore                    # Git ignore rules
├── .nvmrc                        # Node.js version pin (22.x) — created during project initialization
├── prettier.config.js            # Prettier formatting configuration
├── tsconfig.json                 # TypeScript compiler options
├── src/
│   ├── app/
│   │   ├── page.tsx                  # Start screen
│   │   ├── game/
│   │   │   └── page.tsx              # Game view
│   │   └── layout.tsx
│   ├── components/
│   │   ├── ui/
│   │   │   ├── Button.tsx
│   │   │   ├── Modal.tsx             # Reusable modal (preview, give up)
│   │   │   └── ConfirmDialog.tsx     # "Give Up" confirmation modal
│   │   ├── puzzle/
│   │   │   ├── PuzzleBoard.tsx       # Main canvas (react-konva Stage)
│   │   │   ├── PuzzlePiece.tsx       # Konva Image with drag/snap logic
│   │   │   └── PuzzlePreview.tsx     # Mini-preview + full-screen modal
│   │   ├── hud/
│   │   │   ├── Stopwatch.tsx         # MM:SS stopwatch
│   │   │   ├── PieceCounter.tsx      # X / N placed
│   │   │   └── GameHUD.tsx           # HUD container
│   │   └── screens/
│   │       ├── StartScreen.tsx
│   │       ├── ImagePicker.tsx       # Image selection (predefined + upload)
│   │       ├── DifficultyPicker.tsx
│   │       └── WinScreen.tsx         # Win screen + confetti
│   ├── hooks/
│   │   ├── useGame.ts                # Main game state
│   │   ├── usePuzzle.ts              # Snap logic, placed count
│   │   ├── useStopwatch.ts           # Stopwatch
│   │   ├── useImageLoader.ts         # File + URL loading
│   │   └── useLocalStorage.ts        # Save/load game state
│   ├── lib/
│   │   ├── puzzle/
│   │   │   ├── slicer.ts             # Split image into pieces
│   │   │   ├── shuffler.ts           # Random piece placement
│   │   │   ├── snap.ts               # Snap logic with tolerance
│   │   │   └── grid.ts               # Grid calculation (cols/rows)
│   │   └── image/
│   │       ├── loader.ts             # FileReader + fetch→Blob
│   │       └── validator.ts          # Format/size validation
│   ├── data/
│   │   └── puzzles.ts                # Predefined image metadata
│   ├── types/
│   │   └── index.ts                  # PuzzleImage, GameConfig, PuzzlePiece, GameState
│   └── styles/
│       └── globals.css               # CSS custom properties (design tokens)
├── public/
│   └── puzzles/                      # Predefined puzzle images (.webp)
├── tests/
│   ├── unit/                         # Vitest: slicer, snap, grid, shuffler
│   └── e2e/                          # Playwright: full gameplay flow
└── .github/
    └── workflows/
        └── ci.yml                    # lint → test → build
```

---

## 13. Configuration Files

### `prettier.config.js`

```js
module.exports = {
  bracketSpacing: true,
  semi: true,
  trailingComma: 'all',
  printWidth: 80,
  tabWidth: 2,
  endOfLine: 'lf',
  singleQuote: true,
  arrowParens: 'always',
};
```

### `.eslintrc.js`
Use the **default Next.js ESLint config** generated by `create-next-app` — extends `next/core-web-vitals`. No custom rules beyond what the scaffold produces.

### `.eslintignore`
Use the **default** (ignore `node_modules`, `.next`, `out`, `dist`).

### `tsconfig.json`
Use the **default** generated by `create-next-app` with `strict: true` (already the default in Next.js 16 scaffold). Do not add custom paths beyond the `@/*` alias set during initialization.

### `.gitignore`
Use the **default** generated by `create-next-app` (covers `node_modules`, `.next`, `.env*.local`, etc.).

---

## 14. MVP Feature Checklist

### Must have (v1.0)
- [ ] Start screen with "Start" button
- [ ] Image selection: predefined + upload from file + upload from URL
- [ ] Difficulty selection (4 levels)
- [ ] Chaotic random piece scatter at game start
- [ ] Piece drag & drop (react-konva)
- [ ] Snap-on-drop with tolerance (15–20%), no snap hint while dragging
- [ ] Piece locked after snapping
- [ ] Stopwatch (MM:SS) visible in HUD
- [ ] Piece counter (X / N placed) in HUD
- [ ] Mini image preview in corner + full-screen modal on click
- [ ] "Give Up" button with confirmation modal
- [ ] Continuous progress autosave to localStorage
- [ ] Game resume after page refresh (predefined images only)
- [ ] Win screen: time + image preview + confetti animation + "Play again" button
- [ ] Responsive: 1080p+, 4K

### V2 (post-MVP)
- [ ] Sound effects and background music
- [ ] Piece rotation (optional advanced mode)
- [ ] Best times per difficulty level (localStorage)
- [ ] Enhanced intro animations

### Backlog
- [ ] PWA (offline play)
- [ ] Share completed puzzle (Screenshot API)
- [ ] Multiplayer mode (WebSockets)

---

## 14. Testing

| Type | Tool | Scope |
|---|---|---|
| Unit | Vitest | `slicer`, `snap`, `grid`, `shuffler`, data models |
| Component | React Testing Library | `ImagePicker`, `DifficultyPicker`, `Modal`, `ConfirmDialog` |
| E2E | Playwright | Start → pick image → pick difficulty → solve → win |
| E2E | Playwright | Upload user image from file and from URL |
| E2E | Playwright | Give up flow (modal + game reset) |

---

## 15. Implementation Recipes (for the agent)

### [RECIPE] Adding a new predefined image
1. Save the image as `.webp` in `/public/puzzles/<name>.webp`
2. Add an entry in `/src/data/puzzles.ts`:
   ```typescript
   { id: 'unique-id', title: 'Title', category: 'animals', orientation: 'landscape', width: 1920, height: 1080 }
   ```
3. The image will automatically appear in `ImagePicker`

### [RECIPE] Changing snap tolerance
1. Open `/src/lib/puzzle/snap.ts`
2. Change the `SNAP_TOLERANCE_RATIO` constant (default `0.175` = 17.5% of piece size)

### [RECIPE] Project initialization (first build)
1. Scaffold the app: `npx create-next-app@latest . --typescript --eslint --app --src-dir --import-alias "@/*"`
2. Create `.nvmrc` in the project root with the Node.js version required by Next.js 16+:
   ```
   echo "22" > .nvmrc
   ```
3. Install puzzle engine: `npm install react-konva konva canvas-confetti`
4. Install dev tools: `npm install -D vitest @testing-library/react playwright`
5. Commit `.nvmrc` together with the initial scaffold

### [RECIPE] Adding a new difficulty level
1. Add an entry to `DIFFICULTY_LEVELS` in `/src/data/difficulties.ts`
2. Update the `difficulty` union type in `/src/types/index.ts`
3. Add a card in `DifficultyPicker.tsx`

### [RECIPE] Piece shape generation
1. At game start, generate a random `shapeSeed` (e.g. `Math.random() * 0xFFFFFFFF | 0`) and store it in `GameConfig`
2. In `src/lib/puzzle/slicer.ts`, use a seeded PRNG (e.g. a simple mulberry32) initialized with `shapeSeed`
3. For every shared edge in the grid, draw a once: `tab` or `blank` — the opposite piece always gets the mirror value
4. The resulting SVG/canvas clip path is applied to each `PuzzlePiece` before rendering
5. **Never use a fixed seed or pre-baked shape set** — shapes must differ between sessions

### [RECIPE] Keeping README.md up to date
- **README.md MUST be updated whenever any of the following changes:**
  - Technology stack (framework versions, new/removed dependencies)
  - Application architecture or project structure
  - Game mechanics or user-facing features
  - Environment requirements (Node.js version, `.nvmrc`, etc.)
  - Build, run, or deployment commands
- Treat `README.md` as the single source of truth for anyone setting up or understanding the project from scratch
- The agent must update `README.md` as part of the same commit/PR that introduces the change — never leave it out of sync

### [RULE] Code quality & self-review
- **After writing any code, the agent MUST review it before finishing** — check for correctness, edge cases, and unintended side effects
- Code must be **concise and easy to maintain**: no unnecessary abstractions, no over-engineering, no duplicated logic
- Prefer simple, readable solutions over clever ones
- Every function/component should have a single, clear responsibility
- If a piece of code is hard to understand at a glance, it must be simplified or documented

---

*Cookbook v2.0 — complete, ready for implementation*
*Stack: Next.js + TypeScript + react-konva | Hosting: Netlify | Testing: Vitest + Playwright*
