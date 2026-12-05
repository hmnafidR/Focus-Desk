# Focus Desk: Product Requirements Document

| | |
| --- | --- |
| **Product** | Focus Desk, a pomodoro timer and planner (installable web app) |
| **Status** | v4.5 shipped. This document describes the current product and what comes next. |
| **Platforms** | Any modern browser. Installable as a PWA on Android, iOS/iPadOS, Windows, macOS and ChromeOS. |

---

## 1. Summary

Focus Desk is a calm, single-purpose productivity app. It connects a **pomodoro timer** to a **learning list**: the courses, books and other
items the user wants to work through, each set to the weeks it belongs to. Every item shows up on Today on each day of its
weeks. The user opens the app, sees today's tasks, taps one and starts focusing. Every finished session is recorded against that task, so daily lists, weekly progress and streaks update without
any extra bookkeeping.

The product is private by design: no accounts, no servers, no tracking. All data lives on the user's device.

## 2. Problem

People who use timers to focus face a gap between *planning* and *doing*:

- **Timers don't know the plan.** Standalone pomodoro apps count minutes but don't know what the minutes were for. Progress is invisible.
- **Planners don't start the work.** To-do and study apps list tasks but don't help the user begin one, and staying on track takes manual updating.
- **Busy tools add friction.** Dense dashboards, notification badges and feature-heavy UIs work against concentration, especially for people who are easily distracted.
- **Long-term goals are hard to pace.** Learners on multi-month goals (a course load, a certification, a portfolio) struggle to turn them into a daily rhythm.
- **Privacy and lock-in.** Many productivity apps need an account and keep personal data on their servers.

## 3. Goals and non-goals

**Goals**
1. Get the user from opening the app to a running focus session in **two taps**.
2. Make progress **automatic**: completing sessions updates tasks, days, weeks, streaks and each learning item's % complete.
3. Turn a long-term plan into a **sustainable daily rhythm** of a few sessions per day.
4. Keep the interface **calm, legible and symmetrical**, with one clear primary action per screen.
5. Work **offline and installed** on phones and desktops, with **no account**.

**Non-goals (for now)**
- Team or shared workspaces, social features or leaderboards.
- Cloud sync across devices. Moving data between devices is done with backup and restore.
- Full project management: subtasks, dependencies, deadlines and assignees.
- Calendar integration.
- Gamification beyond simple streaks.

## 4. Target users

| Persona | Need | How Focus Desk helps |
| --- | --- | --- |
| **The self-directed learner**: working through online courses alongside a job | A daily study rhythm and visible progress across several courses | Learning list (courses, books, videos, articles) with links and weeks; each item becomes a daily task, its % complete fills in from sessions (adjustable by hand), and unfinished items carry over; weekly ring gauge |
| **The easily distracted professional** | Fewer decisions and fewer visual triggers while working | One primary action per screen, a large timer and a quiet palette; while the timer runs only the timer stays on screen and the other tabs lock |
| **The student** | Short, repeatable study blocks and a sense of momentum | Pomodoro cycles, day streaks, and a calendar of full and partial days |
| **The privacy-conscious user** | Productivity tooling without accounts or tracking | Local-only storage, no sign-up, works offline |

## 5. Product principles

1. **Start, don't plan.** The timer is the home screen; planning supports it.
2. **One primary action per screen.** Everything else is secondary and visually quieter.
3. **Progress is a by-product.** The user never has to log anything by hand to see where they stand.
4. **Forgiving, not punishing.** Missing a day resets a streak, but nothing nags. A day's tasks can be edited for that day only without changing the Learn list.
5. **Calm by default.** Warm neutral colours, generous spacing, no badges and no red alerts.
6. **The user owns the data.** Local storage, plain-JSON backups, no lock-in.

## 6. Scope and requirements

Priority: **P0** = needed for the core experience · **P1** = important · **P2** = nice to have. Status: ✅ shipped · 🔜 planned.

### 6.1 Timer (Today)

| ID | Requirement | Priority | Status |
| --- | --- | --- | --- |
| T1 | Focus, Short break and Long break modes, with adjustable lengths (default 25 / 5 / 15 min) | P0 | ✅ |
| T2 | Start/pause, reset and skip controls; pause responds on the first tap | P0 | ✅ |
| T3 | Timer counts from a saved end time, so it stays correct across tab switches, sleep and reloads | P0 | ✅ |
| T4 | ~~Cycle indicator under the controls~~ Removed to keep Today clean; cycles are still counted, so a long break follows every fourth session | — | Removed |
| T5 | A task can be chosen as the session's focus; finished sessions are credited to it | P0 | ✅ |
| T6 | Sound at the end of a session; system notification in the installed app | P1 | ✅ |
| T7 | While the timer runs (focus or break), only the ring, time, task name, corgi and controls show. The task list is removed, the date and mode switch keep their space, the phone tab bar turns transparent, and other tabs are locked until the timer is paused | P1 | ✅ |
| T8 | Light ambient animation (corgi) that runs with the timer | P2 | ✅ |
| T9 | The header shows only today's date (no week number) | P2 | ✅ |

