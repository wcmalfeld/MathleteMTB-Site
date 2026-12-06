# Floating Calculator

**Spec:** `product-specs/floatingCalculator.md` · built 2026-12-06

A calculator button sits in the bottom-right corner of every Mathlete lesson and lab. It opens a scientific calculator that floats above the page. Students can work out a number without leaving the page, losing their place or scrolling.

## Owner decision

**It's available everywhere, except during a final challenge** (2026-12-06). A few labs grade the arithmetic itself, such as Dream Line Project's order of operations and Project Evolve's powers. So the calculator steps aside while a student is on a lab's final challenge, and certification shows what they can do alone.

How this works:
- **Mission-shell labs (25 of them):** when the shell's final page (`article.ms-final`) is on screen, the panel closes and the button hides. A short note says "The calculator is off during the final challenge. Your calculation is saved." The button comes back when the student leaves the final.
- **A locked final:** this has no questions yet, so it keeps the calculator.
- **The other 8 pages** (the two physics lessons, Jump Lab, Berm Lab, Carve Lab, Jump Trajectory Lab and the standalone Gear Ratio, Strava Showdown and Trail Builder labs) have no separate certification screen. Their "final challenge" is an activity inside the lesson, and the physics ones need a calculator, so it stays on.

## How it fits the site

The PRD asks for one component mounted in a shared app shell. This site has none: every lab is its own static page. So the shared component is **one site module**, loaded by a single tag on each lab page, as Lock In is:

```html
<script type="module" src="../../js/calculator.js?v=1"></script>
```

**check-site** makes sure:
- every lab page loads it exactly once
- it never uses `eval`, `new Function` or `innerHTML`
- its styles are scoped
- the lesson kit doesn't know about it

**Adding a lab:** a new lab page needs the tag, or check-site fails. Jump Lab's page is a copied build, so re-add the tag if that page is replaced.

## Files

The PRD asks for four separate parts.

| PRD part | File | What it does |
|---|---|---|
| CalculatorEngine | `js/calc-engine.js` | Tokenizer and recursive-descent parser; evaluation in DEG or RAD; error messages; display formatting; the spoken form for screen readers. Pure, with no DOM. |
| CalculatorState | `js/calc-state.js` | The input (one piece per key, so ⌫ removes `sin(` at once), the last answer (`Ans`), the angle mode, errors, ±, and continuing after `=`. Pure, with no DOM. |
| FloatingCalculatorButton + CalculatorPanel | `js/calculator.js` | The button, the panel, keyboard handling, dragging, the compact layout, stepping aside for finals, and sessionStorage. It builds the DOM with `createElement` and adds its own stylesheet. |
| Styles | `css/calculator.css` | Everything is under `.mcalc`. It uses the site's dark palette, Lock In's accent `#E36A40` and the site's fonts. |
| Tests | `scripts/test-calculator.mjs` | 155 offline checks of the engine and the state. |

No dependencies were added.

## The math

**Parsing.** The expression is turned into tokens and read by a recursive-descent parser. Nothing the student types is ever run as code, and unknown characters are rejected.

**Order of operations**, from loosest to tightest:
1. `+` and `−`
2. `×`, `÷` and implicit multiplication (`2π`, `3(4)`, `2√9`)
3. unary minus, so −2² = −4
4. `^`, which is right-associative, so 2^3^2 = 512
5. the postfix operators `!`, `²`, `%` (÷ 100) and `⁻¹` (the reciprocal)

Brackets left open at the end are closed automatically. After `=`, the display shows them closed.

**Functions:** sin, cos, tan, sin⁻¹, cos⁻¹, tan⁻¹, log (base 10), ln, √, x², xʸ, 1/x and x!, plus the constants π and e. **DEG is the default**, and it's always shown: in the header toggle and as a badge in the display.

**Precision:**
- Values are kept at full double precision. Only the display rounds, to 12 significant digits, so 0.1 + 0.2 shows 0.3.
- Above 10¹² or below 10⁻⁶, the display uses scientific notation (`1.5 × 10¹⁵`).
- Trigonometry and log results are snapped to 15 significant digits, so sin 30° is exactly 0.5, cos 90° is 0 and log 1000 is 3.

**Errors** show a helpful message instead of a misleading number:
- dividing by zero (including 0⁻¹ and 0 to a negative power), and 0⁰
- the square root of a negative number
- the log or ln of zero or a negative number
- sin⁻¹ or cos⁻¹ outside −1 to 1
- tan at 90° (or π/2) plus any multiple of 180° (or π)
- the factorial of a non-integer or a negative number
- results too large to show (from 171!, or 10⁴⁰⁰)
- a negative number to a fractional power, except real odd roots: (−8)^(1/3) = −2
- unfinished expressions: while the student is still typing, the preview just waits

## Behaviour

