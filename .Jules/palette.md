## 2025-05-14 - [Skip to Content Link for Keyboard Accessibility]
**Learning:** In dashboards with persistent sidebars, keyboard users must tab through every navigation link before reaching the main content. Implementing a "Skip to Content" link as the first focusable element significantly improves efficiency for these users.
**Action:** Always include a skip link in the root layout that targets the primary `<main>` element, using `sr-only focus:not-sr-only` to keep it hidden until focused.
