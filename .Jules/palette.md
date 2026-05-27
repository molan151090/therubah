## 2025-05-15 - [Pulsing Status Indicators]
**Learning:** Pulsing status indicators provide immediate, non-textual feedback that a system is "live", enhancing the sense of real-time activity. Using `animate-ping` with a static core dot is an effective Tailwind pattern for this.
**Action:** Implement pulsing dots for "Online", "Live", or "Active" states, ensuring they are marked with `aria-hidden="true"` to avoid screen reader noise, while providing textual status alongside.

## 2025-05-15 - [Accessible Navigation Context]
**Learning:** For single-page applications or dashboards, providing `aria-current="page"` on active navigation links is crucial for screen reader users to understand their current location within the app's hierarchy.
**Action:** Always bind `aria-current` to the active state of navigation links.

## 2025-05-15 - [High-Contrast Focus Rings]
**Learning:** Dark-themed sidebars or components require high-contrast focus rings (e.g., `focus-visible:ring-white`) to ensure they remain visible to keyboard-only users. Default rings often have insufficient contrast against dark backgrounds.
**Action:** Explicitly define high-contrast `focus-visible` styles for components on non-standard backgrounds.
