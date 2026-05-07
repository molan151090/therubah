## 2025-05-07 - Sidebar Accessibility and Visual Identity
**Learning:** High-contrast focus indicators are essential for dark-themed navigation components to ensure keyboard accessibility.
**Action:** Always include `focus-visible:ring-white` or equivalent on dark backgrounds.

**Learning:** ARIA attributes like `aria-current="page"` are necessary for screen readers to identify the active navigation link.
**Action:** Implement `aria-current` based on the current pathname in navigation loops.

**Learning:** Visual identity through initials-based avatars provides a personalized touch when profile images are missing.
**Action:** Use `{user?.name?.charAt(0)}` with a styled circular container for user profiles.
