# Project memory

## Product intent & audience

- MyConsistency — a habit/task consistency tracker (streaks, progress insights, daily focus). MERN app; this project scope is the Frontend React client only.
- User goal: professional, responsive UI refresh — improved Login, new Dashboard — without altering app logic or backend.

## Brand personality & voice

- Product name is "MyConsistency" (was previously branded "Tasky" — corrected). Professional, motivational tone; brand panel uses product highlights (streak tracking, progress insights, privacy) and motivational quotes.

## Visual design & UX direction

- Light/dark theme via CSS variables; violet/blue accent palette.
- Fonts: DM Sans + Manrope.
- Login: split-card layout (`AuthFrame` shared by Login/Register/ForgotPassword) — form side with labeled fields, modern focus states, "Remember me" row; polished dark brand/stats panel replaced the earlier busy SVG illustration.
- Dashboard: card-based composition under `src/components/dashboard/` — greeting header with date, hero card (next task + completion ring), four KPI cards (tasks, completed, focus hours, streak) with trend badges, weekly consistency area chart (Recharts), "Today's focus" check-off list, goal-progress and habit-streak panels.
- Responsive: stat cards → two columns on tablet, single-column stack on mobile.

## Decisions, constraints & rationale

- Work ONLY in `Frontend/` folder; `Backend/` is off-limits.
- Preserve existing React 19 + Vite + JavaScript + SCSS setup and folder structure; no new project.
- All styling currently lives in one global stylesheet (SCSS files exist but empty); new styles were appended there to match existing patterns.
- Reusable components with `lucide-react` + `recharts` (both preinstalled; no new deps).
- Dashboard uses dummy data isolated in one file for easy future swap to real backend data; existing "today's tasks" real-data actions preserved.
- Same routes and auth flow kept; AuthFrame reuse means Register/ForgotPassword inherit restyled panel.

## Open questions & assumptions

- Assumed dummy data can fully replace real-data dashboard panels for now; wiring to real API endpoints is a future step.
- Register/ForgotPassword pages were not individually redesigned — they inherit the shared frame; may need dedicated polish later.