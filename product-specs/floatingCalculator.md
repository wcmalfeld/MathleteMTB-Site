# PRD: Mathlete MTB — Floating Scientific Calculator

**Product:** Mathlete MTB  
**Feature:** Floating Calculator  
**Priority:** High  
**Version:** MVP  
**Target:** All Lessons and Labs

---

## 1. Product Overview

Implement a floating scientific calculator that is accessible throughout every Mathlete MTB lesson and lab.

The calculator should be accessible through a persistent floating button positioned near the bottom-right corner of the screen.

When clicked, the button opens a compact calculator interface that floats above the lesson or lab content.

Students should be able to perform calculations at any point during a lesson or activity without navigating away, interrupting their work, or losing their place.

The experience should feel like a natural extension of the Mathlete MTB learning environment: clean, modern, intuitive, and immediately accessible.

## 2. Primary User Experience

### A. Floating Calculator Button

Display a persistent floating calculator button on every lesson and lab page.

**Behavior:**
- Remain fixed to the browser viewport while the student scrolls.
- Position in the bottom-right corner.
- Remain visible regardless of the student's scroll position.
- Use a calculator icon.
- Have a subtle shadow and clear visual separation from the background.
- Include a subtle hover animation.
- Remain above lesson content and interactive lab elements through appropriate z-index management.

The button should be small enough not to distract from the learning experience but prominent enough that students can easily find it.

Suggested appearance:

- Circular or rounded-square button.
- Calculator icon.
- Mathlete MTB design language.
- Subtle hover and active states.

Do not use an oversized button or obstruct important page content.

### B. Opening the Calculator

When the student clicks the floating button:

1. A calculator panel opens above or near the floating button.
2. The calculator appears as a floating overlay.
3. The student remains on the same page and at the same scroll position.
4. The calculator is immediately ready for input.
5. The floating button changes to a close icon or otherwise clearly communicates how to close the calculator.

The calculator should open smoothly, using a subtle transition rather than a disruptive animation.

### C. Closing the Calculator

The calculator should close when:
- The student clicks the close button.
- The student clicks the floating calculator button again.
- The student presses Escape on their keyboard.

Closing the calculator should not clear the current calculation.

When reopened, preserve the previous calculation and displayed result until the student clears or replaces it.

Do not close the calculator simply because the student clicks elsewhere on the lesson page.

## 3. Calculator Functionality

Implement a scientific calculator suitable for high school mathematics and introductory physics.

### A. Basic Arithmetic

Support:

- Addition (+)
- Subtraction (-)
- Multiplication (×)
- Division (÷)
- Parentheses
- Decimal numbers
- Negative numbers
- Percentages
- Order of operations

The calculator must correctly follow standard mathematical precedence rules (PEMDAS).

### B. Scientific Functions

Include:

| Function | Description |
|---|---|
| √x | Square root |
| x² | Squared |
| xʸ | Exponentiation |
| 1/x | Reciprocal |
| sin | Sine |
| cos | Cosine |
| tan | Tangent |
| sin⁻¹ | Inverse sine |
| cos⁻¹ | Inverse cosine |
| tan⁻¹ | Inverse tangent |
| log | Base-10 logarithm |
| ln | Natural logarithm |
| π | Pi constant |
| e | Euler's number |
| ! | Factorial |

Support both degree and radian modes for trigonometric functions.

Make the current angle mode clearly visible and easy to switch between.

Default to DEG (degrees).

### C. Additional Controls

Include:
- AC (all clear)
- Backspace/delete
- Equals (=)
- Sign toggle (+/-)
- Decimal point
- Parentheses
- Percentage (%)

The calculator should support entering expressions with multiple operations before evaluating them.

For example:

`(12 × 4) + √144`

The student should be able to see the expression they are entering, not just the final result.

### D. Calculation Display

The calculator should have a clear visual hierarchy:

1. A smaller expression display showing the current input.
2. A larger result display showing the evaluated answer.
3. A responsive keypad.

When an expression is entered, show the evaluated result when appropriate.

When the student presses equals, display the final answer clearly.

Support long numbers and expressions without overflowing the display. Use appropriate precision and formatting without silently reducing calculation accuracy.

## 4. Interface Design

The calculator should look like a premium educational tool rather than a generic operating-system calculator.

### Design Direction

- Minimalist.
- Modern.
- Clean typography.
- Consistent with Mathlete MTB's existing visual language.
- Excellent spacing and button hierarchy.
- Subtle shadows and borders.
- Smooth but restrained animations.

