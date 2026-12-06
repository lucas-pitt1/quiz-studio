QUIZ STUDIO 5.0 — UNIVERSAL BULK IMPORT + BULK MOVE

1. In Quiz Studio export your JSON backup before updating. Never publish backup or question files on GitHub.
2. Upload the eight files in THIS ZIP to the root of your existing GitHub Pages repo and commit replacements.
3. In the Library screen verify v5.0 · Universal bulk import.
4. More > Bulk import & organise > select many CSV/TSV files > review/edit each destination folder path and quiz name > Import selected files.
5. The importer reads Front/Back/Extra/Tags/Deck and Hint/Answer/Extra/Tags/Difficulty columns. Existing identical quizzes are skipped. New subjects need no application-code changes.
6. On a folder page tick quiz checkboxes, choose a folder from the toolbar and click Move selected.
7. More > Legacy Anki importer retains your historical level-specific importer, though new packs should use universal import.
The existing quizzes and answer progress remain in the browser localStorage key.
