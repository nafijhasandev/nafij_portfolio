# Software Requirements Specification

## Nafij Hasan’s engineering portfolio

Version 1.5 · Owner: Nafij Hasan · Public website · English

### 1. Purpose and audience

Recruiters should be able to identify Nafij’s role and experience, review his engineering process, and reach him directly. Prospective clients and collaborators should be able to explore a project’s design, understand which parts involve AI, and see how a developer would verify the work. Nafij should be able to update the content without editing the page layouts.

### 2. Approved identity and content

| Field | Value |
| --- | --- |
| Name | Nafij Hasan |
| Role | AI-Driven Software Engineer |
| Experience | 1+ year |
| Recognition | AI Olympiad Bangladesh · National-level finalist |
| Public email | [nafijhasan.sh@gmail.com](mailto:nafijhasan.sh@gmail.com) |
| GitHub | [@nafijhasandev](https://github.com/nafijhasandev) |
| LinkedIn | [Nafij Hasan](https://www.linkedin.com/in/nafij-hasan-131903337/) |

Use the supplied work, education, training, leadership and project details. Omit employment and training dates. Keep the overall experience duration and the automatic copyright year. Do not infer a graduation date, a CGPA scale, or an Olympiad prize. Describe The Data Island as the internship employer and Unilever as the team assignment.

### 3. Scope and navigation

The site has one scrolling home page, a static page for each featured project, and a missing-page recovery path. Its outbound actions are email, social profiles, and optional verified project and CV links. No account, database, live AI service, contact form, or analytics service is required. The workflow animation illustrates a process and must not imply live activity.

| Route | Purpose |
| --- | --- |
| `/#home` | Identity, calls to action and animated coding examples |
| `/#about` | Introduction, portrait, Olympiad recognition, working practices and workflow dialog |
| `/#skills` | Six groups of technical skills |
| `/#projects` | Four featured project previews |
| `/#experience` | Work at The Data Island, Phinix Lab and Hypertech |
| `/#leadership` | Five leadership roles and achievements |
| `/#education` | Diploma, software development training and BCC certification |
| `/#contact` | Email and social profiles |
| `/projects/[slug]` | Project detail with a route back to the project list |

### 4. Functional requirements

| ID | Required behavior | Acceptance check |
| --- | --- | --- |
| FR-01 | Keep the name or monogram and six section links in a sticky header. Indicate the active section and provide a mobile menu. | Follow each link. The heading clears the header, the active indicator follows scrolling, and the mobile menu closes on selection or Escape. |
| FR-02 | Start in dark mode. Offer a labeled light/dark toggle that remembers the choice when browser storage is available. | Toggle, reload, and navigate to a detail page. The chosen theme remains readable. Blocked storage must leave the control usable. |
| FR-03 | Use the hero copy below verbatim. Include “Explore My Projects”, “Contact Me”, GitHub and LinkedIn. | The two calls to action reach Projects and Contact. Both profiles match section 2. |
| FR-04 | Open the animated workflow illustration from the Workflow button beside “How I Work” in About. Provide a text equivalent. | All five stages remain understandable with motion disabled. The close button and Escape dismiss the dialog and return focus to the trigger. |
| FR-05 | Present a first-person introduction and “How I Work”. Explain how Nafij started in web development, builds full-stack applications and is now learning AI engineering. Include Unity 2D, IoT and web penetration testing training. | The introduction connects Bichitro and reflect to the skills described. The process covers planning, implementation, human review, tests and iteration. |
| FR-06 | Group skills under languages, computer science, web development, AI and data, databases and retrieval, and tools and platforms. | All six groups appear without proficiency meters. |
| FR-07 | Display the four projects below with local illustrations, summaries and technology stacks. | Each card leads to the correct detail page. |
| FR-08 | Give each project a summary and contribution. Show an engineering flow, intended users, decisions, challenges, test suggestions and a takeaway for software case studies. Include the AI role for reflect. | Each project opens directly. Smart Residence presents only the supplied contest result and presentation. |
| FR-09 | Show GitHub source and Google Play links independently for valid URLs. Show a CV download only when a local CV exists. | Three projects link to source code. Only Sliding Puzzle links to Google Play. |
| FR-10 | Provide work history, leadership and education with internal links below Work experience. | Three roles, five achievements and four educational entries appear without dates. |
| FR-11 | Invite inquiries about work, collaboration or opportunities. Use a direct email link, GitHub and LinkedIn. | The email link opens a draft addressed to the approved email in a configured mail client. Social links match section 2. |
| FR-12 | Close with the owner’s name, short role, social profiles and current year. | Verify footer details on both the home and project pages. |
| FR-13 | Handle unknown project slugs with a missing-page message and return link. | A nonexistent slug cannot be mistaken for a case study. |
| FR-14 | Show the new 1086 × 1448 JPEG to the right of the About introduction. Stack it below the text on phones. Preserve its aspect ratio and remove the earlier portrait from the site. | The photo appears once in About, without an arched frame. The hero contains no portrait. |
| FR-15 | Display a terminal to the right of the hero copy on larger screens and below it on phones. Open with `whoami`, a green ASCII name and labeled rows for role, stack and Olympiad recognition. Keep the profile visible as the code examples loop. | Bash, C++, C# .NET, Python and C can each be selected. The panel stays the same height as examples change. Pause and resume work. Reduced motion and assistive technology expose complete examples. No commands execute on the site. |
| FR-16 | Below the About heading, type and erase Software Engineer, AI Olympiad Bangladesh · National-level finalist and Full Stack Web Developer in that order. Repeat while visible. | The prompt can be paused to show all three titles. Typing keeps the biography and portrait in place. The Olympiad recognition matches the coding demo and Leadership. |
| FR-17 | Show a fading rainbow cursor trail behind the content in both dark and light modes. Preserve the layout, portrait, hero background and coding panel. | The trail continues across theme changes, curls and fades, ignores touch and reduced motion, and never blocks controls. Browsers without WebGL support use a color-changing glow. |

**Hero copy**

- AI-Driven Software Engineer · 1+ Year of Experience
- Turning ideas into intelligent, reliable software.
- I build web applications and AI-powered features with a focus on clean code, thoughtful user experiences, and dependable delivery.

**Workflow illustration**

Idea → AI-Assisted Development → Human Review → Testing → Deployment

**Featured projects**

| Title | Slug |
| --- | --- |
| reflect | `reflect` |
| Bichitro Ecommerce | `bichitro-ecommerce` |
| Sliding Puzzle: Tiles Merge | `sliding-puzzle-tiles-merge` |
| Smart Residence | `smart-residence` |

### 5. Quality requirements

| ID | Requirement | Verification |
| --- | --- | --- |
| QR-01 | Use `#0D1321`, `#1D2D44`, `#3E5C76` and `#748CAB` with white text in dark mode and the original `#FDF9FF` background in light mode. Use green syntax highlighting in the coding board. Keep translucent controls, the NH monogram and five softly lit capsules behind the hero. | Inspect both themes at 360, 768 and 1440 CSS pixels. Check the monogram in the header, footer and browser tab. Background shapes drift slowly and respond to mouse movement without obscuring text or intercepting touch input. |
| QR-02 | Use semantic landmarks, ordered headings, visible focus, accessible names, keyboard navigation and readable contrast. Navigation and social links turn red on hover and keyboard focus. | Navigate using Tab, Shift+Tab, Enter and Escape. Check link text, icons and focus outlines in both themes. Inspect control names, expanded state, current section and diagram alternatives. |
| QR-03 | Lift and enlarge headings and paragraphs slightly on mouse hover. Animate the About portrait as particles assembling on first view and dispersing locally under the mouse. Keep its original position, aspect ratio and colors. Keep the project reveals, section transitions and desktop cursor trail. | Text hover keeps neighboring content in place. The portrait restores the full-resolution image once particles settle. Reduced motion and touch input show the static photo. Offscreen and hidden portraits stop animating. |
| QR-04 | Use lightweight local visuals and fonts, size visual containers to avoid layout shifts, and present an accessible loading state when page content is pending. | Inspect direct and in-app navigation. The site needs no third-party image or font service at runtime. |
| QR-05 | Provide page-specific titles and descriptions, Open Graph data and a share preview. Use the configured production origin when supplied. | Inspect generated metadata for home and detail routes. Verify the project title and description in previews. |
| QR-06 | Keep secrets out of client code. Publish only owner-approved contact data. | Review the configuration and rendered links. No form or credentials are needed for email. |
| QR-07 | Use connected dots and lines in About and Contact, orbiting labels and floating shapes in Skills, a square grid in Projects and a dotted grid throughout Experience. Keep the full skills list stationary. | Check both themes on mobile and desktop. Decorative layers stay behind content and are hidden from screen readers. Only a mouse highlights nearby grid cells and dots. Reduced motion keeps the backgrounds still. |
| QR-08 | Scroll Plan, Build, Review, Test and Iterate with their descriptions from right to left under How I Work. | The sequence loops without a gap. Hovering, pressing and holding, or using the keyboard to focus Workflow freezes the ticker. Reduced motion presents the titles and steps together without animation. |

### 6. Implementation and release

Use Next.js App Router, strict TypeScript, Tailwind CSS, Motion for React and Lucide. Maintain one typed content file at `src/content/portfolio.ts`. Use reusable components, stable packages and a committed npm lockfile. Prefer static generation for the public pages. Keep theme, menu, active-section tracking and animation behavior isolated from the content.

Deliver the runnable source, this specification and a README covering installation, development, content editing, optional links and production startup. Run lint, type checking and a production build. Exercise section links, small-screen navigation, theme persistence, reduced motion, project routes and missing optional actions in a browser. Record failed or unavailable checks at handoff. Use the owner’s production domain for deployment when supplied.
