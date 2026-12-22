# Software Requirements Specification

## Nafij Hasan’s engineering portfolio

Version 1.2 · Owner: Nafij Hasan · Public website · English

### 1. Purpose and audience

Recruiters should be able to identify Nafij’s role and experience, review his engineering process, and reach him directly. Prospective clients and collaborators should be able to explore a project’s design, understand which parts involve AI, and see how a developer would verify the work. Nafij should be able to update the content without editing the page layouts.

### 2. Approved identity and content

| Field | Value |
| --- | --- |
| Name | Nafij Hasan |
| Role | AI-Driven Software Engineer |
| Experience | 1+ year |
| Recognition | AI Olympiad · National Round Finalist |
| Public email | [nafijhasan.sh@gmail.com](mailto:nafijhasan.sh@gmail.com) |
| GitHub | [@nafijhasandev](https://github.com/nafijhasandev) |
| LinkedIn | [Nafij Hasan](https://www.linkedin.com/in/nafij-hasan-131903337/) |

The supplied experience level is the only employment history claim. The owner supplied the Olympiad recognition without a year or ranking. Employers, dates, verified skill lists, real case studies, project links, a CV, and a production domain have not been supplied. The site must distinguish examples from experience, including on direct visits to project URLs. Do not publish invented outcomes, client names, or metrics.

### 3. Scope and navigation

The site has one scrolling home page, a static page for each featured project, and a missing-page recovery path. Its outbound actions are email, social profiles, and optional verified project and CV links. No account, database, live AI service, contact form, or analytics service is required. The workflow animation illustrates a process and must not imply live activity.

| Route | Purpose |
| --- | --- |
| `/#home` | Identity, calls to action and animated coding examples |
| `/#about` | Introduction, portrait, Olympiad recognition, working practices and workflow dialog |
| `/#skills` | Grouped skill examples |
| `/#projects` | Three featured project previews |
| `/#experience` | Experience level and editable timeline |
| `/#contact` | Email and social profiles |
| `/projects/[slug]` | Project detail with a route back to the project list |

### 4. Functional requirements

| ID | Required behavior | Acceptance check |
| --- | --- | --- |
| FR-01 | Keep the name or monogram and six section links in a sticky header. Indicate the active section and provide a mobile menu. | Follow each link. The heading clears the header, the active indicator follows scrolling, and the mobile menu closes on selection or Escape. |
| FR-02 | Start in dark mode. Offer a labeled light/dark toggle that remembers the choice when browser storage is available. | Toggle, reload, and navigate to a detail page. The chosen theme remains readable. Blocked storage must leave the control usable. |
| FR-03 | Use the hero copy below verbatim. Include “Explore My Projects”, “Contact Me”, GitHub and LinkedIn. | The two calls to action reach Projects and Contact. Both profiles match section 2. |
| FR-04 | Open the animated workflow illustration from the Workflow button beside “How I Work” in About. Provide a text equivalent. | All five stages remain understandable with motion disabled. The close button and Escape dismiss the dialog and return focus to the trigger. |
| FR-05 | Present a concise first-person introduction and “How I Work”. Explain curiosity, problem-solving, planning, implementation, human review, tests and iteration. | A reader can distinguish AI assistance from the engineer’s responsibility for delivery. |
| FR-06 | Group editable chips under Frontend, Backend, Databases, AI Integration, and Development Tools. | All five groups appear. Unverified skills have an explicit sample label and no proficiency meter. |
| FR-07 | Display the three projects below using distinct local previews, problems, proposed contributions and technology stacks. | Each sample label is visible before opening the card. Each card leads to the correct detail page. |
| FR-08 | Give each detail page an overview, intended users, personal contribution, architecture diagram, engineering decisions, AI’s role, challenges, testing approach, and lessons learned. | Open each URL directly. Sample copy uses proposed work and learning goals. A text alternative conveys each diagram’s sequence. |
| FR-09 | Show source and demo links independently only for configured, valid web URLs. Show a CV download only when a local CV exists. | Empty, invalid or missing targets produce no corresponding control. The owner verifies the destination and permission to share before publication. |
| FR-10 | Present a timeline with a role covering 1+ year and editable organization, dates, responsibilities and contributions. | Unfilled details are identified as pending. No fabricated entries appear. |
| FR-11 | Invite inquiries about work, collaboration or opportunities. Use a direct email link, GitHub and LinkedIn. | The email link opens a draft addressed to the approved email in a configured mail client. Social links match section 2. |
| FR-12 | Close with the owner’s name, short role, social profiles and current year. | Verify footer details on both the home and project pages. |
| FR-13 | Handle unknown project slugs with a missing-page message and return link. | A nonexistent slug cannot be mistaken for a case study. |
| FR-14 | Show the new 1086 × 1448 JPEG to the right of the About introduction. Stack it below the text on phones. Preserve its aspect ratio and remove the earlier portrait from the site. | The photo appears once in About, without an arched frame. The hero contains no portrait. |
| FR-15 | Display a looping terminal demo to the right of the hero copy on larger screens and below it on phones. Type the commands and reveal the code and output for each example. | Bash, C++, C# .NET and Python can each be selected. The panel stays the same height as examples change. Pause and resume work. Reduced motion and assistive technology expose complete examples. No commands execute on the site. |
| FR-16 | Show the owner’s AI Olympiad national-round finalist recognition in About and in the coding demo. | Both locations use the same approved description without an inferred year, score or prize. |

**Hero copy**

- AI-Driven Software Engineer · 1+ Year of Experience
- Turning ideas into intelligent, reliable software.
- I build web applications and AI-powered features with a focus on clean code, thoughtful user experiences, and dependable delivery.

**Workflow illustration**

Idea → AI-Assisted Development → Human Review → Testing → Deployment

**Initial sample projects**

| Title | Slug |
| --- | --- |
| AI Knowledge Assistant | `ai-knowledge-assistant` |
| Full-Stack Task Management Platform | `task-management-platform` |
| Developer Workflow Automation Tool | `developer-workflow-automation` |

### 5. Quality requirements

| ID | Requirement | Verification |
| --- | --- | --- |
| QR-01 | Use deep navy surfaces, cyan and violet accents, subtle gradients, thin borders and restrained glass effects. Use an asymmetric hero and clear typographic hierarchy. | Inspect both themes at 360, 768 and 1440 CSS pixels. No clipped text, overlapping controls or horizontal page scroll. |
| QR-02 | Use semantic landmarks, ordered headings, visible focus, accessible names, keyboard navigation and readable contrast. | Navigate using Tab, Shift+Tab, Enter and Escape. Inspect contrast, control names, expanded state, current section and diagram alternatives. |
| QR-03 | Include a subtle animated background, staggered project reveals, section transitions, hover feedback and a desktop pointer glow. | Reduced motion removes nonessential motion and smooth scrolling. Touch pointers do not trigger cursor effects. Core copy is visible without motion. |
| QR-04 | Use lightweight local visuals and fonts, size visual containers to avoid layout shifts, and present an accessible loading state when page content is pending. | Inspect direct and in-app navigation. The site needs no third-party image or font service at runtime. |
| QR-05 | Provide page-specific titles and descriptions, Open Graph data and a share preview. Use the configured production origin when supplied. | Inspect generated metadata for home and detail routes. Ensure sample pages identify themselves in previews. |
| QR-06 | Keep secrets out of client code. Publish only owner-approved contact data. | Review the configuration and rendered links. No form or credentials are needed for email. |

### 6. Implementation and release

Use Next.js App Router, strict TypeScript, Tailwind CSS, Motion for React and Lucide. Maintain one typed content file at `src/content/portfolio.ts`. Use reusable components, stable packages and a committed npm lockfile. Prefer static generation for the public pages. Keep theme, menu, active-section tracking and animation behavior isolated from the content.

Deliver the runnable source, this specification and a README covering installation, development, sample replacement, optional links and production startup. Run lint, type checking and a production build. Exercise section links, small-screen navigation, theme persistence, reduced motion, project routes and missing optional actions in a browser. Record failed or unavailable checks at handoff. Public deployment and replacing examples with verified work require the owner’s content and hosting choices.
