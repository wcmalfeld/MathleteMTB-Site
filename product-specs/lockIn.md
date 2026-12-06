# PRD: Mathlete MTB — “Lock In” Classical Music Feature

**Product:** Mathlete MTB  
**Feature:** Lock In — Focus Music Toggle  
**Priority:** Medium  
**Version:** MVP  
**Target:** All Mathlete MTB Labs

---

## 1. Product Overview

Add a prominent **“Lock In”** button to the top of every Mathlete MTB lab.

When a student presses the button, classical instrumental music begins playing in the background, creating an immersive environment that encourages focus, concentration, and engagement with the activity.

The experience should feel intentional and polished: a student opens a lab, presses Lock In, and gets into a focused learning mindset.

The feature should complement the existing lab experience without interfering with lessons, activities, simulations, or other interactive elements.

## 2. Primary User Experience

### Initial State — Music Off

At the top of every lab, display a button:

**♪ Lock In**

- Visually prominent but consistent with the existing Mathlete MTB design system.
- Include a music or headphones icon.
- Use the existing button components and styling conventions wherever possible.
- Position it near the lab title or primary action area.
- It should be easy to find without dominating the page.

### Active State — Music Playing

When the student clicks Lock In:

1. Classical instrumental music begins playing immediately.
2. The button changes to its active appearance.
3. The button label changes to **“Stop Music”**.
4. A subtle visual indicator communicates that music is playing.
5. Optionally display the title and composer of the currently playing piece in a small text element.

The active button should communicate that the music is enabled.

### Stopped State

When the student clicks Stop Music:

- Music stops immediately.
- The button returns to its original Lock In state.
- The active visual indicator disappears.

The experience should be a simple toggle that students can operate without interrupting their work.

## 3. Music Requirements

The feature should use a curated playlist of classical instrumental music.

### Music Characteristics

Prioritize:
- Classical piano.
- Baroque music.
- Classical orchestral music.
- Calm, atmospheric instrumental compositions.
- Music conducive to concentration and sustained problem-solving.

Avoid:
- Music with vocals or lyrics.
- Aggressive or distracting compositions.
- Sudden volume changes.
- Excessively loud or dramatic pieces.

### Playlist Behavior

- Include a minimum of 5 tracks for the initial release, if suitable licensed assets are available.
- Automatically advance to the next track when the current track finishes.
- Loop the playlist continuously.
- Begin playback when the user presses Lock In.
- Do not play music automatically when a page loads.
- Load audio assets only when needed.
- Use a consistent default volume that is comfortable for background listening.

### Licensing Requirements

This is a commercial educational product, so music licensing matters.

Only use recordings that are either:
- Verified public-domain recordings with redistribution rights, or
- Properly licensed recordings that permit commercial use and hosting within Mathlete MTB.

Important: A classical composition being in the public domain does not automatically make a particular recording public domain.

Do not use unauthorized YouTube, Spotify, or other streaming URLs.

Keep track metadata and licensing information documented alongside the audio assets. Include attribution wherever the license requires it. Do not use noncommercial-only recordings.

## 4. Feature Architecture

### Shared Audio Manager

Implement a centralized audio manager rather than creating a separate audio player on every lab page.

The preferred implementation is a shared provider/context or equivalent architecture compatible with the existing Mathlete MTB application.

Responsibilities:

- Maintain the current playback state.
- Manage the active audio element.
- Start, stop, and advance tracks.
- Prevent multiple tracks from playing simultaneously.
- Provide playback state to every lab's Lock In button.
- Handle playback errors gracefully.

### Cross-Lab Behavior

The music experience should persist while students navigate between different Mathlete MTB labs.

For example:

1. Student opens the Jump Lab.
2. Student presses Lock In.
3. Classical music begins.
4. Student navigates to the Suspension Setup Studio.
5. Music continues without restarting.
6. Student presses Stop Music.
7. Music stops.

Mount the shared audio manager at the appropriate parent level in the lab experience so navigating between individual labs does not destroy the player.

Music should stop when the student leaves the lab experience entirely or explicitly stops playback.

Do not create multiple simultaneous audio instances.

### Playback Implementation

Use the most appropriate native audio implementation for the existing technology stack.

For a typical web application, an HTML audio element is sufficient.

Requirements:
- Call the audio playback method directly from the user's button interaction to satisfy browser autoplay restrictions.
- Properly handle the playback promise and errors.
- Support pausing/stopping and restarting playback.
- Preload audio metadata rather than downloading the entire playlist on initial page load.
- Clean up audio resources when the lab experience unmounts.
- Ensure navigation and component re-rendering do not restart playback.

Do not introduce an unnecessary external audio library.

## 5. UI / Design Requirements

The Lock In button should feel like a native Mathlete MTB feature.

