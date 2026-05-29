## 2025-05-14 - Sidebar Keyboard Accessibility
**Learning:** Interactive elements on dark backgrounds (like the gray-900 sidebar) require high-contrast focus indicators to be accessible to keyboard users. Standard focus rings might not be visible enough against dark colors.
**Action:** Use `focus-visible:ring-white` or other high-contrast colors for interactive elements on dark backgrounds, and ensure `aria-current="page"` is used for active navigation items to aid screen readers.