- **Opening and closing:**
  - Click the button (it then shows ×) or the panel's ×, or press Escape. Clicking elsewhere on the page doesn't close it.
  - Opening doesn't scroll or reflow the page.
  - On open, focus goes to the panel, ready to type. On close, focus returns to the button.
  - Focus is never trapped: Tab and Shift+Tab move in and out.
- **Display:**
  - The expression shows small, above a large result.
  - While the student types, a muted live preview (`= 60`) shows the value of what's typed so far.
  - After `=`, the expression shows with "=" and the answer is shown large.
  - A long expression scrolls inside the display, so it never overflows.
- **Continuing:**
  - After `=`, an operator carries on from the answer (`Ans + …`), and a number starts again.
  - ± negates the number being typed, or the answer.
- **Keeping the calculation:**
  - Closing keeps the calculation.
  - It's also kept in `sessionStorage` (`mathlete.calculator`) for this browser tab, so it's still there in the next lab, with the angle mode.
  - It expires after 30 minutes away, or when the tab closes. That's how it "resets when the student leaves".
  - A saved calculation is checked on restore: only real calculator pieces are accepted.
- **Keyboard** (when focus is in the panel):
  - digits, `+ - * / ^ ( ) . % !`
  - `x` for ×, `p` for π, and a comma as the decimal point
  - Enter or `=` to evaluate, Backspace to delete, Delete for AC, Escape to close
  - Enter or Space on a focused key presses that key, as buttons always do.
  - Typing in a lab's own answer box goes to that box, never to the calculator.
- **Dragging** (the PRD's optional enhancement):
  - Drag the panel by its header. It stays inside the viewport, and the keys and header buttons still work.
  - The position resets on reload, or on the next page.
- **Screen sizes:**
  - **Desktop:** 360 × about 540 px, with the full scientific keypad.
  - **Up to 520 px wide, or 720 px tall:** a compact panel, with the scientific keys behind a "Functions" toggle.
  - **Phones:** the panel spans the width (8 px margins) and scrolls inside itself if needed.
  - Every target is at least 44 px on touch screens.
  - The button respects safe-area insets.
  - On narrow screens, a 76 px spacer at the end of the page keeps the last control from sitting under the button.
- **Accessibility:**
  - The panel is a named, non-modal dialog ("Calculator").
  - Every key has a name ("inverse sine", "square root", "change sign" …).
  - The expression and result have spoken labels ("Expression: open bracket 12 times 4 …"), and the angle mode is an "Angle mode" group with pressed states.
  - Results and errors are announced in a polite live region ("6 times 7 equals 42").
  - Focus rings are visible, and the colours meet contrast.
  - Reduced motion turns the transitions off.
  - Printing hides the calculator.
- **Other floating elements:**
  - The site's reward pop-ups (`.mtx-host`, also bottom right) are lifted above the button, and move to the left while the panel is open.
  - The z-index sits just below those pop-ups, above everything in the labs.

## Checks run (2026-12-06)

```
node scripts/test-calculator.mjs   →  155 passed, 0 failed
node scripts/check-site.mjs        →  581/581 checks passed   (6 new Calculator checks)
offline suites                     →  32 pass, 0 fail
```

**Browser acceptance run** (headless Chrome, scratchpad `e2e/calc-e2e.mjs`): **68 ok, 0 failed.** It covered:
- all 33 lab pages: one fixed button, bottom right, with no errors
- a long lesson at its top, middle and bottom: the button visible, no scroll jump and no layout change, the panel inside the viewport
- the PRD §12 sums by clicking keys, the live preview, DEG and RAD, seven error cases, the keyboard, Escape and focus return, focus not trapped
- clicking outside doesn't close it, and reopening keeps the calculation
- typing in a lab's answer box goes to the lab
- dragging and the edge stop
- the next lab keeps the calculation, with one instance
- a locked final keeps it; the final page hides it, with the note, and leaving brings it back; Newton's Laws keeps it
- 390 × 844, 360 × 640 and 820 × 1180
- the accessibility names and announcement, reduced motion and print

Screenshots were looked at: desktop open, phone with the functions open, and the final note.

**Regression runs with the calculator present:**
- Quad Sheet run-through: 75/75, including the real unlocked final, where the calculator steps aside
- Lock In acceptance: 36/36
- Dream Line Project run-through: 53/53

## Limits

- **No real devices:** iOS Safari and Android Chrome were emulated in headless Chrome. Real screen readers (VoiceOver, NVDA) weren't used: only the names and live-region text were checked.
- **The final rule covers only the mission shell.** Older labs have no final screen, so the calculator stays on there.
- **Percent is ÷ 100,** as on scientific calculators. `200 × 15%` = 30, but `200 + 15%` = 200.15 (not 230, as some shop calculators give).
- **Implicit multiplication has the same precedence as × and ÷,** so `6 ÷ 2(1 + 2)` = 9.
- **No history, graphing or equation solving,** as the PRD's MVP scope says.
