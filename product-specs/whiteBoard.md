# PRD: Mathlete MTB — Collaborative Tutoring Whiteboard

**Product:** Mathlete MTB  
**Feature:** Collaborative Whiteboard / Tutoring Workspace  
**Priority:** High  
**Version:** 1.0 — MVP  
**Inspiration:** TutorBoard, Excalidraw, and modern collaborative learning platforms

---

# 1. Product Vision

Build a fully integrated, real-time collaborative whiteboard directly into Mathlete MTB.

The goal is to give tutors and students a shared digital workspace where they can work through mathematical problems, draw diagrams, annotate worksheets, write equations, and teach concepts together in real time.

The experience should feel similar to TutorBoard, but native to the Mathlete MTB platform and designed specifically for our educational environment.

A student should be able to open an Algebra 1 lesson, launch the whiteboard, and immediately work alongside their tutor without opening another application or navigating away from the learning experience.

The whiteboard should support:
- One-on-one tutoring.
- Independent student practice.
- Live mathematical demonstrations.
- Collaborative problem-solving.
- Worksheet and PDF annotation.
- Visual explanations of mathematical and scientific concepts.
- Saving and reviewing student work.

**Core principle: Make Mathlete MTB a place where students can learn independently AND receive personalized, interactive instruction.**

# 2. Primary User Experience

## A. Whiteboard Access

Add a prominent **Whiteboard** button to every Mathlete MTB lesson and lab.

The button should be accessible regardless of where the student is within the learning experience.

Use the existing shared lesson/lab layout so this functionality is implemented once and available everywhere.

When clicked:
1. Open the whiteboard inside the Mathlete MTB application.
2. Preserve the student's current lesson and scroll position.
3. Open the most recently saved board associated with that lesson/student, if one exists.
4. Otherwise, create a new board.
5. Allow the user to immediately begin writing or drawing.

Do not send the student to an external website.

## B. Whiteboard Display

The whiteboard needs enough space to make actual teaching comfortable.

Desktop:
- Open in a large workspace overlay or dedicated in-app workspace.
- Use most of the available screen.
- Keep Mathlete MTB navigation and a clear Back to Lesson control accessible.
- Avoid making the workspace so small that writing equations becomes difficult.

Tablet:
- Support full-screen whiteboard mode.
- Prioritize drawing space and touch interaction.

Mobile:
- Open in full-screen mode.
- Use a responsive toolbar.
- Keep controls accessible without covering the drawing surface.

The whiteboard should open and close without causing the underlying lesson to lose its state.

# 3. User Roles and Collaboration

There are two primary user roles.

### Tutor

The tutor can:
- Create a whiteboard session.
- Invite a student.
- Draw and write on the board.
- Control student editing permissions.
- Add pages and documents.
- Save and export student work.
- Clear or reset the board.
- End a collaborative session.

### Student

The student can:
- Join a tutoring session.
- See the tutor's work in real time.
- Write and draw on the shared board.
- Solve problems independently.
- Annotate diagrams and worksheets.
- Undo their own work.
- Review saved work.
- Continue working independently when the tutor is not connected.

### Real-Time Collaboration

The two users must be working on the same board.

When the tutor draws something, the student should see it appear immediately.

When the student writes something, the tutor should see it immediately.

Synchronize:
- Freehand strokes.
- Text.
- Shapes.
- Erasures.
- Object movement.
- Page changes.
- Uploaded documents.
- Shared annotations.
- Board state.

The system must support two people editing simultaneously without one person's changes accidentally overwriting the other's work.

Show both users' presence in the workspace, including:
- Name or display name.
- Online status.
- Live cursor or pointer position.
- Role (Tutor or Student).

Use distinct cursor colors so users can easily identify one another.

The interface should display connection status, such as:
- Connected.
- Reconnecting.
- Offline.

Do not silently discard work during connection interruptions.

# 4. Whiteboard Drawing Tools

The drawing interface is the core of this feature. It should feel intuitive enough that a student can start writing immediately without needing a tutorial.

## A. Drawing Tools

Include the following tools:

