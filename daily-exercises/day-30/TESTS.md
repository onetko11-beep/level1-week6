# Day 30: test record

Review the existing Day 29 app. These are regression/workflow observations; Assignment 2 separately records the deployed mini-project checks.

**Browser/version:** `Chrome 159.0.8154.59`

**Date:** 12/31/26

**Page/path tested:** [127.0.0.1:5500/daily-exercises/day-27/index.html](http://127.0.0.1:5500/daily-exercises/day-27/index.html)

Run the page in a browser. Replace every “Not yet tested” with what you actually observed and a result such as pass, fail, or fixed/retested. The expected column is a target, not proof. If you fix something, name the source file, the change, and the observed retest. Do not claim a pass before running the check.

| Input or check and expected result                                                                  | Actual observation                                                                                                                                                                                                                                                           | Result / repair / retest |
| --------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------ |
| Day 29 initial page: all three activities display with an accurate count.                           | Cedar Creek Sketching, Cedar Creek Trail Walk, and Midnight Chess Endgame all display with accurate time Counts                                                                                                                                                              | Pass                     |
| Known match → no match → spaces reset: correct rows/status each time; no stale/duplicate rows.    | Known match Creek returns Cedar Creek Sketching and Cedar Creek Trail walk, zzzzzzz returns No matching activities found. Try another keyword or submit an empty search to show all 3. Spaces return to the main menu correct rows and status each time. No duplicate rows. | Pass                     |
| Keyboard Enter: no reload; input focus remains usable.                                              | Keyboard enter the cursor stays in the Search field and remains usable. No reload occurs.                                                                                                                                                                                    | Pass                     |
| Console through the regression sequence: no unexpected JavaScript errors.                           | Tested through the regression with the console open. No JavaScript errors observed                                                                                                                                                                                           | Pass                     |
| Root landing links: exercise navigation and mini-project open; four daily links open correct pages. | Not yet tested                                                                                                                                                                                                                                                               | Not yet tested           |
| GitHub review: intended source/notes are pushed; verified commit is identified in README.           | Not yet tested                                                                                                                                                                                                                                                               | Not yet tested           |
| Signed-out repository: root URL is public and current files are readable.                           | Not yet tested                                                                                                                                                                                                                                                               | Not yet tested           |

## One finding

TODO: Describe one real issue and repair/retest. If no issue was found, state that honestly and explain which check gave you confidence. Leave unresolved issues visible rather than inventing results.
