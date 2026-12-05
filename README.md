# Focus Desk

**A calm pomodoro timer with a plan behind it.** Focus Desk combines a focus timer, a daily task list built from what you want to learn, and a progress tracker in one installable web app. It works offline, and all your data stays on your device.

**Open the app:** https://hmnafidr.github.io/Focus-Desk/

<p align="center">
  <img src="screenshots/timer.jpg" width="170" alt="Today: the date, the focus ring with the chosen task, the corgi and the controls">
  <img src="screenshots/focus-dark.jpg" width="170" alt="Dark mode while the timer runs: only the ring, the task and the controls">
  <img src="screenshots/tasks.jpg" width="170" alt="Today's tasks: Course done for the day, Book selected as the focus">
  <img src="screenshots/progress.jpg" width="170" alt="Progress: today's sessions and the learning tracker with Course at 7%">
  <img src="screenshots/learn.jpg" width="170" alt="Learn list with a course and a book, each set to weeks 1 to 2">
</p>

## Why Focus Desk

Most pomodoro apps are only a timer. Most planners never tell you what to do *right now*. Focus Desk connects the two:
add what you want to learn and for which weeks, and it shows up on Today every day in those weeks. Open the app, tap a task, start the timer. Each finished session is logged against that task, so your daily
list, your weekly progress, your streaks and how far through each course or book you are all update on their own.

The design is deliberately quiet: one primary action per screen, soft colours, large type and no clutter. That makes it a good
fit for anyone who finds busy productivity tools distracting.

## How it works

1. **Add something to learn.** In Learn, add a course, book, video or article and give it weeks, for example "Weeks 1 to 2".
2. **It shows up every day.** On each day of those weeks it appears on Today as one 25-minute session.
3. **Focus.** Tap it, start the timer. A finished session, or ticking the task off, counts toward that item.
4. **Progress fills in.** Weeks 1 to 2 means 14 sessions, so each one adds about 7%. Drag the slider in Progress to correct it by hand at any time; later sessions keep adding on top.
5. **Finished or not.** At 100% the item is marked **Done** and leaves Today from the next day. If its weeks pass first, it carries over: it stays on Today, marked **Overdue**, until it reaches 100% or you remove it.

## Features

**Today**
- Today's date, a Pomodoro timer with Focus, Short break and Long break modes (25 / 5 / 15 minutes by default, all adjustable), and the focus time left today.
- Today's tasks come from your Learn list: each item shows every day in the weeks you give it, as one 25-minute session (change it for any day with the pencil).
- Add one-off or repeating tasks with **+ Add**. Pick an item from your learning list and its name, link and category fill in.
- Tap a task to focus on it. Tick it off when done, or edit or remove it just for today.
- A calm running screen: while the timer runs, only the ring, the time, the task and the controls stay on screen, and the other tabs are locked until you pause.
- An animated corgi keeps you company while the timer runs.

**Progress**
- A weekly ring gauge: sessions done out of sessions planned this week.
- Day streak, best streak and completed days.
- A month calendar that marks full and partial days. Tap a day to see or add its tasks.
- A learning tracker that lists everything in Learn. Progress fills in by itself as you finish each item's daily sessions (an item set to weeks 1 to 2 is 14 sessions). Drag the slider to adjust it by hand at any time; later sessions keep adding on top. Drag items to set priority.

**Learn**
- Your learning list: courses, books, videos, articles or anything else, each with a type, author or teacher, link and progress.
- Give an item weeks (for example "Weeks 1 to 2") and it appears on Today every day in those weeks. Leave weeks blank and it appears every day.
- Unfinished items carry over: if the weeks pass before an item reaches 100%, it stays on Today, marked **Overdue**, until it is done. A finished item leaves Today from the next day and is marked **Done**.
- Edit or remove any item. Removing shows an Undo.

**App**
- **Installable** on Android, iPhone, iPad, Windows, macOS and ChromeOS, with its own icon and window.
- **Works offline** once opened. A service worker caches the app and its font.
- **Light and dark mode:** follows your device, or pick Light or Dark in Settings → Appearance.
- **Notifications** when a focus session or break ends (after you allow them).
- **Backup** to a file and restore from a file, or copy and paste a backup as text.
- **First-run setup:** start blank, or start from a 2-week sample plan with one course and one book that you rename to fit your goal. Then set your start date and daily start times.

## Install it

| Device | How |
| --- | --- |
| Android (Chrome) | Open the link, then tap **Install app** in the menu, or use **Settings → App → Install Focus Desk**. |
| iPhone / iPad (Safari) | Open the link, tap **Share**, then **Add to Home Screen**. |
| Windows / macOS (Chrome, Edge) | Click the install icon in the address bar, or use **Settings → App → Install Focus Desk**. |

**Supported browsers.** Current Chrome, Edge, Firefox and Samsung Internet, and Safari on iOS/iPadOS 16 or later
(older Safari without `light-dark()` gets the same colours through a fallback). On iPhone and iPad, notifications need iOS 16.4 or later and the app added to the Home Screen. iOS pauses web apps
in the background, so a notification may only appear when you reopen the app. The timer itself is always correct,
because it counts from a saved end time rather than ticking in the background.

