# Day 26 Browser Tests — Skateboarding in the Rain

## Environment
- Browser & OS: Chrome 158.0.8127.108 (Official Build) (64-bit) (cohort: Stable) & Windows 11
- Page tested: `daily-exercises/day-26/index.html`

## Test Cases

### 1. Empty Submission (`""`)
- **Action:** Left `#skater-nickname` empty and submitted `#skateboard-form` (via click or `Enter`).
- **Expected:** Form does not reload the page; `#result` (`role="status" aria-live="polite"`) displays `'Please enter a valid nickname.'`.
- **Actual:** **Pass** — stays on the page and displays `'Please enter a valid nickname.'` in `#result`.

### 2. Keyboard Submission (`Enter` / `Return`)
- **Action:** Focused `#skater-nickname` and pressed `Return` (`Enter`) to submit `#skateboard-form`.
- **Expected:** Pressing `Return` triggers the form's `submit` handler and updates `#result` (`role="status" aria-live="polite"`) just like clicking the submit button.
- **Actual:** **Pass (after retest)** — on the initial attempt, pressing `Return` did not deliver the message while clicking the submit button did; on a repeat test with no file edits, pressing `Return` properly submitted the form and updated `#result` (likely due to focus or tab state on the first try).

### 3. Whitespace-Only Submission (`"      "`)
- **Action:** Entered spaces only into `#skater-nickname` and submitted `#skateboard-form`.
- **Expected:** `.trim()` reduces whitespace-only input to `""`, so `#result` displays `'Please enter a valid nickname.'` and stays on the page.
- **Actual:** **Pass (after retest)** — typing spaces alone triggers `'Please enter a valid nickname.'`. An earlier test where literal double quotes were typed around spaces produced non-empty quote characters instead of triggering the empty check.

### 4. Valid Nickname with Leading/Trailing Spaces (`"  PuddleHopper  "`)
- **Action:** Entered spaces before and after a nickname (such as `"  PuddleHopper  "`) into `#skater-nickname` and submitted `#skateboard-form`.
- **Expected:** `.trim()` strips surrounding spaces so `#result` displays a greeting with `PuddleHopper` and `skateboarding in the rain` without extra leading/trailing spaces inside the name.
- **Actual:** **Pass** — displays `Hello, PuddleHopper! Enjoy skateboarding in the rain!` in `#result`.

### 5. Literal HTML Markup Input (`<b>Sky</b>`)
- **Action:** Entered `<b>Sky</b>` into `#skater-nickname` and submitted `#skateboard-form`.
- **Expected:** Because `.textContent` is used instead of `.innerHTML`, `#result` renders `<b>Sky</b>` as literal text and does **not** insert a `<b>` element into the DOM.
- **Actual:** **Pass** — renders literal `<b>Sky</b>` in `#result`; inspecting `#result` in DevTools Elements shows text only, no `<b>` tag.

### 6. Keyboard Focus (`:focus-visible`) & Form Controls
- **Action:** Used `Tab` to move focus onto `#skater-nickname` and **Perform Trick**, and tested submitting with `Return`/`Enter`.
- **Expected:** Clear visible focus indicator on interactive controls; pressing `Return`/`Enter` from `#skater-nickname` runs the same `submit` handler as clicking **Perform Trick**.
- **Actual:** **Pass** — focus ring is visible and `Return`/`Enter` submission works properly.

### 7. Responsive Viewport Check (`320 px` vs. `1280 px`)
- **Action:** Opened DevTools Device Toolbar and checked the page at `320 px` width (narrow) and `1280 px` width (wide).
- **Expected:** Form, input, submit button, and `#result` remain legible and usable at both `320 px` and `1280 px` without awkward clipping or broken layout.
- **Actual:** **Pass** — at `320 px`, the form, input, button, and `#result` fit cleanly without horizontal overflow or cut-off text; at `1280 px`, the layout stays clean and form submissions still update `#result` properly.

### 8. DevTools Console Check (Load & Submissions)
- **Action:** Kept DevTools **Console** open across initial page load, blank/whitespace submissions, valid nickname submissions, and literal markup submissions.
- **Expected:** Zero `Uncaught` errors, `ReferenceError`s, `TypeError`s, or `SyntaxError`s in the Console.
- **Actual:** **Pass** — zero Console errors across page load and test submissions.

## One finding

The most important thing that I learned from this exercise is to be extremely careful when performing tests because often times the fault is with the tester.


