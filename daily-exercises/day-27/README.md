# Day 27: Render an array of fictional titles

**Class:** Tuesday, December 1, 2026

**Assignment:** Part of Assignment 1; this day earns up to 1 of its 5 points.

**Due:** Sunday, December 6, 2026, 10:59 p.m. CST (America/Tegucigalpa).

## Files and run instructions

From the repository root, edit `daily-exercises/day-27/index.html`, `style.css`, and `script.js`. This README and `TESTS.md` stay beside those files. Save everything. Open this folder's `index.html` in a browser from Finder/File Explorer, or follow [the exercise navigation](../index.html). Refresh after edits and use the browser Console. Do not run the DOM script with Node.

## Build it step by step

1. Edit `index.html` to add a meaningful heading, short introduction, empty list, and polite count/status paragraph with useful IDs. Keep this folder's external CSS and deferred script links.
2. In `script.js`, declare three fictional activity titles in an array. Read `.length` and the title at index `0`; show them in labeled Console output or status text so you can record real observations.
3. `.push()` one fourth fictional title onto the array and read `.length` again. Keep the push outside the render function so rendering does not grow the data.
4. Define `renderTitles(items)`. Clear the list first with `.replaceChildren()`, then use `for...of`, `document.createElement`, `.textContent`, and `.append()` for each list item. Update the visible count from `items.length`. Do not use `innerHTML`.
5. Render the array. Call the function again with the same array as a deliberate test: four rows must stay four. Remove unnecessary debugging after recording it.
6. Save, open this day's `index.html` in a browser, complete `TESTS.md`, repair/retest, then commit/push and inspect GitHub.


## Explain your own work

- Your starting three titles: `'The Muddy Canal Shortcut'`, `'Saturday Night Porch Radio'`, and `'Fourteen-Dollar Thrift Scooter'` (in `titles` inside `daily-exercises/day-27/script.js`).
- Observed starting `.length` and index `0` value: Initial `titles.length` was `3` and `titles[0]` was `'The Muddy Canal Shortcut'` in the browser Console.
- Fourth title added with `.push()` and observed new length: Added `'Late Rain on Cedar Street'` via `titles.push(...)` outside `renderTitles`, bringing `titles.length` to `4`.
- Explain how an array string becomes a DOM list item: Inside `for (const title of items)` in `renderTitles(items)`, each string creates a new `<li>` with `document.createElement('li')`, sets the safe text via `listItem.textContent = title` (avoiding `innerHTML`), and inserts it into `#title-list` (`titleList`) with `titleList.append(listItem)`, while `#title-count` (`titleCount`) updates to show `items.length`.
- Explain why the clear operation is before the loop: Calling `titleList.replaceChildren()` before the `for...of` loop removes any existing `<li>` elements first so re-rendering the same array replaces the list cleanly rather than appending duplicate rows.
- Repeat-render observation and any issue/repair: Calling `renderTitles(titles)` a second time with the same array kept four `<li>` elements in `#title-list` without growing the source array or duplicating items.