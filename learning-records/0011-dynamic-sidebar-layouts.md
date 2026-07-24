# Learning Record 0011: Implemented Dynamic Left & Right Sidebars in Lessons

- Action: Added left sidebar course navigation and right sidebar section jump-links (TOC) to all lesson pages.
- Implementation: Rather than manually duplicating HTML layouts across all lessons, wrote a dynamic DOM restructuring routine inside `./assets/lesson-helper.js`.
- Details:
  - Left column displays the full course lesson syllabus (`lessons` array).
  - Right column builds anchor link targets from `h2.section-title` tags dynamically, enabling quick scroll jumps.
  - Keeps lessons responsive (sidebars auto-hide on smaller viewports via Bootstrap grids).
