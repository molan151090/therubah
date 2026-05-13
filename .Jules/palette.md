## 2025-05-14 - [Pulsing Status & Sidebar Accessibility]
**Learning:** High-contrast focus rings (e.g., `focus-visible:ring-white`) are essential for keyboard navigation on dark themed sidebars (bg-gray-900) to meet accessibility standards. Pulsing indicators using `animate-ping` effectively communicate real-time system health without being intrusive.
**Action:** Always include `focus-visible` styles on interactive elements and use ARIA attributes like `aria-current` to improve screen reader navigation.
