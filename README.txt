QUIZ STUDIO — PUBLIC APP, PRIVATE QUESTIONS

UPLOAD ONLY THESE FILES TO THE GITHUB REPOSITORY.
The index.html in this folder contains no bundled American Revolution question sets.
Do NOT upload your JSON backups or the private migration helper.

1. Export backup from your current local Quiz Studio (More → Export backup).
2. Open the separately downloaded PRIVATE migration HTML locally and convert the backup to preserve the bundled American Revolution sets. It runs offline; the private content never needs to be uploaded.
3. Create a public GitHub repository called quiz-studio (https://github.com/new).
4. Upload the contents of THIS folder at repository root, including index.html, sw.js, icons, manifest.webmanifest and .nojekyll. Do not upload the zip file itself.
5. In repository Settings → Pages choose Deploy from a branch, main, /(root), Save.
6. Visit https://YOUR-USERNAME.github.io/quiz-studio/ on Edge.
7. More → Restore backup; select the converted private JSON. Check quizzes and progress.
8. Edge menu (...) → Apps → Install this site as an app; pin it.

Future Quiz Studio application updates: publish replacement app files to this same repository. You will not need to replace a local HTML desktop app.
Future quiz content: import TSV/CSV or JSON backups inside the app, never publish them in the GitHub repository.

DATA SAFETY: Local browser storage on the hosted site is separate from file:// storage; clearing browser site data or switching browsers may erase it. Maintain periodic JSON backups. The public application is not a password-protected service. People sharing your Windows user / browser profile may see your local content.
