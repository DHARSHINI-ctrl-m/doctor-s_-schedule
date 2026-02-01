Doctor's Schedule Page

What this provides:
- A small static page that displays a doctor's weekly availability in a table.
- Day filter, search input to filter time slots, and highlighting of the current day.

Files added:
- `index.html` — page entry (open in browser).
- `styles.css` — visual styles.
- `script.js` — renders the table from sample data and adds interactivity.

Multiple doctors
----------------
- The page now supports multiple doctors. Use the "Doctor" dropdown at the top to switch between doctors. The sample data lives in `script.js` as a `doctors` array.

How to run:
1. Open `c:\Users\dhars\Downloads\web page\index.html` in any modern browser (double-click or use "Open with > Browser").

Notes and next steps you might want:
- Replace the `availability` array in `script.js` with real data from an API.
- Add per-slot actions (book, view details) and timezone handling.
- Add unit tests and linting to the project.
