## 2025-06-01 - Improving Dashboard Accessibility and Feedback

**Learning:** Accessible navigation requires more than just links; it needs 'Skip to Content' links for keyboard users and 'aria-current' for screen readers to identify the active page. Visual feedback like pulsing status indicators provides 'live' reassurance of system health without being intrusive.

**Action:** Always include a 'Skip to Content' link in the root layout and use Tailwind's 'animate-ping' for subtle status feedback. Ensure all navigation links have proper ARIA attributes and focus-visible states.
