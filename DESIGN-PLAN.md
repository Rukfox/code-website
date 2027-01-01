# Rukfox Code Website — Pre-release Design Plan

## Goal

Introduce Rukfox Code as a local-first, AI-first desktop IDE. Let visitors understand the product through a credible workspace preview, explore its workflow, and contact the team for internal testing access. Public availability is coming soon.

## Research and direction

- [Linear](https://linear.app/) leads with a clear workflow promise and an actual product workspace. Use a short headline and a large, legible IDE preview.
- [Vercel](https://vercel.com/) pairs a concise platform message with distinct action paths. Give visitors one primary contact action and a secondary workspace tour.
- [v0](https://v0.app/) makes the creation workflow immediately visible. Let visitors switch between representative IDE states.
- [Cursor](https://cursor.com/) explains agent work through concrete development scenarios. Show planning, implementation and review with clear human control.

Use these patterns as guidance. Keep Rukfox's own fox mark, amber accent, dark neutral palette and compact Studio layout. Avoid invented customer endorsements, performance claims or release dates.

## Visual system

- Match the merged Glass Studio IDE. Use charcoal work surfaces, restrained translucent navigation, fine borders and warm amber for active states. Keep code, terminal and agent reading surfaces solid.
- Use the existing fox mark, clear sans-serif typography and monospace only for code, status and metadata. Keep content widths readable and spacing deliberate.
- Give controls visible hover, focus and pressed states. Use short transitions and respect reduced motion. On mobile, keep navigation and actions easy to reach.
- Use real, sanitized screenshots from the merged IDE with fictional workspace data. Capture the full explorer, agent, editor and terminal together. Show separate diff and collapsed-panel views where helpful. Label illustrative previews accurately.

## Page structure

1. **Header** — Rukfox Code brand, Workspace, Capabilities and Status navigation. Show a compact Pre-release badge and a Contact to try action.
2. **Hero** — Headline such as “Your coding agents. One local IDE.” Explain local execution and supported agent adapters. Primary action opens the contact path. Secondary action scrolls to the workspace tour. Place an interactive IDE preview immediately below.
3. **Workspace tour** — Switch between agent chat, plan, code and diff, and terminal. Explain the action and its result in one sentence per state. Show explorer and editor collapse controls in the preview where supported. Provide keyboard navigation and an enlarged image view.
4. **Capabilities** — Explain local runtime, agent adapters, approvals and optional remote channels. Describe Telegram, Discord and Slack as outbound optional integrations. Avoid implying a hosted service or requiring a cloud account.
5. **Release status** — State “Pre-release · Internal testing in progress” and “Public release coming soon.” Invite interested testers to contact the team. Remove download buttons, platform download cards and dynamic release-link rendering from the public UI. Do not promise an access date.
6. **Footer** — Brand, status, contact and back-to-top navigation. Keep links limited to real destinations.

## Contact

Use a verified owner-provided email or contact page. Until that destination is supplied, keep the contact destination configurable and do not publish a guessed address. The contact action should identify the request as pre-release testing access.

## Implementation sequence

1. Define shared color, typography, border, motion and focus tokens in `dist/site.css`.
2. Update `dist/index.html` to match the page structure. Remove the download UI and disconnect `release-view.js` from the page.
3. Capture and sanitize merged Studio screenshots. Update image dimensions, alt text and the preview state mapping in `dist/app.js`. Keep the static preview usable without JavaScript.
4. Add the verified contact destination and update status copy. Leave release metadata out of public rendering during pre-release.
5. Update local server routes, README and tests. Preserve the existing benchmark data validation and avoid publishing unverified results.
6. Run `npm run check`, preview desktop and mobile, and verify keyboard focus, menu, tab switching, dialog dismissal, reduced motion and contact behavior. Check that no download links appear even if a release manifest contains valid artifacts.
7. Ask Astra to compare the page with the merged Studio UI and review pre-release copy. Resolve findings before publishing.

## Acceptance criteria

- The website clearly represents the current Studio visual language and actual capabilities.
- Visitors can explore the workspace and understand the local-first workflow.
- Internal testing and coming-soon status are visible. No public download action is rendered.
- Contact to try points to a verified destination before publication.
- Responsive layouts, keyboard interaction and automated checks pass.
