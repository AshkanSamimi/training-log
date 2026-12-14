LIFT LOG 8: your training tracker as an iPhone app (offline, data stays on the phone)

UPDATING FROM THE PREVIOUS VERSION (you already have the GitHub page)
1. Save a backup first: in the app, Program > Export backup (or the button after a session).
2. On github.com, open your lift-log repository > "Add file" > "Upload files".
3. Drag in ALL files from this folder (they replace the old ones with the same names). "Commit changes".
4. Wait 1-2 minutes, then open the app from the Home Screen icon with signal.
   Close it completely and open it again once; the new version loads. Your sessions stay.
   How to tell it worked: a note "Lift Log 8 is running. Your N sessions are here." appears once,
   and Program > Your data ends with "Lift Log version 8". Still the old one? Wait a few minutes
   (GitHub can take a while to hand out new files), then close and open the app again.
   If anything looks missing: Program > Restore from backups with the file from step 1.
   From version 8 on, later updates show themselves: the app reloads once on its own when a new
   version has arrived and you have not touched the screen yet.

WHAT'S NEW IN VERSION 8
- Anatomy in every figure: the moving figures are now drawn from the skeleton out, with the muscles
  on them. Each muscle lengthens, shortens and bulges with the joints as the rep runs. Colour is the
  muscle's job in that lift: red = prime movers, amber = assisting, teal = stabilising. Brightness
  follows the rep: brightest while lifting, dimmer while lowering the same load.
- The guide shows it in full: a phase label under the figure (Lifting, Lowering, Stretch, Hold...),
  a "Muscles in this lift" section with a front-and-back chart and the three groups in words, and a
  "Why?" link to the evidence behind the colouring. Step through the rep with the slider.
- An anatomical weekly figure on Progress: front and back fill in muscle by muscle with your sets
  against the week's plan. Tap a muscle for its numbers. Four small bodies above it are the last
  four weeks; tap one to compare.
- After saving a session, a small body shows what that session hit.
- What the colours are and are not: roles come from functional anatomy and from the same weights
  the app uses to count sets (prime movers count 1, assisting muscles 1/2). The brightness is a
  schematic of effort through the rep, NOT a recording of muscle activity (no EMG behind it).

WHAT CAME IN VERSION 7
- Restore your history: pick one or ALL of your backup files at once (Program > Restore from
  backups, also offered on the first screen and in History). The files are merged: the newest
  entry for each session wins, nothing is duplicated, your current sessions stay, and a summary
  tells you what came in (how many sessions, which dates, new vs updated). So a new phone, a
  reinstalled icon or this update never loses your track record.
- Every exercise moves: a small animated figure next to each exercise shows the movement while you
  log it (Today, Studio, the Program lists and the exercise library). Tap the figure for the guide:
  a bigger animation you can play, pause and step through, how to set up, what to do, what goes
  wrong, why it is in the plan, and a link to video guides (opens a video search in your browser;
  videos need signal, the figure works offline).
- The end of a session is a moment: a check ring draws itself, confetti falls, and your numbers for
  the day count up (sets, reps, kilograms moved), with the targets the app raised for next time.
- All motion respects the phone's Reduce Motion setting; the guide still lets you play the figure
  by hand.

WHAT CAME IN VERSION 6
- A new look: a Today card with your session and a progress ring, display numerals, a body map on
  Progress that fills in as you log hard sets, light and dark themes (Program > Your data > Appearance).
- Motion: every set you tick springs and sweeps, each exercise shows a progress bar and a check when
  done, the day picker shows how far each draft is, the last set of a session sets off a burst and
  turns the save button green, charts draw themselves, numbers count up, and the audit bars glide to
  their new values when you apply a fix. All of it respects the phone's Reduce Motion setting.
- Studio: design your own program (Program > Studio). Pick a starting point or build from scratch
  with 80+ exercises, set sets, rep ranges and RIR per exercise, put sessions on weekdays, and the
  audit grades the week live: weekly sets per muscle in evidence-based zones, heavy sets and practice
  for strength, effort, rep ranges, movement patterns, push-pull balance, session length, rest days,
  back-to-back muscles, and your knee phase. Each check names its evidence and tier, and most have a
  one-tap fix. Logging, progression and the stall rule work exactly as in the guided program.

WHAT CAME IN VERSION 5
- This week is planned from today on. If you edit a day that's already past this week, the preview
  and the editor say so: that change starts next week. Cardio is never stacked on a leg day.

WHAT CAME IN VERSION 4
- Changing your gym or sport days now shows a preview first ("Check before you apply": what moves
  this week and next, and which exercises are added or removed). Nothing changes until you tap
  Apply; then a green confirmation lists what changed, with Undo.

WHAT CAME IN VERSION 3
- Week tab: mark your gym days and sport days (volleyball, tennis, football). The planner picks
  4, 3 or 2 gym days and places them so no leg session lands the day before sport.
- RIR column: type how many more reps you could have done on each set. The app counts your real
  hard sets per muscle and adds load when sets were too easy.
- Sport log with RPE x minutes, a knee check, and prevention work for each sport you play.
- Cleared mode for after rehab, unlocked by the return-to-sport gates.
- "Why?" on every target opens the studies behind it, graded Strong / Moderate / Limited /
  Analogy / Practical.

ONE-TIME SETUP (only if you're starting fresh; about 10 minutes, easiest on a laptop)
1. Create a free account at github.com.
2. New repository: name it lift-log, set it to Public, create it.
3. In the repository: "Add file" > "Upload files". Drag in the files from this folder
   (index.html, sw.js, manifest.webmanifest, the three icon-*.png files; README is optional).
   Click "Commit changes".
4. Settings > Pages. Under "Build and deployment", Source: "Deploy from a branch",
   Branch: main, folder: / (root). Save. After a minute or two your address appears:
   https://YOUR-USERNAME.github.io/lift-log/
5. On the iPhone, open that address in Safari, tap Share, then "Add to Home Screen".
6. Open it once from the new icon while you have signal. From then on it works without signal.

GOOD TO KNOW
- Your sessions are stored only on the phone. Nothing is uploaded, and the GitHub page holds
  only the app itself (the plan, no logs).
- Always open it from the Home Screen icon: the icon and Safari keep separate data.
- After each session, tap "Save backup to Files" on the screen you see after saving.
  Each backup holds your whole history, so the newest file restores everything.
  Upload that file in the Claude chat whenever you want a progress review.
- Deleting the icon can delete its data; that is what the backups are for.
  To restore: Program > Restore from backups (one file or all of them; they merge).