### 6.2 Tasks and plan

| ID | Requirement | Priority | Status |
| --- | --- | --- | --- |
| P1 | Today's list is built from the Learn items whose weeks include today (one 25-minute session each by default), plus repeating tasks, one-off tasks and today-only edits | P0 | ✅ |
| P2 | Each task has a name, start time, number of sessions, category and optional link | P0 | ✅ |
| P3 | Add a task as "Own task" or "From a course"; choosing a course fills in its name, link and category | P1 | ✅ |
| P4 | Edit or delete a task for one day only, with undo | P1 | ✅ |
| P5 | ~~Separate Plan tab (week and roadmap views)~~ Removed: the app keeps three tabs (Today, Progress, Learn); the day's plan lives on Today and the calendar on Progress | — | Removed |
| P6 | Duration estimate including breaks ("1 h 40 m of focus left") | P2 | ✅ |
| P7 | Nothing is scheduled before the plan start date | P0 | ✅ |
| P8 | A Learn item's weeks are written as "Weeks 1 to 2" or "Week 3"; an item with no weeks shows every day. Weeks count from the plan start date | P0 | ✅ |

### 6.3 Progress

| ID | Requirement | Priority | Status |
| --- | --- | --- | --- |
| G1 | Weekly ring gauge: sessions done out of sessions planned, with a plain-language summary | P0 | ✅ |
| G2 | Day streak, best streak and number of completed days | P1 | ✅ |
| G3 | Month calendar with full and partial markers; selecting a day shows and edits its tasks | P1 | ✅ |
| G4 | Learning tracker listing everything in Learn (and saying so): drag (or arrow keys) to set priority, slider for % complete, edit button | P1 | ✅ |
| G5 | Progress fills in from sessions done on the item's daily task (sessions done ÷ one session per day in its weeks); the slider adjusts it by hand, and later sessions add on top of the adjustment. Items without weeks are tracked by hand only | P1 | ✅ |
| G6 | Carry-over: an item still under 100% after its last week stays on Today ("Carried over from Weeks 1 to 2") and is marked Overdue in Learn and the tracker. At 100% it is marked Done and leaves Today from the next day; past days are not changed | P1 | ✅ |

### 6.4 Learn

| ID | Requirement | Priority | Status |
| --- | --- | --- | --- |
| L1 | Learning list of courses, books, videos, articles and other items, each with a type, author or teacher, link, category and weeks; add, edit and remove any item, including sample items, with undo | P1 | ✅ |
| L2 | Project briefs, shown only when the active template defines projects (the public sample plan has none) | P2 | ✅ |

### 6.5 Setup, settings and data

| ID | Requirement | Priority | Status |
| --- | --- | --- | --- |
| S1 | First-run setup: choose **Start blank** or the **2-week sample plan** (one placeholder course and one placeholder book, both for weeks 1 to 2), then set the start date and weekday/weekend start times | P0 | ✅ |
| S2 | Settings save as soon as they change, with visible confirmation | P0 | ✅ |
| S3 | Template can be turned on or off later without losing the user's own tasks and courses | P1 | ✅ |
| S4 | Backup: download to a file, restore from a file, and copy/paste as text | P0 | ✅ |
| S5 | Older saved data is upgraded automatically on load | P0 | ✅ |
| S6 | Appearance: System, Light or Dark, applied before the first paint | P1 | ✅ |

### 6.6 Installable app (PWA)

| ID | Requirement | Priority | Status |
| --- | --- | --- | --- |
| W1 | Web app manifest, standard and maskable icons, standalone display | P0 | ✅ |
| W2 | Service worker: app works fully offline after the first visit; updates arrive on next launch | P0 | ✅ |
| W3 | In-app Install button where the browser supports it; Add to Home Screen instructions on iOS | P1 | ✅ |
| W4 | Opt-in notifications at the end of each session or break | P1 | ✅ |

## 7. Key user flows

**First run**
1. Open the link → welcome sheet.
2. Choose *Start blank* or *Sample plan* → pick a start date and daily start times → **Get started**.
3. The Today screen shows the date, the timer and, if the sample plan is chosen, today's tasks (the course and the book).