| Tool | Functionality |
|---|---|
| Pen | Freehand writing and drawing |
| Highlighter | Transparent highlighting |
| Eraser | Erase individual strokes or objects |
| Select | Select, move, resize, and delete objects |
| Text | Insert typed text |
| Line | Draw straight lines |
| Arrow | Point to specific information |
| Rectangle | Create rectangular shapes |
| Circle | Create circular shapes |
| Triangle | Create triangular shapes |
| Laser Pointer | Temporarily point to something without permanently marking the board |

### Pen Customization

Allow users to choose:
- Multiple pen colors.
- Multiple stroke thicknesses.
- Highlighter colors.
- Eraser size.

Support mouse, touchscreen, stylus, and Apple Pencil where supported by the selected drawing engine.

Use pointer pressure information when the device and drawing engine support it.

Prioritize low-latency handwriting.

### Eraser Behavior

Support:
- Whole-stroke erasing.
- Object erasing.
- Clear-page action.

Student erasing should not automatically delete protected tutor content.

### Undo / Redo

Include undo and redo controls.

Important:
- Each participant should be able to undo their own actions without unexpectedly undoing the other participant's work.
- Undo/redo behavior must be compatible with real-time collaborative editing.
- Clearing an entire page should require confirmation.

# 5. Mathematics-Specific Features

This is where Mathlete MTB should go beyond a generic whiteboard.

## A. Equation Editor

Add a mathematical equation tool.

Students and tutors should be able to insert properly formatted mathematical notation.

Support:
- Fractions.
- Exponents.
- Square roots.
- Subscripts.
- Superscripts.
- Greek letters.
- Variables.
- Summation notation.
- Trigonometric functions.
- Algebraic expressions.
- Mathematical symbols.

Use a suitable mathematical rendering system such as KaTeX or an equivalent solution.

Equations should be rendered cleanly and remain movable and editable as appropriate.

## B. Grid and Paper Backgrounds

Include selectable board backgrounds:

1. Blank whiteboard.
2. Graph paper.
3. Lined paper.
4. Dot grid.
5. Coordinate plane.

These should be selectable per page.

Make graph paper and coordinate planes particularly useful for Algebra, Geometry, and Precalculus.

## C. Geometry Tools

Include basic geometric instruments:

- Ruler.
- Protractor.
- Compass.

The protractor and compass should be interactive tools rather than static images.

Students should be able to use them to demonstrate angles, measure geometry, draw circles, and construct diagrams.

If these instruments require significant custom development, prioritize the ruler and protractor first and place the compass in the next iteration.

# 6. Pages and Documents

A tutoring session should support multiple pages.

### Page Management

Allow users to:
- Create a new page.
- Rename a page.
- Delete a page.
- Duplicate a page.
- Navigate between pages.
- Reorder pages.

Display small page thumbnails in an accessible sidebar.

Each page should maintain its own drawing state and background.

### Document Upload

This is an important feature.

Allow tutors and students to upload:
- PDF worksheets.
- Math problems.
- Test preparation materials.
- Photos of handwritten work.
- Images and diagrams.

Supported formats:
- PDF.
- PNG.
- JPG/JPEG.

When a PDF is uploaded:
1. Render its pages within the whiteboard workspace.
2. Allow users to navigate between document pages.
3. Allow both users to write and draw directly over the document.
4. Preserve annotations separately from the original document.
5. Automatically save the annotated document with the whiteboard session.

Do not flatten all annotations into the original uploaded document during editing.

The original file should remain intact.

Set reasonable file-size and page-count limits for the MVP and validate uploaded files securely.

# 7. Tutor Controls and Permissions

Tutors must be able to control the collaboration experience.

### Student Drawing Permissions

Add a simple control in the toolbar:

**Student Can Draw: ON / OFF**

When turned off:
- The student can still view the whiteboard.
- The student cannot modify existing objects or add drawings.
- The tutor retains full control.

When turned on:
- Both participants can draw and interact.

### Protect Tutor Work

Implement an option that prevents students from accidentally erasing or modifying tutor-created content.

At minimum:
- Track which user created each object or stroke.
- Enforce edit permissions by role and object ownership.
- Allow tutors to protect their work.
- Allow tutors to unlock content when collaboration requires it.

### Tutor Pointer

