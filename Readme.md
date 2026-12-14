# Chinese Official Mahjong (MCR) Score Sheet

A lightweight, single-file HTML web application for scoring Chinese Official Mahjong (MCR) games.

Designed primarily for:

- iPad Safari
- GitHub Pages hosting
- Touch-friendly game play
- No server required
- Automatic local save and restore

---

# Overview

The application is a self-contained HTML file that calculates MCR game scores, tracks player totals, automatically saves progress, and restores games after page refreshes or browser restarts.

The project intentionally avoids:

- External libraries
- Frameworks
- Databases
- Backend services

All calculations and persistence occur entirely in the browser.

---

# Platform

## Primary Environment

- iPad Safari
- GitHub Pages

## Secondary Environment

- Microsoft Edge (Desktop)

## Persistence

Uses browser localStorage to save:

- Player names
- Game entries
- Calculated results

No server-side storage is used.

---

# Project Files

## Mahjong.html

Main scoring application.

## index.html

Launcher page containing links to game score sheets.

Current entry:

| Game | Description |
|--------|--------|
| Mahjong | Chinese Official Mahjong (MCR) Score Sheet |

---

# Score Sheet Layout

## Columns

| # | Column |
|---|---|
| 1 | Hand |
| 2 | Round |
| 3 | Dealer |
| 4 | Mahjong Player |
| 5 | Tile From |
| 6 | Hand Score |
| 7 | Flowers/Seasons |
| 8 | Player 1 |
| 9 | Player 2 |
| 10 | Player 3 |
| 11 | Player 4 |

Total columns:

```text
11
```

---

# Fixed Hand Structure

## Hand Numbers

Automatically populated:

```text
1 through 16
```

## Round Layout

```text
Hands 1-4     East
Hands 5-8     South
Hands 9-12    West
Hands 13-16   North
```

## Dealer Rotation

```text
Player 1
Player 2
Player 3
Player 4
```

Repeated for all rounds.

---

# Player Names

## Editable Player Fields

Four player name fields appear above the table.

Default values:

```text
Player 1
Player 2
Player 3
Player 4
```

## Dynamic Name Updates

Changing a player name updates:

- Column headers
- Dealer column
- Mahjong Player dropdown
- Tile From dropdown

## Internal Player Mapping

Calculations continue using:

```text
Player 1
Player 2
Player 3
Player 4
```

internally.

Displayed names are UI-only.

---

# Data Entry Fields

## Mahjong Player

Dropdown list.

Values:

```text
Player 1
Player 2
Player 3
Player 4
```

Displayed using player names.

---

## Tile From

Dropdown list.

Values:

```text
Self Draw
Player 1
Player 2
Player 3
Player 4
```

Displayed using player names.

---

## Hand Score

Numeric entry.

---

## Flowers / Seasons

Numeric entry.

---

# Scoring Rules

Settlement value:

```text
Settlement = Hand Score + Flowers/Seasons
```

---

## Rule 1 - Invalid Mahjong

Condition:

```text
Hand Score < 8
```

Result:

Winner pays:

```text
10 points to each opponent
```

Example:

```text
Winner = -30
Others = +10
```

---

## Rule 2 - Win From Discard

Condition:

```text
Hand Score >= 8
Tile From = another player
```

Payments:

```text
Discarder pays Settlement
Other two opponents pay 8 points
Winner receives the total collected
```

---

## Rule 3 - Self Draw

Condition:

```text
Hand Score >= 8
Tile From = Self Draw
```

Payments:

```text
Each opponent pays Settlement
Winner receives 3 × Settlement
```

---

# Calculated Columns

Columns:

```text
Player 1
Player 2
Player 3
Player 4
```

are automatically calculated.

Manual entry is not allowed.

---

# Summary Row

A summary row appears below the 16 hand rows.

Totals displayed:

```text
Player 1 Total
Player 2 Total
Player 3 Total
Player 4 Total
```

Totals recalculate automatically.

---

# User Interface

## Winner Highlighting

Rows containing a winner are highlighted.

Color:

```css
#e6f2ff
```

(Pale Blue)

---

## Layout

Controls appear across the top:

```text
P1  P2  P3  P4  New Game
```

---

## Touch Optimization

For iPad use:

```css
font-size: 24px;
```

Applied to:

```css
.player-names input
input[type=number]
input[type=tel]
select
```

Headers and calculated fields remain smaller.

---

# Auto Save

## saveGame()

Stores:

- Player names
- Winner
- Tile From
- Hand Score
- Flowers/Seasons

LocalStorage key:

```javascript
mcrScoreSheet
```

---

# Auto Restore

## loadGame()

Automatically restores:

- Player names
- Winner selections
- Tile From selections
- Hand scores
- Flowers/Seasons

Then recalculates all totals.

## Recommended Protection

Keep:

```javascript
try {
    gameData = JSON.parse(saved);
}
catch {
    localStorage.removeItem("mcrScoreSheet");
    return;
}
```

to recover from corrupt saved data.

---

# New Game

Button Label:

```text
New Game
```

## Clears

- Winners
- Tile From values
- Hand Scores
- Flowers/Seasons
- Calculated player values
- Summary totals
- Winner highlighting

## Keeps

- Player names
- Dealer rotation
- Round values

After clearing:

```javascript
saveGame();
```

is called immediately.

---

# Version Tracking

A version number appears beneath the table.

Example:

```html
<div class="version">
    Version 1.15
</div>
```

Recommended style:

```css
.version{
    margin-top: 8px;
    font-size: 12px;
    color: #666;
    text-align: right;
}
```

Purpose:

- Verify GitHub deployments
- Detect Safari caching
- Track releases

---

# Development Notes

## Architecture

- Single HTML file
- Vanilla JavaScript
- No dependencies
- No frameworks
- No build system

## Development Preferences

Preferred workflow:

- Incremental changes
- Copy-ready code snippets
- Complete replacement functions when modifying logic
- Preserve existing functionality whenever possible

## Debugging Notes

Common issues encountered:

- Safari aggressively caches GitHub Pages content
- Use query strings:

```text
Mahjong.html?v=5
```

rather than:

```text
Mahjong.html%20v=5
```

- Use visible version numbers during development
- JavaScript scope issues can prevent UI updates while storage continues to work

---

# Current Status

Implemented and working:

- Auto-save
- Auto-restore
- Dynamic player names
- Dynamic dealer names
- Dynamic dropdown names
- MCR scoring engine
- Summary calculations
- New Game functionality
- Version display
- iPad Safari support
- GitHub Pages deployment

Project Status:

```text
Production-ready baseline version
```
