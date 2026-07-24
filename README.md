# 7-Day Web Development Crash Course

An intensive, state-driven 7-day fullstack curriculum designed for experienced programmers transitioning to the web.

## Project Structure

```text
web-crash-course/
├── assets/                 # Shared helper assets
│   ├── lesson-helper.js    # Injects sidebars, syntax highlighting, and copy buttons
│   └── lesson-helper.css   # Spacing, transitions, and theme styles
├── lessons/                # Tutorial markdown/HTML files (Days 1 to 7)
│   ├── 0001-html-css-bootstrap-js-basics.html
│   ├── 0002-javascript-refresher.html
│   ├── 0003-express-and-in-memory-auth.html
│   ├── 0004-sqlite-database-integration.html
│   ├── 0005-vanilla-js-spa-architecture.html
│   ├── 0006-auth-integration-and-capstone.html
│   └── 0007-deployment-and-demos.html
├── index.html              # Course landing page / timeline view
└── course_overview.md      # Markdown syllabus reference
```

## Architectural Highlights Explained

* **Multi-Page App Flow**: Standard `<a>` tag navigation between physical pages, rather than client-side SPA routing.
* **HTTP-Only Cookies**: Authentication tokens are passed in secure HTTP-only cookies to defend against Cross-Site Scripting (XSS) vulnerabilities.
* **Flux Frontend Flow**: Unidirectional data loops: **Trigger Actions ➔ Modify Local State ➔ Call Pure Render Views ➔ Bind Event Listeners**.
* **Zero-Dependency SQL**: Utilizes Node's native built-in `node:sqlite` connection driver via the synchronous `DatabaseSync` interface.

## Local Viewing

Open [index.html](index.html) directly in any modern browser. The lessons dynamically inject navigation sidebars and syntax highlighting using `assets/lesson-helper.js`.