Design direction:
- Modern, minimal, premium.
- Consistent with the current Mathlete MTB visual identity.
- A little personality, without feeling childish.
- Smooth, subtle transitions between active and inactive states.
- Clear visual feedback when music is playing.

Suggested button states:

| State | Button Text | Behavior |
|---|---|---|
| Inactive | ♪ Lock In | Starts music |
| Playing | Stop Music | Stops music |
| Playback Error | ♪ Lock In | Allows retry |

When active, consider a subtle animated equalizer or pulsing music indicator. Keep the animation understated.

Do not introduce a large modal, dedicated music page, or intrusive overlay.

The button must work on desktop, tablet, and mobile.

## 6. Accessibility

- Use a semantic button element.
- Support keyboard activation.
- Include a visible keyboard focus state.
- Provide an accessible label describing the action.
- Expose the active state using `aria-pressed` or an equivalent semantic pattern.
- Do not rely on color alone to indicate playback state.
- Ensure music never starts without an explicit user interaction.

## 7. Error Handling

The feature must handle the following scenarios:

**Playback fails:** If the browser prevents playback or an asset fails to load, do not show the playing state. Return the button to Lock In and display a small, unobtrusive message such as "Couldn't start music. Try again."

**Track fails:** If a track fails, attempt to advance to the next available track. Avoid an endless retry loop.

**Playlist ends:** Automatically advance to the next track and loop the playlist.

**Navigation:** Preserve playback between labs without restarting or creating duplicate audio elements.

**Leaving the lab experience:** Stop playback and release audio resources.

## 8. Implementation Scope

### Included in MVP

- Lock In button at the top of every Mathlete MTB lab.
- Centralized audio manager.
- Curated classical instrumental playlist.
- Play/stop toggle.
- Continuous playlist playback.
- Playlist looping.
- Active playback indicator.
- Cross-lab playback persistence.
- Graceful error handling.
- Responsive design.
- Accessible controls.
- Properly documented music licensing.

### Not Included in MVP

Avoid expanding the initial implementation into a full music player.

Do not build:
- Music genre selection.
- User-created playlists.
- Spotify integration.
- User accounts or music preferences.
- Music history.
- A dedicated music library.
- Complex volume or equalizer controls.

These can be considered later if students respond positively to the feature.

## 9. Acceptance Criteria

The feature is complete when all of the following are true:

1. Every Mathlete MTB lab displays the Lock In button in a consistent location.
2. Clicking Lock In starts actual classical instrumental music.
3. The button changes appearance and label when music is active.
4. Clicking Stop Music stops playback immediately.
5. Students can move between labs without interrupting music.
6. Only one audio track can play at a time.
7. The playlist automatically advances between tracks.
8. The playlist loops when it reaches the end.
9. Music does not autoplay on initial page load.
10. The feature works on desktop and mobile browsers.
11. Audio errors do not leave the interface stuck in a false playing state.
12. Leaving the lab experience stops playback.
13. Existing lab functionality and styling remain intact.
14. Audio files have verified commercial-use and redistribution permissions.

## 10. Testing Requirements

Test the following scenarios:

- Start music from the Jump Lab.
- Stop music from the Jump Lab.
- Start music in one lab and navigate to another.
- Stop music from a different lab than the one where playback started.
- Navigate through several labs while music is playing.
- Refresh the page and confirm that music does not autoplay.
- Simulate a missing or unavailable audio file.
- Confirm that the playlist advances and loops.
- Test keyboard navigation and activation.
- Test mobile browser playback.
- Navigate out of the lab experience and confirm that playback stops.

## 11. Instructions for Claude Code

Before implementing:

1. Inspect the existing Mathlete MTB codebase and identify the framework, routing architecture, lab page components, shared layouts, design system, and existing audio functionality, if any.
2. Identify the most reusable location for the Lock In button so it appears consistently across every lab.
3. Identify where a shared audio manager should live so playback persists between labs but stops when the student leaves the lab experience.
4. Inspect existing assets for suitable, properly licensed classical recordings.

Then implement the feature using the existing application architecture and coding conventions.

**Important implementation constraints:**
- Do not independently add a new button implementation to every lab if a shared lab header or layout can handle it.
- Do not duplicate audio players across components.
- Do not break or redesign existing lab interfaces.
- Do not introduce unnecessary dependencies.
- Do not use unlicensed audio or placeholder audio that creates the illusion of working playback.
- Keep the implementation modular so additional playlists or music controls can be introduced in the future.

After implementation, provide:
- A summary of the files created or modified.
- A brief explanation of the audio architecture.
- A list of the audio assets included and their licenses.
- Confirmation of the acceptance tests completed.
- Any remaining setup steps or limitations.

---

**Product Vision:** Lock In should become a small but memorable part of the Mathlete MTB experience. Students should associate pressing that button with entering their zone, focusing on a challenge, and getting better at something they love.