Add a dedicated pointer mode so a tutor can direct attention to a particular equation, diagram, or section of a worksheet without drawing permanently.

This should be synchronized with the student.

### Session Management

Tutors should be able to:
- Start a new session.
- Resume an existing session.
- Invite a student.
- Admit a student waiting to join.
- Remove a participant.
- Revoke an invitation.
- End the session.

For the MVP, prioritize two-person collaboration (one tutor and one student).

Do not unnecessarily build group classrooms yet.

# 8. Session Creation and Student Invitations

The collaboration experience needs to be simple.

### Tutor Workflow

1. Tutor opens the student's lesson or lab.
2. Tutor clicks Whiteboard.
3. Tutor clicks Start Live Session.
4. Mathlete MTB creates a private whiteboard session.
5. Tutor invites the student through their existing Mathlete MTB account or a secure invitation link.
6. Student opens the invitation.
7. Student enters a waiting room.
8. Tutor admits the student.
9. Both participants enter the same shared board.

### Student Workflow

1. Student logs into Mathlete MTB.
2. Student opens the corresponding lesson or lab.
3. Student clicks Whiteboard.
4. The active tutoring session is displayed.
5. Student joins the session.
6. Both users work on the same board.

### Security Requirements

- Use private, unguessable invitation tokens.
- Do not expose predictable session identifiers as authorization.
- Allow tutors to revoke invitation links.
- Use authenticated access wherever possible.
- Enforce room membership and permissions on the backend.
- Prevent unauthorized users from accessing another student's board.
- Avoid creating public, discoverable whiteboard rooms.

If students join through an invitation link without an account, use a secure, role-scoped guest invitation with expiration and revocation.

The tutor should control entry into the session.

# 9. Saving and Student Work History

The whiteboard should automatically save work.

A student should never have to remember to click Save.

### Automatic Saving

- Automatically save changes as users draw.
- Debounce frequent updates to prevent excessive database writes.
- Maintain a durable collaborative state.
- Display a subtle saved/saving indicator.
- Recover the most recent saved state after refreshes or accidental disconnections.

Do not rely solely on local browser storage for permanent student work.

### Board Organization

Associate whiteboards with:
- Student.
- Tutor.
- Course.
- Lesson or lab.
- Session.
- Creation date.
- Last modified date.

For example:

Student: Barrett  
Course: Physics  
Lesson: Kinematics  
Session: December 2026

### Reopening Previous Work

Allow tutors and students to reopen previous whiteboard sessions.

When reopening a board:
- Restore all pages.
- Restore drawings and annotations.
- Restore uploaded documents.
- Preserve the original content.
- Allow users to continue working.

### Exporting

Provide:
- Export as PDF.
- Export individual pages as PNG.
- Download the complete session as a PDF.

Make exports clean and readable.

# 10. Integration With Existing Mathlete MTB Features

The whiteboard should integrate with the existing platform rather than become a disconnected tool.

### Lesson and Lab Integration

The Whiteboard button should appear in the shared layout used by:
- Algebra 1.
- Algebra 2.
- Geometry.
- Precalculus.
- Physics.
- Jump Lab.
- Suspension Setup Studio.
- Cornering and Berm Lab.
- All future Mathlete MTB lessons and labs.

### Scientific Calculator

Reuse the existing Mathlete MTB floating calculator rather than creating a duplicate calculator implementation.

Make it accessible from within the whiteboard workspace.

For the MVP, the calculator can operate independently for each participant.

A future enhancement can allow tutors to share the calculator display and demonstrate calculator inputs to students in real time.

### Lock In Music

The existing Lock In feature should continue working independently.

Opening the whiteboard should not interrupt music playback.

### Lesson Context

Where practical, pre-associate a board with the lesson or lab from which it was opened.

For example, if the tutor opens the whiteboard from Jump Lab, the session should be associated with Jump Lab automatically.

This will make finding and reviewing student work much easier.

# 11. Technical Architecture

This is a critical part of implementation.

Do not build an entire drawing engine from scratch.

Use an existing, customizable drawing library and a proper real-time collaboration architecture.

### Recommended Starting Point: Excalidraw

Evaluate `@excalidraw/excalidraw` as the drawing engine.

