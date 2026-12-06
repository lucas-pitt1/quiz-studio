QUIZ STUDIO 6.0 — LIBRARY EDITION
===============================
Built from the actual Quiz Studio 5.0 website files, retaining the existing quiz engine,
periodic table, storage key, local library, backups, and study history.

UPGRADE YOUR EXISTING GITHUB PAGES WEBSITE
1. In the currently installed Quiz Studio, choose More -> Export backup.
   Keep this JSON on your own computer. NEVER upload the JSON to GitHub.
2. Extract this ZIP archive to a normal folder.
3. Visit github.com/lucas-pitt1/quiz-studio (your existing repository).
   Choose Add file -> Upload files and upload ALL of the contents of this ZIP's
   extracted folder, including the NEW studio-6.js and studio-6.css files.
   Replace files with the same names. Commit to main, repository root.
4. Wait for the GitHub Pages deployment to succeed. Reopen your installed
   desktop Quiz Studio. Press Ctrl+R to refresh. You should see:
   v6.0 · Library Edition
   and a prominent "Import questions" button.
5. Confirm your existing subject folder and quiz counts are unchanged.
   You should NOT need to restore your backup after an ordinary code update.
   Restore backup only if your library is genuinely missing, as restoring
   REPLACES the currently saved library.

BULK IMPORT / ADD TO EXISTING QUIZZES
1. Click + Import questions and choose as many CSV and/or TSV files as you want.
2. Review every row in the import preview:
   - Append new questions to existing quiz: select the correct existing quiz.
   - Create a new quiz: confirm the folder path and quiz title.
   - Skip this file: leave it out of the import.
   When a single matching quiz is found in the same folder, Append is proposed.
3. Read the summary of NEW / DUPLICATE / CONFLICTING questions at the bottom.
4. Click Import selected questions ONCE. Existing quiz cards and study progress
   are preserved. Any exact repeated question-and-answer pair is skipped.
   A repeated question with a different answer is a conflict; it is skipped,
   never silently overwritten. Review such differences manually.
5. Use More -> Export backup after substantial changes.

BULK MOVE EXISTING QUIZZES
Open any folder, tick the quizzes you want, choose a destination in the bulk
selection toolbar, and choose Move selected. No duplicate quizzes are created.

OTHER NOTES
- You can still use your original "New quiz", "Import CSV/TSV", mixed quizzes,
  search, quiz editing, progress view, and periodic table.
- This package contains APPLICATION CODE ONLY; no private question collections.
- All saved quiz data continues to live in the same browser origin/localStorage
  under the same storage key as v5. Code deployments don't upload the data.
- LocalStorage is device-specific and finite (typically a few MB). Keep regular
  private JSON backups. Very large future libraries may need a later IndexedDB
  migration, rather than an indefinitely growing localStorage database.
- Don't run two copies of the app to edit the same library simultaneously; this
  version does not implement multi-tab conflict resolution or cloud syncing.

TEST COVERAGE
- 17 Chemistry TSV files: 17 quizzes, 234 questions, 27 folders.
- Append to a shuffled in-progress quiz: original answers, quiz ID, order and
  position retained; new questions appended.
- Import repeated: zero new questions added.
- Same question with a different answer: flagged and skipped.
- One TSV containing multiple Deck paths: split into separate quiz groups.
- 127-quizzes / 2794-questions fixture: folder navigation and bulk move.
- Periodic-table navigation and group challenge.
- Mobile-width viewport and JavaScript-error checks.
These are local browser tests against a simulated saved library, not a test against
an actual private Edge profile. Retain your backup until you've verified v6.
