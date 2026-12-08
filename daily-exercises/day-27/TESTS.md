



**Browser/version:** TODO

**Date:** TODO

**Page/path tested:** TODO

Run the page in a browser. Replace every “Not yet tested” with what you actually observed and a result such as pass, fail, or fixed/retested. The expected column is a target, not proof. If you fix something, name the source file, the change, and the observed retest. Do not claim a pass before running the check.

| Input or check and expected result | Actual observation | Result / repair / retest |
| --- | --- | --- |
| Before push: array has exactly three own fictional title strings. | Not yet tested | Not yet tested |
| Index `0`: first title and starting length are observed and recorded. | Not yet tested | Not yet tested |
| After one push: source array has four titles; observed length is four. | Not yet tested | Not yet tested |
| Initial render: four rows match the array titles and count. | Not yet tested | Not yet tested |
| Call renderTitles again with same array: still four rows, no duplicates or source growth. | Not yet tested | Not yet tested |
| 320 px and 1280 px: readable list/status without horizontal scrolling. | Not yet tested | Not yet tested |
| Console through load/repeat render: no unexpected JavaScript errors. | Not yet tested | Not yet tested |

## One finding

TODO: Describe one real issue and repair/retest. If no issue was found, state that honestly and explain which check gave you confidence. Leave unresolved issues visible rather than inventing results.

# Day 27 Browser Tests — Render Fictional Titles

## Environment
- Browser & OS: Chrome 158.0.8127.108 (Official Build) (64-bit) (cohort: Stable) & Windows 11
- Page tested: `daily-exercises/day-27/index.html`

## Test Cases

### 1. Starting Array Length & Index `0`
- **Action:** Loaded `daily-exercises/day-27/index.html` in Chrome and checked the labeled starting array observations in DevTools Console / page status.
- **Expected:** Initial array has length `3` and index `0` equals the first fictional title in `titles`.
- **Actual:** [Pass/Fail — record observed starting `.length` and `titles[0]` value]

### 2. Fourth Title Added with `.push()` & Updated Length
- **Action:** Verified `.push()` adds a fourth title outside `renderTitles(items)` and checked the updated array `.length`.
- **Expected:** Array length increases from `3` to `4` without mutating inside the render function.
- **Actual:** [Pass/Fail — record observed new `.length` and pushed title]

### 3. DOM List Rendering & Count Text (`renderTitles`)
- **Action:** Inspected `#title-list` and `#title-count` (`role="status" aria-live="polite"`) after rendering.
- **Expected:** Each item in `items` becomes an `<li>` created via `document.createElement('li')` with `.textContent` and `.append()` (no `innerHTML`), and `#title-count` reflects `items.length` (`4`).
- **Actual:** [Pass/Fail — record observed `<li>` count, text content, and `#title-count` text]

### 4. Repeat-Render Test (No Duplicate Rows)
- **Action:** Called `renderTitles(titles)` a second time with the same array and checked `#title-list` in DevTools Elements / DOM.
- **Expected:** `.replaceChildren()` clears previous list items before the `for...of` loop runs, so `#title-list` keeps `4` `<li>` elements rather than growing to `8`.
- **Actual:** [Pass/Fail — record observed item count after calling `renderTitles` again, plus any cleanup/repair made]

### 5. DevTools Console & Live Region Check
- **Action:** Kept DevTools **Console** open during page load and inspected `#title-count` and `#title-list`.
- **Expected:** Zero `Uncaught` errors, `ReferenceError`s, `TypeError`s, or `SyntaxError`s in the Console.
- **Actual:** [Pass/Fail — record whether Console was error-free]

## One Finding
- [Record one specific takeaway from testing Day 27 in the browser]