Reasons:
- React integration.
- Customizable editor.
- Freehand drawing.
- Shapes and arrows.
- Text and image support.
- Export capabilities.
- MIT license.

However, distinguish the embedded editor from the hosted Excalidraw application. The npm editor does not automatically provide a complete hosted tutoring room, persistent database, or secure collaboration infrastructure.

### Real-Time Synchronization

Implement collaboration using a proper collaborative data model.

Evaluate:
- Yjs with an appropriate WebSocket provider.
- Liveblocks Sync and Presence.
- Another compatible CRDT-based solution if better supported by the existing stack.

Do not simply broadcast entire canvas snapshots after every drawing update. This can cause race conditions, overwritten changes, and poor performance.

The system must support concurrent changes and independent user actions.

Use presence data for temporary information such as:
- Live cursors.
- Online status.
- Active tools.
- User selections.

Use persistent synchronized state for:
- Canvas objects.
- Text.
- Drawings.
- Pages.
- Backgrounds.
- Uploaded document references.

### Important Technology Decision

Before implementing, inspect the existing application architecture and select the lowest-complexity reliable stack.

If Excalidraw integration requires excessive custom collaboration work, compare alternatives before committing.

Evaluate tldraw as an alternative, but do not use its SDK in commercial production without confirming and approving the required commercial license and pricing.

Do not introduce multiple overlapping collaboration providers.

### Component Architecture

Keep the whiteboard modular.

Suggested components:

**WhiteboardButton**
- Appears throughout lessons and labs.
- Opens the workspace.

**WhiteboardWorkspace**
- Main application interface.
- Manages panel and full-screen states.

**WhiteboardCanvas**
- Drawing surface.
- Handles drawing, text, shapes, and annotations.

**WhiteboardToolbar**
- Pen, highlighter, eraser, shapes, equation editor, and other tools.

**WhiteboardPageManager**
- Manages pages and document navigation.

**WhiteboardCollaboration**
- Handles presence and real-time synchronization.

**WhiteboardSessionManager**
- Manages room creation, invitations, roles, and permissions.

**WhiteboardPersistence**
- Saves and restores boards.

**WhiteboardExport**
- PDF and image exports.

Use the existing Mathlete MTB state-management and styling conventions where practical.

# 12. Suggested Data Model

Inspect the current database before adding new tables. Reuse existing students, courses, lessons, tutors, and authentication relationships where possible.

Suggested logical entities:

### Whiteboard Sessions

- id
- student_id
- tutor_id
- course_id
- lesson_id
- lab_id
- status
- created_at
- updated_at
- ended_at

### Whiteboard Pages

- id
- session_id
- page_order
- title
- background_type
- canvas_state
- created_at
- updated_at

### Whiteboard Participants

- id
- session_id
- user_id or guest_identity
- role
- can_draw
- is_active
- joined_at

### Whiteboard Files

- id
- session_id
- page_id
- uploaded_by
- file_name
- storage_path
- file_type
- created_at

### Session Invitations

- id
- session_id
- token_hash
- invited_role
- expires_at
- revoked_at
- created_at

The exact schema should be adapted to the existing database and authentication system.

Important:
- Enforce authorization at the database and backend levels.
- Use appropriate row-level security policies if the current platform uses Supabase.
- Store uploaded documents in private storage.
- Use signed URLs when serving protected files.
- Never trust frontend role information alone.

# 13. Performance and Reliability

The whiteboard must feel responsive enough for real-time teaching.

Requirements:
- Smooth freehand drawing.
- Minimal latency between tutor and student.
- Efficient handling of large boards.
- No unnecessary redraws.
- No full lesson rerender when someone draws.
- Autosaving without interrupting drawing.
- Graceful reconnection after network interruptions.
- No loss of confirmed saved work.
- Mobile and tablet performance.
- Efficient management of uploaded PDFs and images.

For the initial release, optimize for one tutor and one student collaborating simultaneously.

Test with long sessions and multiple pages.

# 14. Accessibility and Device Support

Support:
- Desktop browsers.
- Tablets.
- iPad with Apple Pencil.
- Touchscreen laptops.
- Mobile browsers.

