## 2025-05-14 - Improving Keyboard Navigation and Accessibility
**Learning:** The dashboard's sidebar and header components lacked high-contrast focus indicators, and there was no mechanism for keyboard users to bypass navigation. In dark-themed sidebars, standard browser focus rings are often invisible, necessitating explicit `focus-visible` styles.
**Action:** Implement a 'Skip to Content' link in the root layout and apply high-contrast `focus-visible:ring` styles to all interactive elements, especially in dark-themed components like the Sidebar.
