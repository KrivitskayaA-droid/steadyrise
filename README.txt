Steady Rise
A calm, offline-first journal for training, nutrition and well-being.
Steady Rise is a small personal web app built around one idea: progress comes from steady, consistent work, not from rushing. It helps you log every workout set, keep an eye on daily nutrition, track weekly measurements and see how everything connects, all from your phone, even without an internet connection.
Open the app: https://krivitskayaa-droid.github.io/steadyrise/
Features
🏋️ Training
Workout templates (upper, lower, full body, calisthenics) that you can edit, swap or extend
Log weight, reps and RIR (reps in reserve) for every set, with a note per set
See last session's result next to each set, plus a plan for today
Double-progression logic suggests when to add weight and when to consolidate
Weekly volume per muscle group (main muscle = 1 set, helper = 0.5)
Smartwatch summary per workout: duration, average heart rate, training load, calories
🥗 Nutrition
Daily calories and macros (protein, fat, carbs) with g/kg checks
Daily target adjusted to your step count
"What's left to eat today" hint
📏 Body and well-being
Morning weight with notes, weekly waist / hip / thigh measurements
Cycle day tracking
Sleep, energy and soreness scores
Daily checkmarks for supplements or habits
📊 Reports
Weekly report: weight trend, nutrition, measurements, cycle, volume per muscle and every workout in detail
One-tap Share or Copy for workout and weekly reports, ready to send to a coach or an AI assistant for analysis
🎨 Look and feel
Two color palettes: Plum and Emerald
Light, dark or system theme
Installs on Android as a standalone app
Under the hood
Plain HTML, CSS and JavaScript in a single page, no frameworks and no build step
Progressive Web App: web manifest plus a service worker for offline use
Data stored in `localStorage`; JSON export and import for backups
Hosted for free on GitHub Pages
File	                           Purpose
`index.html`	                   The whole app: layout, styles and logic
`shim.js`	                       Local storage layer, backups, theme settings
`sw.js`	                         Service worker for offline caching
`manifest.webmanifest`	         App name, icons and colors for installation
`icon-192.png`, `icon-512.png`	 App icons