Requirements:
- Keyboard-accessible toolbar controls.
- Visible focus indicators.
- Accessible tool labels.
- High-contrast controls.
- Responsive workspace.
- Touch-friendly buttons.
- Pointer Events support for drawing.
- Graceful fallback when advanced stylus features are unavailable.

Prioritize tablet drawing usability. This is an important part of the educational experience.

# 15. Security and Student Privacy

Mathlete MTB is an educational product for young students.

Privacy and security must be designed into the feature.

Requirements:
- Private sessions by default.
- Secure tutor/student permissions.
- No public access to student boards.
- No predictable invitation tokens.
- Revocable access.
- Secure file uploads.
- Server-side authorization.
- Appropriate data retention and deletion controls.
- Avoid storing unnecessary student personal information.

Do not add video recording, audio recording, or AI transcription to this MVP.

Do not introduce third-party advertising or tracking inside the whiteboard.

# 16. Implementation Phases

Build this incrementally so the essential experience works before expanding into advanced functionality.

## Phase 1 — Core Whiteboard

Build:
- Whiteboard access across lessons and labs.
- Large responsive workspace.
- Drawing engine integration.
- Pen and highlighter.
- Eraser.
- Text.
- Basic shapes and arrows.
- Color and stroke thickness.
- Undo and redo.
- Blank, graph, lined, and dot-grid pages.
- Multiple pages.
- Basic export.

**Milestone:** A student and tutor can independently use a polished Mathlete MTB whiteboard.

## Phase 2 — Real-Time Tutoring

Build:
- Private collaborative sessions.
- Tutor and student roles.
- Secure invitation links.
- Waiting room.
- Real-time drawing synchronization.
- Live cursors.
- Presence indicators.
- Student drawing permissions.
- Protected tutor content.
- Reconnection handling.

**Milestone:** A tutor and student can work together on the same board in real time.

This is the most important milestone for the product.

## Phase 3 — Documents and Persistence

Build:
- Automatic cloud saving.
- Session history.
- Reopening previous boards.
- PDF upload.
- Image upload.
- PDF annotation.
- PDF export.
- Board organization by student and course.

**Milestone:** Tutors can reliably use Mathlete MTB as their primary tutoring workspace.

## Phase 4 — Mathlete-Specific Enhancements

Build:
- Mathematical equation editor.
- Protractor.
- Ruler.
- Compass.
- Coordinate plane tools.
- Integrated scientific calculator.
- Improved board templates.
- Additional MTB-specific drawing tools.

**Milestone:** The whiteboard becomes a specialized math and science teaching environment rather than just a generic drawing canvas.

# 17. Future Opportunities (Not MVP)

Do not implement these unless the core whiteboard is complete and stable.

Potential future features:

- Integrated voice and video calls.
- Shared scientific calculator where both people see the same key presses.
- Session recording.
- Lesson summaries.
- Homework assignment directly from the whiteboard.
- AI-assisted explanations of student work.
- Tutor analytics.
- Parent access to saved work.
- Multi-student collaborative classrooms.
- Mathlete MTB-specific geometry and physics templates.
- Mountain bike diagrams and interactive science tools.

A particularly interesting future feature would be a tutor drawing a jump trajectory directly over a Jump Lab visualization and asking the student to calculate its height, velocity, and flight time.

# 18. Acceptance Criteria

The MVP should not be considered complete until the following work:

### Core Interface
1. Whiteboard button appears across every lesson and lab.
2. Opening the whiteboard does not reset the underlying lesson.
3. Workspace is usable on desktop, tablet, and mobile.
4. Student can immediately draw and write.
5. All core toolbar functions work.

### Collaboration
6. Tutor can create a private tutoring session.
7. Student can securely join.
8. Tutor must admit the student before they enter.
9. Both participants see changes in real time.
10. Both can write and draw simultaneously.
11. Live cursors and participant status work.
12. Student drawing permissions work.
13. Student cannot accidentally erase protected tutor work.
14. Undo/redo does not unexpectedly remove the other participant's changes.
15. Disconnecting and reconnecting does not lose confirmed saved work.

### Saving
16. Whiteboard automatically saves.
17. Refreshing restores saved work.
18. Previous sessions can be reopened.
19. Multiple pages work.
20. PDF and image exports are readable and complete.

