# Learning Record 0013: Fixed Code Highlighting for JS blocks with HTML Templates

- Action: Fixed dynamic syntax tagging inside `./assets/lesson-helper.js`.
- Rationale: JavaScript files containing template literals (which include HTML tags like `</div>` or `</form>`) were mistakenly auto-detected as HTML blocks. Prioritizing JavaScript syntax indicators (`const`, `let`, `=>`, `function`) resolves this issue, ensuring code block highlight runs in JavaScript mode.
