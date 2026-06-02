## 2025-05-14 - [Sidebar Accessibility Enhancement]
**Learning:** In dark-themed sidebars, default focus indicators are often invisible. Using `focus-visible:ring-white` ensures high contrast for keyboard users. Additionally, `aria-current="page"` is essential for screen readers to identify the active navigation item.
**Action:** Always pair active state visual styles with `aria-current="page"` and ensure focus rings have sufficient contrast against their background.