### Security
21. Unauthorized users cannot enter private sessions.
22. Invitations can be revoked.
23. Student board data is isolated.
24. Uploaded documents are protected.
25. Backend authorization is enforced.

### Performance
26. Drawing feels smooth.
27. Real-time updates are responsive.
28. The whiteboard does not unnecessarily rerender the lesson.
29. Long sessions remain usable.
30. Mobile and tablet interactions work.

# 19. Testing Requirements

Test the complete experience with two separate browser sessions representing a tutor and student.

**Test 1: Basic collaboration**
- Tutor opens a lesson.
- Tutor starts a session.
- Student joins.
- Tutor draws an equation.
- Student sees the equation immediately.
- Student writes the next step.
- Tutor sees the student's work immediately.

**Test 2: Permissions**
- Tutor disables student drawing.
- Student attempts to draw.
- Drawing is blocked.
- Tutor enables drawing.
- Student can draw.
- Tutor protects their existing work.
- Student cannot erase protected tutor content.

**Test 3: Documents**
- Tutor uploads a PDF.
- Student sees the document.
- Tutor annotates the PDF.
- Student adds their own annotations.
- Both annotations remain saved.

**Test 4: Persistence**
- Both users draw on multiple pages.
- Session is closed.
- Tutor reopens the session.
- All pages and annotations are restored.

**Test 5: Connection**
- Temporarily disconnect the student.
- Tutor continues working.
- Student reconnects.
- Student receives the latest valid board state.
- No saved work disappears.

**Test 6: Security**
- Attempt to open a session using an unauthorized account.
- Confirm access is denied.
- Revoke an invitation.
- Confirm the revoked invitation no longer grants entry.

**Test 7: Devices**
- Test desktop mouse input.
- Test touchscreen input.
- Test Apple Pencil where available.
- Test a narrow mobile screen.

# 20. Instructions for Claude Code

Before implementing anything:

1. Thoroughly inspect the existing Mathlete MTB codebase.
2. Identify the framework, application architecture, authentication, database, storage system, routing, and shared lesson/lab components.
3. Identify how existing students, tutors, and lesson relationships are represented.
4. Inspect the existing calculator and Lock In features so the whiteboard can integrate without duplicating functionality.
5. Evaluate Excalidraw and other appropriate drawing libraries.
6. Evaluate collaboration providers and the complexity of synchronizing drawing state.
7. Check licensing requirements before selecting any commercial SDK.
8. Produce a proposed implementation plan and identify any required infrastructure or environment variables.

Then implement the feature in logical phases.

**Critical development instructions:**

- Do not build a drawing engine from scratch.
- Do not copy TutorBoard's branding, proprietary assets, or exact interface.
- Create a distinct Mathlete MTB experience inspired by the functionality of modern tutoring whiteboards.
- Do not implement fake collaboration using local state alone.
- Do not use naive whole-canvas broadcasting that can overwrite concurrent changes.
- Do not create a separate whiteboard implementation for each lesson or lab.
- Do not allow unauthorized users to access student work.
- Do not compromise existing lessons, labs, calculator functionality, or music playback.
- Avoid unnecessary dependencies and infrastructure.
- Prioritize a reliable shared drawing experience over advanced features.
- Keep the implementation modular so additional teaching tools can be introduced later.

After implementation, provide:

1. Summary of all files created or modified.
2. Explanation of the chosen drawing engine and licensing.
3. Explanation of the real-time collaboration architecture.
4. Database changes and security policies.
5. Any new infrastructure or service accounts required.
6. Completed acceptance tests.
7. Outstanding limitations or future implementation steps.

---

# Final Product Vision

Mathlete MTB should become a complete environment for learning, practicing, and receiving personalized instruction.

A student opens a Jump Lab and works through a mathematical challenge. They can use the scientific calculator, turn on classical music, and open a shared whiteboard with their tutor.

The tutor can demonstrate a concept, draw a diagram, annotate the problem, and then hand the work over to the student.

The student can take control, solve the next step, ask questions, and save their work for future review.

**The goal isn't just to put a whiteboard inside Mathlete MTB. The goal is to make Mathlete MTB a place where great tutoring actually happens.**