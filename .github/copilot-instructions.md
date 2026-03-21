# AI Coding Assistant Instructions for LR Timer

## Project Overview
LR Timer is a React and TypeScript timer app for Lineage Remastered spawn tracking.
The current product centers on four views:
- Clock: Analog and digital clock display.
- Timeline: Daily spawn timeline list across multiple periods.
- Countdown: Circular progress countdown for the selected period.
- Settings: Base time, offset, notification, and theme settings.

## Current Architecture
- Framework: React 19 + Vite 7 (TypeScript project).
- Styling: Tailwind CSS + CSS variables in src/index.css.
- State management: React Context via TimerProvider and useTimerContext.
- Utilities:
  - src/utils/timeUtils.ts for time formatting and spawn calculations.
  - src/utils/alarmSounds.ts for Web Audio API sound playback and preview.
- Hook:
  - src/hooks/useScheduledTimer.ts for scheduled countdown state updates.
- PWA:
  - vite-plugin-pwa configured in vite.config.ts.

## Key Domain Rules

### Spawn and Time Calculations
- Treat calculations as cycle-based logic; keep behavior consistent with existing utility functions.
- For spawn tables and countdown views, reuse calculateSpawnTimes from src/utils/timeUtils.ts.
- For target time conversions, use calculateTargetTimeInSeconds and getCurrentTimeInSeconds.
- Prefer utility functions over duplicating inline date math in components.

### Countdown Progress Rules
- Circular progress has three display modes:
  - Normal mode for above 15 minutes.
  - Warning mode in the last 15 minutes.
  - Critical mode in the last 10 seconds (seconds-only display and pulse animation).
- Preserve this behavior when touching src/components/CircularProgress.tsx.

### Settings and Persistence
- Global settings live in TimerContext and are persisted to localStorage.
- Keep setting keys backward compatible where possible:
  - defaultAlarmType
  - enableNotifications
  - theme
  - activePeriod
  - spawnBaseTime
  - spawnOffset
  - analogMode
- If you add new settings, merge them with defaults in loadSettings to avoid migration regressions.

### Audio and Notification Behavior
- Alarm sounds are generated with Web Audio API (no bundled audio files).
- Supported sound types: beep, low, phone, pulse, ascending.
- Preview playback should remain stoppable and avoid leaking timers/intervals.
- Always guard for unavailable AudioContext and fail gracefully.

## Development Workflow
- Dev server: npm run dev
- Build: npm run build
- Preview: npm run preview
- Lint JS/TS: npm run lint
- Lint CSS: npm run lint:css
- Tests: npm run test
- Watch tests: npm run test:watch
- Coverage: npm run test:coverage

## Testing Expectations
- When changing timing logic, update and run relevant tests in:
  - src/utils/timeUtils.test.ts
  - src/hooks/useScheduledTimer.test.ts
  - src/hooks/useScheduledTimer.notifications.test.ts
- When changing progress rendering behavior, validate src/components/CircularProgress.test.tsx.

## Editing Guidance
- Prefer focused changes in existing files instead of broad rewrites.
- Keep comments in English and explain intent (why), not obvious mechanics (what).
- Preserve existing naming and component boundaries unless a refactor is required by the task.
- Follow existing Tailwind and CSS variable conventions from src/index.css.
- Keep SVG-based UI behavior stable for clock and progress components.

## HMR and Runtime Notes
- Vite HMR is enabled; code changes should reflect immediately in dev mode.
- When user runs npm run dev, do not suggest manual browser reload unless HMR is actually broken.

## Commit Message Guidelines
- Format: <type>: <subject>
- Allowed types: feat, fix, docs, style, refactor, test, chore
- Provide a one-line summary (max 50 chars). followed by a blank line and then a detailed body if necessary.
- Body: List ONLY the **most significant** logical changes as bullet points.
- **Constraint: Maximum 3 bullet points.** Combine minor changes into one if necessary.
- Focus on the "what" and "why" of the feature/algorithm, not individual file changes.
- Language: English (Imperative mood).