### Suggested Layout

**Calculator Header**
- Title: Calculator
- DEG/RAD toggle.
- Close button.

**Display Area**
- Current expression.
- Large calculation result.

**Keypad**
- Scientific functions.
- Numbers.
- Arithmetic operators.
- Clear and delete controls.
- Equals button.

Scientific functions should be organized logically so the interface doesn't become cluttered.

Use a responsive layout:
- Desktop: show the full scientific calculator.
- Tablet: maintain a usable floating panel.
- Mobile: use a compact but readable layout that fits within the viewport.

On smaller screens, consider a collapsible scientific-function section so the calculator does not occupy the entire screen.

### Suggested Desktop Dimensions

Aim for approximately 340–390px wide and 450–550px tall, adjusting based on the existing design system and available viewport space.

The panel should remain fully visible within the viewport.

## 5. Floating Behavior and Positioning

This is one of the most important parts of the feature.

The calculator button must be implemented as a fixed-position interface element, not as a normal page element.

Requirements:

- Position: fixed to the viewport.
- Default placement: bottom-right.
- Maintain consistent spacing from the right and bottom viewport edges.
- Remain accessible while scrolling through long lessons and labs.
- Ensure the calculator panel opens within viewport boundaries.
- Avoid being hidden behind navigation bars, headers, footers, dialogs, or other floating UI.
- Account for mobile safe-area insets.
- Ensure it does not unintentionally block important interactive elements.

The calculator should not change the page layout or cause content to jump when it opens.

### Optional Enhancement: Draggable Calculator

If straightforward to implement within the existing architecture, allow students to drag the open calculator panel to another location on the screen.

This should be optional for the MVP, not a reason to delay the core feature.

If implemented:
- Keep the panel inside viewport boundaries.
- Provide a clear drag handle.
- Prevent dragging from interfering with keypad interaction.
- Reset to the default position when the page is refreshed.

## 6. Architecture and Implementation

### Shared Calculator Component

Build the calculator as a reusable global component.

Do not individually implement it on every lesson or lab page.

Identify the common parent layout or application shell that contains all Mathlete MTB lessons and labs.

Mount the floating calculator component at this shared level.

The component should be accessible across:
- Algebra lessons.
- Geometry lessons.
- Precalculus lessons.
- Physics lessons.
- Jump Lab.
- Suspension Setup Studio.
- Cornering and Berm Lab.
- All future Mathlete MTB labs.
- Any additional lesson or activity pages.

Do not add the calculator to unrelated pages unless the existing application architecture makes that the most appropriate shared placement.

### Component Architecture

Keep the following concerns modular:

1. **FloatingCalculatorButton:** Controls opening and closing.
2. **CalculatorPanel:** Displays the calculator interface.
3. **CalculatorEngine:** Handles expression parsing and mathematical evaluation.
4. **CalculatorState:** Maintains input, result, angle mode, and calculation state.

Use the existing state-management conventions in the application.

Do not introduce unnecessary dependencies.

### Mathematical Evaluation

Use a reliable mathematical expression parser or calculator library if the project already has one.

Do not evaluate user-entered expressions using JavaScript `eval()` or `new Function()`.

Ensure mathematical expressions are parsed safely and validated before evaluation.

The calculator should handle:
- Invalid expressions.
- Division by zero.
- Negative square roots.
- Invalid logarithms.
- Trigonometric domain errors.
- Factorial inputs outside the supported domain.
- Very large or small numbers.

Display helpful error states instead of crashing or displaying misleading results.

## 7. State Management and Navigation

The calculator should behave consistently when students navigate through lessons and labs.

Requirements:
- Opening and closing the calculator must not affect the student's current page.
- Closing the calculator should preserve the current calculation.
- Navigating between lessons/labs should not create duplicate calculator instances.
- There should only be one active calculator panel.
- The calculator should reset appropriately when the student leaves the Mathlete MTB learning experience entirely.

For the MVP, calculation history does not need to persist between page reloads.

## 8. Keyboard and Accessibility

Support keyboard-based calculator input when appropriate.

Suggested keyboard mappings:
- 0–9: Numbers.
- +, -, *, /: Operators.
- Enter or =: Evaluate.
- Backspace: Delete last character.
- Escape: Close calculator.
- .: Decimal point.
- Parentheses: Expression grouping.

Accessibility requirements:
- Use semantic buttons.
- Provide accessible labels for scientific functions.
- Include visible keyboard focus states.
- Ensure sufficient color contrast.
- Manage focus appropriately when the calculator opens and closes.
- Make the calculator usable with keyboard navigation.
- Ensure screen readers can identify the calculator, expression, result, and active angle mode.

