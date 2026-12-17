# QWIXX Score Sheet

A single-file, touch-friendly QWIXX scorekeeping web app designed for iPhone and iPad browsers. The application is contained in [`QwixxScoreSheet.html`](QwixxScoreSheet.html), with embedded CSS, JavaScript, and a vector padlock icon. No separate image assets or app-script files are required. The companion `sw.js` service worker is used only for reliable offline reopening.

**Displayed version:** 1.2  
**Displayed last updated:** December 16, 2026

## Getting started

1. Open `QwixxScoreSheet.html` in a browser, or publish it as a static HTML page.
2. Select a template before marking any cells.
3. Tap an available number to mark it with an X. Tap an eligible X again to undo it.
4. Watch the row scores, Scratch score, and total update automatically.
5. Use **New Game** to clear X marks while retaining the selected template. The app asks for confirmation if any marks are present.

On narrow screens, scroll the scoring grid horizontally to reach all columns.

## Templates

The template menu contains these options in order:

1. **Traditional:** Red and yellow rows increase from 2 to 12; green and blue rows decrease from 12 to 2.
2. **Mixed Color:** The same numbers as Traditional, but with background colors changing across individual cells.
3. **Mixed Number:** Four custom number arrangements, using traditional row colors:
   - Row 1: `10, 6, 2, 8, 3, 4, 12, 5, 9, 7, 11`
   - Row 2: `9, 12, 4, 6, 7, 2, 5, 8, 11, 3, 10`
   - Row 3: `8, 2, 10, 12, 6, 9, 7, 4, 5, 11, 3`
   - Row 4: `5, 7, 11, 9, 12, 3, 8, 10, 2, 6, 4`

The template selector becomes disabled whenever any number, padlock, or Scratch cell has an X; it is enabled again when all marks are cleared.

## Score sheet layout

- **Rows 1–4:** Four colored scoring rows. Each row has 11 numbered cells, a padlock in column 12, and its row score in column 13.
- **Cell outlines:** One border encloses rows 1–4, columns 1–10. A separate border encloses columns 11–12 in those rows.
- **Score column:** Column 13 is 150% the width of each numbered column.
- **Scratch row:** Beneath a vertical gap, a `Scratch` label precedes four scratch boxes and a Scratch score cell.
- **Total row:** A wide, right-aligned `Total Score` label and one score cell aligned with the other scores.
- **Final score overlay:** A white banner with large black text and an orange border appears over the four number rows when the game is locked by two marked padlocks or four Scratch marks. It disappears if the locking condition is undone.

## Marking and locking rules

### Numbered cells

- Tapping a number adds/removes its X when allowed.
- In each row, cells left of the rightmost numbered X become locked.
- Column 11 initially requires at least five marked cells among columns 1–10 before it can be marked.
- Marking column 11 automatically marks its padlock (column 12); removing the column 11 X removes that automatic padlock mark and restores the applicable locking rules.

### Padlocks

- A padlock can also be marked independently during normal play.
- An independently marked padlock locks the numbered cells to its left and can be unchecked to restore their prior availability.
- A padlock automatically marked by column 11 cannot be unchecked directly; undo column 11 instead.
- Once two padlocks in different rows are marked, the remaining gameplay cells, including Scratch cells, lock. Removing an eligible X restores normal locking rules.

### Scratch cells

- Scratch 1 starts available; each marked Scratch cell unlocks the next one.
- Scratch marks proceed left to right. Only the most recently added Scratch X is eligible to be undone.
- Marking Scratch 4 locks the game until that mark is removed.

## Scoring

- Each row awards **1 + 2 + ... + n**, where `n` is the count of scoring X marks in the row. Equivalently, **row score = n × (n + 1) / 2**.
- A padlock X counts as an additional scoring mark **only when column 11 also has an X**. A padlock marked by itself adds no points.
- Each Scratch X is **−5 points**, for a minimum Scratch score of −20.
- **Total Score = the four row scores + Scratch score.** The Final Score banner uses this same total.

## Saving and restoring

The app uses browser `localStorage` to save the selected template and the marked states of all rows and Scratch boxes. Saved state is restored when the page is reopened or refreshed, and scores and locks are recalculated.

- Storage key: `qwixx-score-sheet-v1`
- Saved data remains local to the browser and origin in which the app runs.
- New Game clears the marks and saves the reset state.
- Browser privacy settings, clearing website data, or changing the website origin may affect whether the saved game is available.

## Airplane Mode and offline reopening

The app now registers a companion **`sw.js` service worker**. It caches `QwixxScoreSheet.html` when first loaded over HTTPS, and reuses the cached page if it cannot be fetched because the device is offline. Your game progress continues to be saved locally with `localStorage`.

To deploy on GitHub Pages, put **`sw.js` in the same published folder as `QwixxScoreSheet.html`**. Open the published HTML page once while online, allow installation to complete, and then test by turning on Airplane Mode and reopening the Home Screen shortcut.

- The Service Worker requires HTTPS (or localhost while developing). Opening the file directly from the Files app via a `file://` URL does not register it.
- The cached copy is device- and browser-specific and can be removed by clearing website data or browser storage management.
- To reliably update a deployed offline version, change `CACHE_NAME` in `sw.js` when releasing a new version and reopen the page online.

## Source code guide

All source code is in `QwixxScoreSheet.html`:

- **HTML:** Title, template list, New Game button, table container, group borders, Final Score banner, and version footer.
- **CSS:** Responsive layout, row colors, X marks, locked-cell appearance, banner, scrolling, and touch dimensions.
- **JavaScript templates:** Numeric/color arrays for each template.
- **`tapCell()` / `tapScratch()`:** Apply user actions and validation.
- **`update()`:** Recalculate scores, disabled states, template availability, and Final Score visibility.
- **`render()` / `positionBorders()`:** Build the grid and position decorative borders and banner.
- **`save()` / `readSaved()`:** Persist game state and restore it on load.
- **`sw.js`:** Cache the application HTML and serve it when offline.

The padlock is an embedded **SVG data URL** generated from an SVG string in JavaScript, so no PNG file is required.

## Scope

This README describes the application's **implemented behavior**, not a complete QWIXX rulebook. Keep the HTML and README together when updating game rules or template layouts.

## Six-dice roller

The **Show Dice** checkbox above the table shows or removes the merged dice area. Its setting and the six die faces persist in localStorage. The dice area does not affect game scoring. Two white dice are above yellow and green; the bottom row is red, yellow, green, blue. The Roll button is to the left. The browser's cryptographic random generator with rejection sampling supplies die faces 1 through 6.

Visual in this file was generated with Microsoft Copilot. (RollDiceIcon.png.)
