# Focus Desk

**A calm pomodoro timer with a plan behind it.** Focus Desk combines a focus timer, a daily task list, a weekly planner and a course tracker in one installable web app. It works offline, and all your data stays on your device.

**Open the app:** https://hmnafidr.github.io/Focus-Desk_Pomodoro_PWA/

<p align="center">
  <img src="screenshots/timer.jpg" width="240" alt="Focus timer with a ring, mode switch and a running corgi">
  <img src="screenshots/tasks.jpg" width="240" alt="Today's tasks with session dots, times and edit buttons">
  <img src="screenshots/progress.jpg" width="240" alt="Progress page with a weekly ring gauge and streaks">
</p>

## Why Focus Desk

Most pomodoro apps are only a timer. Most planners never tell you what to do *right now*. Focus Desk connects the two:
open it, see today's tasks, tap one, start the timer. Each finished session is logged against that task, so your daily
list, your weekly progress and your streaks all update on their own.

The design is deliberately quiet: one primary action per screen, soft colours, large type and no clutter. That makes it a good
fit for anyone who finds busy productivity tools distracting.

## Features

**Today**
- Pomodoro timer with Focus, Short break and Long break modes (25 / 5 / 15 minutes by default, all adjustable).
- Cycle dots that count down to the next long break, and a running total of focus time left today.
- Today's task list. Each task shows its start time, number of sessions and a link to its course if it has one.
- Tap a task to focus on it. Tick it off when done, or edit it just for today.
- An animated corgi keeps you company while the timer runs.

**Progress**
- A weekly ring gauge: sessions done out of sessions planned this week.
- Day streak, best streak and completed days.
- A month calendar that marks full and partial days. Tap a day to see or add its tasks.
- A learning tracker. Drag courses, books and videos to set priority, and drag a slider to set how far through each one you are.

**Plan**
- A week view of every planned task, plus a roadmap view when the built-in template is on.
- One-off and repeating tasks. Pick a course when adding a task and its name, link and category fill in automatically.

**Learn**
- Your learning list: courses, books, videos, articles or anything else, each with a type, author or teacher, link and progress.
- Pick an item when adding a task and its name, link and category fill in.

**App**
- **Installable** on Android, iPhone, iPad, Windows, macOS and ChromeOS, with its own icon and window.
- **Works offline** once opened. A service worker caches the app and its font.
- **Notifications** when a focus session or break ends (after you allow them).
- **Backup** to a file and restore from a file, or copy and paste a backup as text.
- **First-run setup:** start blank, or start from an 8-week sample plan with placeholder courses, books and tasks that you rename to fit your goal. Then set your start date and daily start times.

## Install it

| Device | How |
| --- | --- |
| Android (Chrome) | Open the link, then tap **Install app** in the menu, or use **Settings → App → Install Focus Desk**. |
| iPhone / iPad (Safari) | Open the link, tap **Share**, then **Add to Home Screen**. |
| Windows / macOS (Chrome, Edge) | Click the install icon in the address bar, or use **Settings → App → Install Focus Desk**. |

On iPhone and iPad, notifications need iOS 16.4 or later and the app added to the Home Screen. iOS pauses web apps
in the background, so a notification may only appear when you reopen the app. The timer itself is always correct,
because it counts from a saved end time rather than ticking in the background.

## Privacy

There is no account, no server and no analytics. Everything is saved in your browser's local storage on your device.
Clearing your browser data deletes it, so use **Settings → Backup** now and then. The app only loads two things from the
internet: the Plus Jakarta Sans font from Google Fonts, and the lottie-web animation library from cdnjs. Both are cached for offline use.

## How it was built

Focus Desk was designed and built through a conversation with **Claude Code**, Anthropic's AI coding agent, working from a
product brief and a visual reference. The process was iterative: describe a change, let Claude patch and rebuild the app,
review it in a browser preview at phone and desktop sizes, then refine.

**Stack.** No framework, no bundler and no npm. The whole app is one HTML file of plain HTML, CSS and JavaScript:

- **UI:** semantic HTML, CSS custom properties for the palette, CSS grid and flexbox, and native `<dialog>` for sheets.
- **State:** a single JavaScript object, saved as JSON to `localStorage` on every change. On load, older saved data is upgraded to the current shape.
- **Planning:** the template plan is plain data in `plan/sample.js` (phases, days, sessions, categories, learning items). Each day's list is computed by combining the template with your one-off tasks, repeating tasks and edits for that day. Swap in your own plan file to ship a different template.
- **Animation:** a Lottie corgi, rendered by `lottie_light`. The animation JSON is inlined at build time.
- **PWA:** a web app manifest, generated icons and a small service worker. The page is fetched from the network first, so updates arrive quickly; the font, library and icons are served from the cache first.

**Build.** Two small Python scripts turn the one source file into two outputs:

| Script | Output | For |
| --- | --- | --- |
| `tools/build.py` | `index.html` | A Claude artifact build that runs inside Claude (not included in this repo) |
| `tools/build_pwa.py` | `docs/` | This installable web app, served by GitHub Pages |

`build_pwa.py` inlines the animation, adds the manifest and service worker, generates the icons with Pillow and sets
`window.FD_PWA = true`. That flag turns on the first-run setup, the Install button, notifications and file backup.

**Change history.** Each design iteration was applied as a small Python patch script that makes exact, asserted text
replacements to `src.html`, so every change was reviewable and repeatable. In order, the iterations added task
editing, course auto-fill, a timer fix, the course tracker, three Progress page redesigns, and finally the PWA.

## Project layout

| Path | What it is |
| --- | --- |
| `src.html` | **The source.** HTML, CSS and JS in one file, with `__PLAN__` and `__CORGI__` placeholders filled in at build time. |
| `plan/sample.js` | The sample plan template: placeholder phases, daily tasks and learning items. |
| `corgi.json` | The corgi Lottie animation. |
| `docs/` | The built web app that GitHub Pages serves. Generated. |
| `tools/build.py`, `tools/build_pwa.py` | Build scripts. |
| `PRD.md` | Product requirements document. |
| `screenshots/` | Images used in this README. |

## Develop locally

Requires Python 3 and Pillow (`pip install pillow`).

```bash
python tools/build_pwa.py          # rebuild docs/
python -m http.server 8765         # then open http://localhost:8765/docs/
```

Edit `src.html`, rebuild, check it in the browser, then commit and push. GitHub Pages redeploys `docs/` from `main`.
Service workers only run on `localhost` or HTTPS.

## Credits

- Corgi animation by Hùng Hoàng on LottieFiles, used under the Lottie Simple License.
- [lottie-web](https://github.com/airbnb/lottie-web) by Airbnb (MIT).
- [Plus Jakarta Sans](https://fonts.google.com/specimen/Plus+Jakarta+Sans) (SIL Open Font License).
- Visual direction inspired by soft, warm "daily productivity" mobile concepts on Dribbble.