## Privacy

There is no account, no server and no analytics. Everything is saved in your browser's local storage on your device.
Clearing your browser data deletes it, so use **Settings → Backup** now and then. The app only loads two things from the
internet: the Outfit font from Google Fonts, and the lottie-web animation library from cdnjs. Both are cached for offline use.

## How it was built

Focus Desk was designed and built through a conversation with **Claude Code**, Anthropic's AI coding agent, working from a
product brief and a visual reference. The process was iterative: describe a change, let Claude patch and rebuild the app,
review it in a browser preview at phone and desktop sizes, then refine.

**Stack.** No framework, no bundler and no npm. The whole app is one HTML file of plain HTML, CSS and JavaScript:

- **UI:** semantic HTML, CSS custom properties for the palette, CSS grid and flexbox, and native `<dialog>` for sheets.
- **State:** a single JavaScript object, saved as JSON to `localStorage` on every change. On load, older saved data is upgraded to the current shape.
- **Planning:** the sample plan is plain data in `plan/sample.js` (learning items with their weeks, categories, notes). Each day's list is computed from the Learn items whose weeks include that day, plus your one-off tasks, repeating tasks and edits for that day. An item's progress is computed from the sessions logged against it, plus any manual adjustment; unfinished items past their weeks stay on the list. Swap in your own plan file to ship a different starting plan.
- **Animation:** a Lottie corgi, rendered by `lottie_light`. The animation JSON is inlined at build time.
- **PWA:** a web app manifest, generated icons and a small service worker. The page is fetched from the network first, so updates arrive quickly; the font, library and icons are served from the cache first.

**Build.** Two small Python scripts turn the one source file into two outputs:

| Script | Output | For |
| --- | --- | --- |
| `tools/build.py` | `index.html` | A Claude artifact build that runs inside Claude (not included in this repo) |
| `tools/build_pwa.py` | `docs/` | This installable web app, served by GitHub Pages |

`build_pwa.py` inlines the animation, adds the manifest and service worker, generates the icons with Pillow and sets
`window.FD_PWA = true`. That flag turns on the first-run setup, the Install button, notifications and file backup, and builds each day's tasks from the Learn list.

**Change history.** Each design iteration was applied as a small Python patch script that makes exact, asserted text
replacements to `src.html`, so every change was reviewable and repeatable. In order, the iterations added task
editing, course auto-fill, a timer fix, the course tracker, three Progress page redesigns, the PWA, light and dark mode,
a distraction-free running screen, a broader Learn list, days built from the Learn list, the Outfit typeface, automatic learning progress
with carry-over, and fixes from a regression pass on desktop, Android and iOS screen sizes.

## Project layout

| Path | What it is |
| --- | --- |
| `src.html` | **The source.** HTML, CSS and JS in one file, with `__PLAN__` and `__CORGI__` placeholders filled in at build time. |
| `plan/sample.js` | The sample plan: one course and one book for weeks 1 to 2, plus categories and notes. |
| `corgi.json` | The corgi Lottie animation. |
| `docs/` | The built web app that GitHub Pages serves. Generated. |
| `tools/build.py`, `tools/build_pwa.py` | Build scripts. |
| `tools/regress.js` | Regression checks, run in the browser console. |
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

## Testing

`tools/regress.js` is a regression script that drives the real app from a clean install: first-run setup, Today,
the timer (including a finished session and locked tabs), automatic and manual learning progress, adding and removing
Learn items with Undo, carry-over and Done, appearance, and the offline cache and manifest. It also checks that nothing
overflows the screen and that the selected task row keeps its full width.

With the local server running, open `http://localhost:8765/docs/` in a fresh profile and run this in the console:

```js
eval(await (await fetch('/tools/regress.js')).text());
for (const s of ['onboard','todayPage','timer','progress','learn','theme','carry','tomorrow']) console.log(await RT[s]());
// after a reload, once the service worker is in control:
eval(await (await fetch('/tools/regress.js')).text()); console.log(await RT.offline());
```

Last full pass: about 60 checks each at desktop (1280×800), Android phones (375×812, 412×915 dark), iPhone SE, 15 and
Pro Max (375×667, 390×844, 430×932) and iPad (820×1180, 1024×1366), all passing, plus a smoke test of the live site.
These runs use Chromium at each screen size; Safari support is checked in code (see Supported browsers), so a quick
check on a real iPhone is still worthwhile after larger changes.

## Credits

- Corgi animation by Hùng Hoàng on LottieFiles, used under the Lottie Simple License.
- [lottie-web](https://github.com/airbnb/lottie-web) by Airbnb (MIT).
- [Outfit](https://fonts.google.com/specimen/Outfit) (SIL Open Font License).
- Visual direction inspired by soft, warm "daily productivity" mobile concepts on Dribbble.