**A focus session**
1. Today → tap a task (it becomes the session's focus) → **Play**.
2. The timer runs; everything except the timer is hidden and the other tabs lock until the user pauses. At zero: a sound, a notification in the installed app, and the session is logged.
3. The task's session dots fill in. The app moves to a break; after four sessions, a long break.

**Planning what to learn**
1. Learn → **+ Add** → type, title, link and weeks (for example "Weeks 1 to 2").
2. The item appears on Today every day in those weeks, and in the Progress tracker.
3. Edit or remove it at any time; removing offers undo.

**Adjusting today**
1. Tap the pencil on a task → change the time, duration or name (today only) or delete it (with undo).
2. **+ Add** → "Own task", or "From a course" with the details filled in automatically.

**Reviewing progress**
1. Progress → weekly ring and streaks at a glance.
2. Tap a calendar day → see that day's tasks and add to them.
3. Watch each item's % rise as its sessions are done; drag to reorder priorities, or slide to correct a % by hand.

**Moving to a new device**
1. Settings → **Download backup file** on the old device.
2. Open the app on the new device → Settings → **Restore from file**.

## 8. Data model (local)

All state is one JSON object in `localStorage` (`focusdesk.v1`). Main fields:

| Field | Meaning |
| --- | --- |
| `start`, `wkt`, `wet` | Plan start date; weekday and weekend start times |
| `set` | Timer lengths in minutes `{f, s, l}` |
| `tpl` | Whether the built-in sample plan is on |
| `theme` | Appearance: system, light or dark |
| `done`, `tp` | Sessions completed per day and per task |
| `log` | Focus sessions logged per day |
| `ct`, `rt` | One-off and repeating tasks the user added |
| `ov` | Today-only edits and hides, keyed by date and task |
| `cc`, `cov`, `cpr`, `cpo`, `co` | User learning items (with type and weeks), edits to or removals of sample items, manual %, manual adjustment on top of automatic progress (with the date it was set), priority order |
| `notif` | Notification opt-in |

The sample plan is static data in the app. Each day's list is computed from the Learn items and the user's tasks, never stored.

## 9. Non-functional requirements

Performance and accessibility figures below are targets, not audited results.

| Area | Requirement |
| --- | --- |
| **Privacy** | No accounts, no backend, no analytics. Only the font (Outfit) and animation library are fetched from public CDNs, and both are cached. |
| **Offline** | Every feature works without a connection after the first load. |
| **Performance** | One HTML file of about 200 KB with no framework. Interactive in under 1 s on a mid-range phone after the first load. |
| **Accessibility** | Semantic HTML and labelled controls; keyboard reordering for the course list; visible focus rings; text contrast at WCAG AA. |
| **Responsive** | Designed for 375 px phones and up to wide desktops, with no horizontal scrolling. Bottom tab bar on phones. |
| **Resilience** | Corrupt or partial saved data is repaired on load. A failed restore leaves current data untouched. |
| **Maintainability** | One source file; every change is a scripted, asserted patch; builds are reproducible with Python. |

## 10. Success measures

Because the app collects no data, success is judged by what the user sees on their own device and by qualitative feedback,
not by telemetry:

- **Time to first focus:** under 10 seconds from opening the app to a running timer.
- **Plan adherence:** the share of planned weekly sessions completed (shown in the app's own ring gauge).
- **Retention proxy:** streak length and completed days over 4 weeks of use.
- **Install rate:** share of returning users who install the app (from GitHub feedback and issues).
- **Qualitative:** users describe the app as "calm", "simple" and "easy to start".

## 11. Risks and mitigations

| Risk | Mitigation |
| --- | --- |
| Browser storage is cleared, so data is lost | Prominent backup to file; future: a reminder to back up |
| iOS pauses background web apps, so notifications arrive late | Timer stays accurate from saved end times; documented in the README; future: scheduled notifications where supported |
| A sample plan doesn't match the user's goal | Placeholders are clearly labelled and fully editable; blank start is offered at first run; the template can be switched off at any time |
| Service worker serves a stale version | The page is fetched network-first; the cache name changes with every build |
| A single large source file gets hard to change | Scripted patches with asserted replacements; possible later split into modules |

## 12. Roadmap

| Next | Later | Exploring |
| --- | --- | --- |
| Custom templates: build your own multi-week plan, and import or export it | Optional encrypted sync (bring your own storage) | Ambient sounds while focusing |
| Weekly review screen (what went well, what to carry over) | Focus statistics by category and course | Calendar (ICS) export of the plan |
| Backup reminder after N days | Sessions per day set on each Learn item | Home-screen widget / shortcuts |
| Localisation of dates and copy | Shareable read-only progress card | |

## 13. Open questions

1. Should custom templates be shareable as files, so people can swap study plans?
2. Should a Learn item carry its own daily session count instead of one session by default?
3. Should streaks allow a "rest day" so one missed day doesn't reset them?
4. What is the right default for daily session count in a blank plan?
