# PRD: Mathlete Founder Story & Brand Storytelling Experience

## 1. Project Overview

Build a dedicated storytelling experience on the Mathlete website that introduces the founder, explains how Mathlete came to exist, communicates the philosophy behind the brand, and gives visitors a sense of where Mathlete is headed.

This should not feel like a generic corporate About Us page. It should feel personal, authentic, adventurous, thoughtful, and ambitious.

Mathlete is being built around a simple but powerful idea: students learn more meaningfully when education connects to the things they are genuinely passionate about.

The company currently focuses on mountain biking through Mathlete MTB, but the long-term vision is much bigger: creating a new approach to education that uses students' interests, passions, and real-world experiences as the starting point for learning.

The founder's personal journey is an important part of this story. Visitors should understand the person, experiences, frustrations, observations, and ideas that led to the creation of Mathlete.

**Important:** Do not generate, invent, or write the founder's actual biography or origin story. All story fields must initially be empty so the founder can write the content in their own voice.

## 2. Primary Objectives

1. Give the founder a dedicated place to share his personal biography.
2. Explain the story behind Mathlete and how the idea developed.
3. Communicate the educational philosophy and beliefs driving the company.
4. Help parents, students, coaches, educators, and potential partners connect emotionally with the mission.
5. Communicate the long-term vision without making the company feel unfocused or prematurely established.
6. Allow the founder to edit and publish the content without needing to modify code.

The experience should build trust, demonstrate authenticity, and make people feel that Mathlete is being built for a meaningful reason.

## 3. Website Experience

Create a dedicated public-facing page with a natural URL such as:

`/our-story`

Use an existing About page or equivalent route if one already exists. Avoid creating duplicate pages.

Add an appropriate link to the main website navigation or footer. The page should be easy to discover, but should not dominate the homepage.

### Page Structure

The page should consist of several independent, content-driven sections.

#### SECTION A — Opening / Brand Introduction

Purpose: Introduce the story and establish an emotional connection.

Editable fields:
- Page headline: [BLANK]
- Supporting introduction: [BLANK]
- Optional background image or hero image.
- Optional short pull quote.

Design direction:
- Strong visual opening.
- Large, editorial typography.
- Authentic mountain biking, outdoor, learning, or founder-related imagery where available.
- Avoid stock corporate education imagery.
- Keep the design consistent with the existing Mathlete visual identity.

Do not invent the headline or introduction.

#### SECTION B — Meet the Founder

Purpose: Introduce the individual behind Mathlete.

Editable fields:
- Founder name: [BLANK]
- Founder title or short description: [BLANK]
- Founder biography: [BLANK]
- Founder photograph: [EMPTY]
- Optional secondary photographs: [EMPTY]

The biography should support multiple paragraphs, with formatting options for:
- Paragraphs.
- Bold text.
- Italics.
- Links.
- Optional embedded images.

The visual design should feel personal rather than like a corporate employee profile.

Allow the founder to discuss his background, experiences, interests, education, work, athletic experiences, and anything else relevant to the creation of Mathlete.

#### SECTION C — How Mathlete Started

Purpose: Tell the actual origin story of the company.

Editable fields:
- Section headline: [BLANK]
- Full origin story: [BLANK]
- Optional supporting photographs: [EMPTY]
- Optional timeline or milestone entries: [EMPTY]

This section should have enough room for a substantial narrative.

The founder should be able to explain:
- Where the original idea came from.
- What experiences made him question traditional approaches to education.
- Why he believes passionate students deserve a different learning experience.
- How mountain biking became the starting point.
- What led from the original idea to the creation of Mathlete.

These are editorial prompts, not content to be automatically written.

Design direction:
- Prioritize storytelling and readability.
- Use generous spacing between paragraphs.
- Support photographs placed between sections of writing.
- Allow occasional pull quotes to emphasize important ideas.
- Avoid making this section look like a list of business achievements.

#### SECTION D — What We Believe

Purpose: Communicate the philosophy that makes Mathlete different.

Editable fields:
- Section headline: [BLANK]
- Main philosophy: [BLANK]
- Optional supporting statements: [EMPTY]

Support up to five individually editable philosophy statements. Each statement should have:
- Short heading.
- Supporting paragraph.
- Optional image or icon.

Do not populate these with generic educational slogans.

The founder will define these beliefs. The interface should simply make it easy to communicate them.

#### SECTION E — Where We're Going

Purpose: Give visitors a sense of the future Mathlete is working toward.

Editable fields:
- Section headline: [BLANK]
- Future vision narrative: [BLANK]
- Optional future milestones: [EMPTY]
- Optional supporting image: [EMPTY]

This section should communicate that Mathlete MTB is the starting point of a broader vision.

The long-term direction may include:
- Expanding interest-driven learning beyond mountain biking.
- Building educational experiences around other sports and passions.
- Connecting academic concepts to real-world experiences.
- Helping students develop transferable problem-solving skills.
- Developing a more personalized and engaging approach to education.

These are possible topics for the founder to address, not promises or claims to publish automatically.

The design should communicate ambition while keeping the focus on the work currently being done.

#### SECTION F — Closing Message / Invitation

Purpose: End the page with a personal message and a clear next step.

Editable fields:
- Closing headline: [BLANK]
- Closing message: [BLANK]
- CTA button text: [BLANK]
- CTA destination: [BLANK]

Potential destinations include the Mathlete MTB program, contact page, or an appropriate enrollment or inquiry page. Use an existing valid destination where possible.

Do not invent closing copy.

## 4. Founder Content Management Interface

This is a critical part of the project.

The founder must be able to enter and update all story content through a private editing interface without opening the codebase.

### Admin Location

Preferred route:

`/admin/story`

