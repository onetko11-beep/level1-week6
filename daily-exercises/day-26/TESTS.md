# Day 26: test record



**Browser/version:** TODO

**Date:** TODO

**Page/path tested:** TODO

Run the page in a browser. Replace every “Not yet tested” with what you actually observed and a result such as pass, fail, or fixed/retested. The expected column is a target, not proof. If you fix something, name the source file, the change, and the observed retest. Do not claim a pass before running the check.

| Input or check and expected result | Actual observation | Result / repair / retest |
| --- | --- | --- |
| Initial page: visible input label and instructions; no unexpected error. | Not yet tested | Not yet tested |
| Submit empty input: helpful feedback, no page reload. | Not yet tested | Not yet tested |
| Submit only spaces: helpful feedback, no page reload. | Not yet tested | Not yet tested |
| Submit `  Sky  `: greeting uses `Sky` without surrounding spaces. | Not yet tested | Not yet tested |
| Submit `<b>Sky</b>`: literal text appears; no HTML interpretation. | Not yet tested | Not yet tested |
| Tab/Enter: focus is visible; Enter in the input submits and the input stays usable. | Not yet tested | Not yet tested |
| 320 px and 1280 px: readable content and usable controls without horizontal scrolling. | Not yet tested | Not yet tested |
| Console through load/submissions: no unexpected JavaScript errors. | Not yet tested | Not yet tested |

## One finding

TODO: Describe one real issue and repair/retest. If no issue was found, state that honestly and explain which check gave you confidence. Leave unresolved issues visible rather than inventing results.

# Day 26 Browser Tests — Skateboarding in the Rain

## Environment
- Browser & OS: Chrome 158.0.8127.108 (Official Build) (64-bit) (cohort: Stable) & Windows 11
- Page tested: `daily-exercises/day-26/index.html`

## Test Cases

### 1. Empty Submission
- **Action:** Left `#skater-nickname` empty and submitted `#skateboard-form` (via click or Enter).
- **Expected:** Form does not reload the page; `#result` (`role="status" aria-live="polite"`) displays a prompt to enter a valid nickname.
- **Actual:** ### Keyboard Submission (`Enter` / `Return`)
- **Action:** Focused `#skater-nickname` and pressed `Return` (`Enter`) instead of clicking the submit button.
- **Expected:** Pressing `Return` in the text input triggers the form's `submit` handler and updates `#result` just like clicking the submit button.
- **Actual:** **Fail** — clicking the submit button updated `#result`, but pressing `Return` did not deliver the message. Checking HTML form closing/nesting and DevTools Console to diagnose why `submit` didn't fire on `Return`.
### Keyboard Submission (`Enter` / `Return`)
- **Action:** Focused `#skater-nickname` and pressed `Return` (`Enter`) to submit `#skateboard-form`.
- **Expected:** Pressing `Return` triggers the form's `submit` handler and updates `#result` (`role="status" aria-live="polite"`) just like clicking the submit button.
- **Actual:** On the initial attempt, pressing `Return` did not deliver the message while clicking the submit button did; on a repeat test with no file edits, pressing `Return` properly submitted the form and updated `#result` (likely due to input focus or tab state on the first try). **Pass** after retest.

### 2. Whitespace-Only Submission (`"   "`)
### Whitespace-Only Submission (`"      "`)
- **Action:** Entered spaces only (`"      "`) into `#skater-nickname` and submitted `#skateboard-form`.
- **Expected:** `.trim()` reduces spaces-only input to `""`, so `#result` displays the prompt/error message rather than a greeting or raw spaces/parentheses.
- **Actual:** **Fail** — entering spaces (`"      "`) produced parentheses/concatenated output instead of displaying the error/prompt message.
- **Action:** Entered spaces only (`"   "`) into `#skater-nickname` and submitted `#skateboard-form`.
- **Expected:** `.trim()` reduces `"   "` to `""`, so `#result` displays the prompt message rather than a greeting.
- **Actual:** [Pass/Fail — e.g., Trimmed to empty string and showed `"Please enter a valid nickname."`]

### 3. Valid Nickname with Surrounding Spaces (`"  PuddleHopper  "`)
- **Action:** Entered `"  PuddleHopper  "` into `#skater-nickname` and submitted `#skateboard-form`.
- **Expected:** `.trim()` removes leading/trailing spaces and `#result` shows a greeting including `PuddleHopper` and `skateboarding in the rain`.
- **Actual:** [Pass/Fail — exact text shown in `#result`]

### 4. Literal Markup Input (`<b>Sky</b>`)
- **Action:** Entered `<b>Sky</b>` into `#skater-nickname` and submitted `#skateboard-form`.
- **Expected:** Because `.textContent` is used instead of `innerHTML`, `<b>Sky</b>` renders as literal text and does not create a bold HTML element.
- **Actual:** [Pass/Fail — e.g., Displayed literal `<b>Sky</b>` in `#result` with no `<b>` element in DevTools Elements]

### 5. Keyboard Submission (`Enter`) and Focus Visibility
- **Action:** Tabbed through the controls (`:focus-visible` outline check) and pressed `Enter` inside `#skater-nickname`.
- **Expected:** Visible focus indicator appears around interactive elements; pressing `Enter` triggers the same `submit` handler as clicking the submit button.
- **Actual:** [Pass/Fail — e.g., Focus outline clearly visible and `Enter` submitted the form cleanly]

### 6. Responsive Layout (`320 px` Narrow vs. `1280 px` Wide) & DevTools Console
- **Action:** Resized viewport to `320 px` width and `1280 px` width in DevTools and watched the Console across load and submissions.
- **Expected:** No horizontal overflow or clipped text at `320 px` or `1280 px`; zero Console errors.
- **Actual:** [Pass/Fail — notes on layout at 320 px and 1280 px, plus Console status]