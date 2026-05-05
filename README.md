# HydroQuest

A gamified water intake tracker that turns daily hydration into an RPG-like experience. Built with React, TypeScript, and Vite.

## Features

- **XP & Leveling System**: Earn XP for every sip. Level up as you maintain good hydration habits.
- **Achievements**: Unlock 12 unique badges including streaks, volume milestones, and timing-based achievements.
- **Streak Tracking**: Build and maintain daily hydration streaks.
- **Drink Log**: Keep a history of your last 100 water entries with timestamps and XP gained.
- **Customizable Goals**: Set your own daily water goal (ml), cup size, and reminder intervals.
- **Animated UI**: Smooth animations powered by Framer Motion with a glassmorphism dark theme.
- **Local Storage Persistence**: Your progress is saved locally and survives page refreshes.

## Tech Stack

| Category | Technology |
|----------|-----------|
| Framework | React 18 |
| Language | TypeScript |
| Build Tool | Vite 5 |
| Styling | Tailwind CSS 3 |
| Animations | Framer Motion |
| Icons | Lucide React |
| State Management | Custom React hooks + localStorage |

## Getting Started

### Prerequisites

- Node.js 18+ and npm

### Installation

1. Clone the repository:

```bash
git clone <your-repo-url>
cd pink-albatross
```

2. Install dependencies:

```bash
npm install
```

3. Start the development server:

```bash
npm run dev
```

The app will be available at `http://localhost:5173` (or the next available port).

## Available Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start the Vite development server |
| `npm run build` | Type-check and build for production |
| `npm run preview` | Preview the production build locally |
| `npm run lint` | Run ESLint on all TypeScript/TSX files |

## Project Structure

```
src/
├── components/
│   ├── AchievementGrid.tsx   # Displays achievement badges
│   ├── DrinkButton.tsx       # Button to log a drink
│   ├── DrinkLog.tsx          # History of water entries
│   ├── ReminderTimer.tsx     # Reminder interval settings
│   ├── SettingsPanel.tsx     # Goal, cup size, and name settings
│   ├── StatsBar.tsx          # Streak, total, and today's stats
│   ├── UnlockModal.tsx       # Modal for new unlocks/level ups
│   ├── WaterBottle.tsx       # Animated water bottle visualization
│   └── XPBar.tsx             # XP progress and level display
├── store/
│   └── useGameStore.ts       # Game state, logic, and localStorage persistence
├── App.tsx                   # Main app with tab navigation
├── main.tsx                  # Entry point
└── index.css                 # Global styles, Tailwind, and utility classes
```

## Achievements

| Badge | Description |
|-------|-------------|
| First Drop | Log your first drink |
| Daily Hero | Complete your daily goal |
| On a Roll | Maintain a 3-day streak |
| Week Warrior | Maintain a 7-day streak |
| Hydration Master | Maintain a 30-day streak |
| Apprentice Hydrator | Reach level 5 |
| Water Wizard | Reach level 10 |
| Litre Legend | Drink 10L total |
| Ocean Drinker | Drink 100L total |
| Early Bird | Log water before 8am |
| Night Owl | Log water after 10pm |
| Overachiever | Drink 150% of your daily goal |

## XP System

- **1 XP per 10ml** of water logged
- **+50 XP bonus** for completing your daily goal
- **XP scales per level**: `100 * 1.3^(level - 1)`

## License

MIT