If the project already has an admin dashboard, content management system, or authenticated editing area, integrate the feature into the existing structure.

Do not create a separate, disconnected administration system.

### Editor Requirements

Create a clean, simple editing interface with a section for each part of the public story page:

1. Opening / Introduction
2. Founder Biography
3. How Mathlete Started
4. What We Believe
5. Where We're Going
6. Closing Message

Each section should have clearly labeled input fields.

For longer content, provide a comfortable writing experience with:
- Large text areas or a rich text editor.
- Multiple paragraphs.
- Basic text formatting.
- Links.
- Image uploads where supported.
- Clear section descriptions to explain what belongs in each field.

Do not force the founder to fill in every section before publishing.

### Editing Workflow

The founder should be able to:

- Open the story editor.
- Enter and revise content.
- Save work as a draft.
- Preview the public page before publishing.
- Publish the latest version.
- Return to previously saved content and edit it.
- Leave optional sections empty.

Add visible save status indicators:
- Unsaved changes.
- Saving.
- Saved.
- Published.

Saving must persist across sessions and devices, using the application's existing backend or content storage system.

### Security

The editing interface must be private and protected by the application's existing authentication and authorization system.

If no authentication system exists, do not create an openly accessible editor or assume that hiding the route provides security. Implement an appropriate protected approach consistent with the project's architecture, or use a structured content configuration that can be safely maintained by the founder until authentication is available.

Never expose unpublished draft content publicly.

## 5. Public Page Behavior

The public story page must be driven by the saved story content rather than hardcoded prose.

Requirements:

- Render published content only.
- Hide sections that have no published content.
- Do not display empty headings, blank image containers, or placeholder copy.
- Preserve paragraph spacing and basic rich-text formatting.
- Display uploaded photographs cleanly.
- Maintain the order of sections specified in the page structure.
- Work correctly on desktop, tablet, and mobile.
- Update the public page when a new version is published.

The page must look intentional even if the founder initially publishes only two or three sections.

## 6. Visual and Brand Direction

The design needs to feel like Mathlete.

Avoid:
- Corporate About Us templates.
- Generic education company graphics.
- Excessively polished startup language.
- Dense blocks of text without visual breaks.
- Unnecessary animations and decorative elements.
- A school brochure aesthetic.

Aim for:
- Adventurous.
- Authentic.
- Independent.
- Thoughtful.
- Slightly rebellious.
- Visually connected to mountain biking and the outdoor world.
- Modern editorial storytelling.
- A clear sense of purpose and ambition.

Use the existing Mathlete logo, typography, colors, spacing system, and visual components.

Photography is especially important. Favor authentic images from the mountain biking community, real outdoor experiences, and genuine founder photography over generic stock photos.

The page should feel like a story told by someone who genuinely cares about the world he is trying to build.

## 7. Suggested Data Structure

Use the existing project's data architecture wherever possible.

A conceptual content model could look like this:

```ts
type StorySection = {
  heading: string;
  body: string;
  image?: string;
  enabled: boolean;
};

type MathleteStory = {
  hero: {
    headline: string;
    introduction: string;
    image?: string;
  };

  founder: {
    name: string;
    title: string;
    biography: string;
    image?: string;
  };

  origin: StorySection;

  beliefs: Array<{
    heading: string;
    body: string;
    image?: string;
    enabled: boolean;
  }>;

  future: StorySection;

  closing: {
    headline: string;
    message: string;
    buttonText: string;
    buttonUrl: string;
  };

  status: "draft" | "published";
  updatedAt?: string;
};
```

All text fields should initialize as empty strings. Optional images should initialize as empty or null. Do not populate the model with invented copy.

The exact implementation should follow the project's existing conventions and database schema rather than introducing unnecessary infrastructure.

## 8. Technical Considerations

Before implementing:

1. Inspect the current project structure.
2. Identify the frontend framework and routing system.
3. Identify existing authentication and authorization.
4. Identify how website content is currently stored.
5. Identify reusable components and existing design conventions.
6. Identify whether an About page or equivalent already exists.

Then implement the feature in the most compatible way.

Additional requirements:
- Sanitize rich-text content before rendering.
- Validate image uploads and use the existing image storage pipeline.
- Ensure unpublished drafts cannot be accessed through public APIs.
- Include sensible loading, error, and success states.
- Preserve existing website functionality.
- Avoid introducing unnecessary dependencies.
- Ensure the page has appropriate SEO metadata and a descriptive page title.
- Use semantic HTML and accessible controls.

## 9. Acceptance Criteria

The project is complete when:

- [ ] A public Our Story page exists and is accessible through website navigation or the footer.
- [ ] The page contains all six planned story sections.
- [ ] All actual story content fields begin completely blank.
- [ ] The founder can access a private editing interface.
- [ ] The founder can enter a biography and substantial origin story.
- [ ] The founder can edit the future vision and philosophy sections.
- [ ] The founder can save drafts and publish content.
- [ ] Content persists after refreshing the website and returning later.
- [ ] The founder can preview the page before publishing.
- [ ] Empty sections are automatically hidden from public visitors.
- [ ] Images can be added through the supported image workflow.
- [ ] The public page looks polished on desktop and mobile.
- [ ] The design feels consistent with Mathlete's identity.
- [ ] No invented biography, testimonials, history, achievements, or brand claims appear anywhere.

## 10. Final Implementation Instruction

Build this as a genuine part of the Mathlete website, not as a standalone mockup.

Prioritize a beautiful public storytelling experience and an easy-to-use content editor.

The most important outcome is that the founder has a permanent home on the website to tell the Mathlete story in his own words, update it as the company evolves, and communicate the bigger vision behind the brand.

Do not write the story for him.

Build the space. Make the experience exceptional. Leave the words blank.