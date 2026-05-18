## 2025-05-14 - Enhancing Dashboard Liveness and Sidebar Accessibility

**Learning:** Adding a pulsing indicator (`animate-ping`) to status labels provides immediate visual confirmation of system health, making the interface feel more "alive" and responsive. High-contrast focus rings and `aria-current` attributes are essential for accessible navigation in dark-themed sidebars.

**Action:** Use Tailwind's `animate-ping` for live status indicators and ensure all navigation links have `aria-current` and clear `focus-visible` styles.
