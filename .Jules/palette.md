## 2025-05-15 - [Skip to Content & Sidebar Accessibility]
**Learning:** In dashboards with persistent sidebars, keyboard users must tab through every navigation link before reaching the main content. Adding a "Skip to Content" link and proper ARIA landmarks significantly improves accessibility. High-contrast focus rings on dark backgrounds (like the sidebar) are essential for visibility.
**Action:** Always include a "Skip to Content" link in main layouts and ensure interactive elements on dark backgrounds have `focus-visible:ring-white` or similar high-contrast styles.

## 2025-05-15 - [Live Status Indicators]
**Learning:** Using subtle animations like `animate-ping` for status indicators provides immediate "live" feedback to users, making the system feel more responsive and active without being distracting.
**Action:** Use Tailwind's `animate-ping` for real-time status dots, ensuring they are marked with `aria-hidden="true"` to avoid screen reader clutter while the text remains descriptive.
