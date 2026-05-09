## 2025-05-09 - [Keyboard Visibility & Profile Identity]
**Learning:** High-contrast `focus-visible` rings are essential on dark backgrounds (like gray-900 sidebars) to ensure keyboard users can track their position. Initials-based avatars provide a quick visual identity without requiring image assets.
**Action:** Always use `focus-visible:ring-white` for dark backgrounds and ensure `aria-current` is present on active navigation elements.
