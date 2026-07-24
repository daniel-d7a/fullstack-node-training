# Learning Record 0007: Migrated DB Integration to Native node:sqlite

- Action: Refactored SQL Database Lesson 0004 to use Node.js's built-in `node:sqlite` module (using synchronous `DatabaseSync`) instead of the third-party `sqlite3` driver.
- Rationale: Native `node:sqlite` removes compiler dependency steps on Windows, speeding up initial dev setup. Synchronous execution on backend avoids complex promise wrappers, making the code much easier for students to understand.
- Expanded SQL content to include detailed column datatypes, constraints, joins (INNER vs LEFT), and aggregates.
