## 2025-05-14 - Sidebar Accessibility and Focus States
**Learning:** In dashboards with dark sidebars, standard browser focus rings are often invisible. Interactive elements like navigation links require high-contrast `focus-visible` styles (e.g., `ring-white`) and ARIA attributes like `aria-current="page"` to ensure screen readers and keyboard users can navigate effectively.
**Action:** Always include `focus-visible:ring-white` (or equivalent high-contrast) and `aria-current` for active navigation items in dark-themed sidebars.
