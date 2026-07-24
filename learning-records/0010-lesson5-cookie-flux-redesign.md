# Learning Record 0010: Redesigned Frontend Architecture to Multi-Page & Flux

- Action: Redesigned `lessons/0005-vanilla-js-spa-architecture.html` and updated backend lessons 3 & 4.
- Content changes:
  - Replaced SPA client-side routing with traditional page navigation using `<a>` tags.
  - Swapped `localStorage` JWT token storage for secure HTTP-only cookies on backend.
  - Updated API client module to send credentials automatically (`credentials: 'include'`).
  - Added boot-up auth guard using `/me` check to redirect unauthorized users.
  - Implemented Flux-like page architecture (State → Action → Pure Render view → Event Bindings).
