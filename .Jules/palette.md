## 2026-05-12 - [Accessibility: ARIA Labels & Live Status]
**Learning:** Adding `aria-current="page"` and descriptive `aria-label` to trend indicators significantly improves navigation context for screen reader users. Visual "live" indicators like pulsing dots (using `animate-ping`) provide immediate confirmation of system health without cluttering the UI with text.
**Action:** Always include `aria-current` on active navigation links and use `aria-label` for non-textual status/trend indicators to ensure WCAG compliance while maintaining a clean micro-UX.