Do not trap keyboard focus unnecessarily while the student is working on the lesson.

## 9. Performance Requirements

- The calculator should open immediately without noticeable loading.
- Do not load unnecessary external assets.
- Avoid unnecessary re-renders of lesson and lab components.
- Keep mathematical evaluation responsive.
- Do not interfere with existing lab animations, simulations, or interactive features.
- Ensure calculator interactions do not cause page scrolling or layout shifts.

## 10. Implementation Scope

### Included in MVP

- Persistent floating calculator button.
- Calculator available on every lesson and lab.
- Floating scientific calculator panel.
- Basic arithmetic.
- Scientific functions.
- Degree and radian modes.
- Expression display.
- Live result preview where practical.
- All-clear and backspace.
- Error handling.
- Keyboard support.
- Responsive desktop, tablet, and mobile interfaces.
- Preserved calculations when closing and reopening.
- Shared component architecture.

### Not Included in MVP

Do not expand the project into a full mathematics platform.

Avoid:
- Graph plotting.
- Equation solving.
- Symbolic algebra.
- Step-by-step equation explanations.
- Saved calculation history.
- Cloud-synced calculations.
- User-customizable calculator themes.
- Multiple calculator modes or specialized physics calculators.

These could be considered in future iterations.

## 11. Acceptance Criteria

The feature is complete when:

1. A floating calculator button appears on every lesson and lab.
2. The button remains visible when scrolling through the entire page.
3. Clicking the button opens the calculator without changing the page's scroll position.
4. Clicking the button again closes the calculator.
5. The calculator remains accessible throughout the lesson/lab.
6. Basic arithmetic functions correctly.
7. Scientific functions produce mathematically correct results.
8. Degree and radian modes work correctly.
9. The calculator follows correct order of operations.
10. The expression and resulting answer are clearly displayed.
11. Closing and reopening the calculator preserves the current calculation.
12. Invalid inputs and mathematical errors are handled gracefully.
13. Keyboard input works as expected.
14. The calculator works on desktop, tablet, and mobile.
15. The calculator does not interfere with existing lesson or lab functionality.
16. Only one calculator instance is present at a time.

## 12. Testing Requirements

Test the following:

**Floating Behavior**
- Open a long lesson and scroll to the bottom.
- Confirm the calculator button remains visible.
- Open the calculator at the top, middle, and bottom of the page.
- Confirm the calculator panel remains within the viewport.

**Mathematical Accuracy**
- `5 + 5 = 10`
- `12 × 8 = 96`
- `(12 + 8) × 3 = 60`
- `√144 = 12`
- `2³ = 8`
- `sin(30°) = 0.5`
- `cos(60°) = 0.5`
- `log(100) = 2`
- `ln(e) = 1`
- `5! = 120`

**User Experience**
- Open and close the calculator multiple times.
- Confirm calculations are retained after closing.
- Navigate between two different labs.
- Confirm there is only one calculator instance.
- Confirm that the calculator does not cover essential lesson controls.
- Test on a narrow mobile viewport.
- Test keyboard interactions.

## 13. Instructions for Claude Code

Before implementation:

1. Inspect the existing Mathlete MTB codebase.
2. Identify the application shell, routing architecture, shared layouts, lesson components, and lab components.
3. Determine the best common parent component for mounting the floating calculator.
4. Inspect existing UI components and styling conventions.
5. Check whether the application already has a mathematical expression parser or calculator dependency.

Then implement the feature using the existing application architecture.

**Critical instructions:**
- Build one shared calculator, not separate calculators for each lesson or lab.
- Ensure the floating button is fixed to the viewport rather than scrolling away with page content.
- Preserve the existing visual design and functionality of lessons and labs.
- Do not use unsafe JavaScript expression evaluation.
- Do not allow the calculator panel to cause page layout shifts.
- Make the implementation modular and extensible.
- Prioritize mathematical correctness over unnecessary visual complexity.

After implementation, provide:
- A summary of the components and files created or modified.
- An explanation of the shared component architecture.
- The mathematical evaluation approach and any dependencies added.
- Confirmation that the acceptance criteria have been tested.
- Any remaining limitations.

---

**Product Vision:** The Mathlete MTB calculator should always be one click away. Whether a student is calculating jump height, solving a quadratic equation, working through a physics problem, or exploring suspension geometry, they should have the mathematical tools they need without ever leaving the experience.