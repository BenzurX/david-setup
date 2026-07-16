# CLAUDE.md - Claude Remote Setup

## What this project is
A one-page HTML guide (`index.html`) to send David so he can, unassisted:
1. Create a Claude.ai account and subscribe to Pro
2. Install and sign in to the **Claude desktop app** (no terminal, no CLI)
3. Set up a "News Reports" Project with saved preferences and a report format, using
   Claude.ai's Projects feature (custom instructions) instead of CLAUDE.md/agent files
4. Run his first report and know how to give feedback that improves future runs

David's end goal: a "local & recent news" report generator he can trigger on demand,
tailored to parameters he sets once (topics, geography, tone, length) and refined via
feedback he gives after each run. David is not technical and is not comfortable with a
terminal - the whole flow must stay inside the Claude desktop app's normal chat/Projects
UI. Do not reintroduce Claude Code, npm, or any command-line step; if a future task needs
CLI-only capability, that's a sign this project's premise (desktop-app-only) needs to be
revisited with the user, not quietly worked around.

## Project stack
- Pure HTML / CSS / JS - no build step, no framework, no bundler
- Single file per layer: `index.html`, `style.css`, `app.js`
- Fully self-contained: no external CDN calls, fonts, or scripts (David may be on a
  locked-down or unfamiliar machine - everything must work offline-first after initial load)

## Content principles
- Numbered, sequential steps - assume zero prior context each time.
- Every instructions/prompt template shown to David must be copy-paste ready via a working
  "Copy" button (see `app.js`).
- Explain *why* a step matters in one line, not just *what* to click - David should be able
  to troubleshoot minor UI drift on claude.ai without needing to come back to us.
- Progress checkboxes (localStorage) so David can leave and resume the guide.
- Keep every step inside the Claude desktop app / claude.ai web UI. No terminal, no
  installers beyond the Claude app itself, no file paths to type.
- Palette: light, calm, blue-toned - not stark white, not dark mode. David should not need
  to fight his system theme to read this comfortably.
- The progress bar (`.sticky-progress`) stays pinned to the top on scroll so David always
  knows how far along he is; the hero title/description are allowed to scroll away.

## Pre-push gate (required every push)
Before any `git push`:
1. **CHANGELOG.md** - prepend a new version entry documenting what changed (create the file
   on first release; flat decimal versions starting at v0.01, +0.01 per release)
2. **README.md** - update any feature descriptions affected by the change
3. Bump the cache-busting version query string on `style.css`/`app.js` links in `index.html`
   if either file changed (no service worker in this project, so this is the cache gate)

Stage all of these alongside the code in the same commit. No exceptions.
